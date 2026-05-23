#!/usr/bin/env node
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'fs';
import { join } from 'path';
import matter from 'gray-matter';

const INPUT = 'import.md';
const PHIL_DIR = 'src/content/philosophers';
const IDEA_DIR = 'src/content/ideas';

if (!existsSync(INPUT)) {
  console.error(`Não encontrei ${INPUT} na raiz do projeto.`);
  console.error('Cole a saída do Perplexity em import.md e rode novamente.');
  process.exit(1);
}

const rawInput = readFileSync(INPUT, 'utf8').replace(/\r\n/g, '\n');

// --- Normalize: tolerate Perplexity formats without --- separators,
// missing array brackets, and section header lines.
const FM_KEYS = new Set([
  'slug', 'nome', 'epoca', 'seculo', 'regiao', 'tradicao', 'escola', 'ramos',
  'influencias', 'influenciou',
  'filosofo', 'ramo', 'similares', 'divergentes', 'data_publicacao',
]);

function normalize(input: string): string {
  const lines = input.split('\n');
  const out: string[] = [];
  let inFM = false;
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();
    // detect frontmatter key
    const m = trimmed.match(/^([a-z_]+)\s*:/);
    const isFMKey = !!(m && FM_KEYS.has(m[1]));
    // section header heuristic: short line, no colon, next non-empty starts with "slug:"
    const looksLikeHeader = (() => {
      if (trimmed === '' || trimmed.length > 40 || trimmed.includes(':')) return false;
      // peek next non-empty line
      for (let j = i + 1; j < Math.min(i + 3, lines.length); j++) {
        const t = lines[j].trim();
        if (t === '') continue;
        return t.startsWith('slug:');
      }
      return false;
    })();
    if (looksLikeHeader) continue; // strip

    if (isFMKey) {
      if (!inFM) {
        // start frontmatter block
        // ensure a blank line separation before --- if previous line wasn't blank
        if (out.length > 0 && out[out.length - 1].trim() !== '') out.push('');
        out.push('---');
        inFM = true;
      }
      // fix broken array: `influencias: ]` -> `influencias: []`
      const fixed = line.replace(/^(\s*[a-z_]+\s*:\s*)\]\s*$/, '$1[]');
      out.push(fixed);
    } else {
      if (inFM) {
        out.push('---');
        inFM = false;
      }
      out.push(line);
    }
  }
  if (inFM) out.push('---');
  return out.join('\n');
}

const raw = normalize(rawInput);

// Split on lines that are exactly "---" — alternates frontmatter/body
const parts = raw.split(/^---\s*$/m);
// parts[0] = leading content before first ---
// parts[1] = frontmatter 1, parts[2] = body 1, parts[3] = frontmatter 2, ...

mkdirSync(PHIL_DIR, { recursive: true });
mkdirSync(IDEA_DIR, { recursive: true });

let philCount = 0, ideaCount = 0;
const writtenPhilSlugs = new Set<string>();
const writtenIdeaSlugs = new Set<string>();
const refs: { from: string; expects: 'phil' | 'idea'; slug: string; field: string }[] = [];

for (let i = 1; i < parts.length; i += 2) {
  const fm = parts[i]?.trim();
  const body = (parts[i + 1] ?? '').trim();
  if (!fm) continue;

  const block = `---\n${fm}\n---\n${body}\n`;
  let parsed;
  try {
    parsed = matter(block);
  } catch (e) {
    console.error(`Falha ao parsear bloco ${(i + 1) / 2}:`, (e as Error).message);
    continue;
  }
  const data = parsed.data as any;
  if (!data.slug) {
    console.warn(`Bloco sem slug — pulando: ${fm.slice(0, 60)}…`);
    continue;
  }

  const isIdea = !!data.data_publicacao;
  const dir = isIdea ? IDEA_DIR : PHIL_DIR;
  const path = join(dir, `${data.slug}.md`);
  writeFileSync(path, block, 'utf8');

  if (isIdea) {
    ideaCount++;
    writtenIdeaSlugs.add(data.slug);
    if (data.filosofo) refs.push({ from: data.slug, expects: 'phil', slug: data.filosofo, field: 'filosofo' });
    for (const s of data.similares ?? []) refs.push({ from: data.slug, expects: 'idea', slug: s, field: 'similares' });
    for (const s of data.divergentes ?? []) refs.push({ from: data.slug, expects: 'idea', slug: s, field: 'divergentes' });
  } else {
    philCount++;
    writtenPhilSlugs.add(data.slug);
    for (const s of data.influencias ?? []) refs.push({ from: data.slug, expects: 'phil', slug: s, field: 'influencias' });
    for (const s of data.influenciou ?? []) refs.push({ from: data.slug, expects: 'phil', slug: s, field: 'influenciou' });
  }

  console.log(`✓ ${isIdea ? 'ideia    ' : 'filósofo '} → ${path}`);
}

console.log(`\nResumo: ${philCount} filósofos · ${ideaCount} ideias\n`);

const missing = refs.filter(r =>
  r.expects === 'phil' ? !writtenPhilSlugs.has(r.slug) : !writtenIdeaSlugs.has(r.slug)
);

if (missing.length > 0) {
  console.log(`⚠ ${missing.length} referência(s) para slugs ausentes — pnpm validate vai falhar:`);
  const byMissing = new Map<string, string[]>();
  for (const r of missing) {
    const k = `${r.slug} (${r.expects})`;
    if (!byMissing.has(k)) byMissing.set(k, []);
    byMissing.get(k)!.push(`${r.from}.${r.field}`);
  }
  for (const [slug, sources] of byMissing) {
    console.log(`  ${slug}  ←  ${sources.join(', ')}`);
  }
  console.log('\nOpções:');
  console.log('  1. Peça ao Perplexity para gerar as entradas faltantes');
  console.log('  2. Edite os arquivos removendo as referências ausentes');
}
