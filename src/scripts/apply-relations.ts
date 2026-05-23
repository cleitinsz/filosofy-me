#!/usr/bin/env node
// Lê relations.md (blocos YAML por slug com similares/divergentes)
// e atualiza só esses campos nos MDs de src/content/ideas, preservando o resto.

import { readFileSync, writeFileSync, existsSync, readdirSync } from 'fs';
import { join } from 'path';
import matter from 'gray-matter';
import { load as yamlLoad } from 'js-yaml';

const INPUT = 'relations.md';
const IDEA_DIR = 'src/content/ideas';

if (!existsSync(INPUT)) {
  console.error(`Não encontrei ${INPUT} na raiz do projeto.`);
  process.exit(1);
}

const raw = readFileSync(INPUT, 'utf8').replace(/\r\n/g, '\n');
const blocks = raw.split(/^---\s*$/m).map(s => s.trim()).filter(Boolean);

const universe = new Set(
  readdirSync(IDEA_DIR).filter(f => f.endsWith('.md')).map(f => f.replace(/\.md$/, ''))
);

let updated = 0;
const skipped: string[] = [];
const orphanRefs: string[] = [];

for (const block of blocks) {
  let parsed: any;
  try {
    parsed = yamlLoad(block);
  } catch (e) {
    console.error('Falha ao parsear bloco:', (e as Error).message);
    continue;
  }
  if (!parsed?.slug) continue;

  const slug = parsed.slug as string;
  const path = join(IDEA_DIR, `${slug}.md`);
  if (!existsSync(path)) {
    skipped.push(slug);
    continue;
  }

  const similares = (parsed.similares ?? []).filter((s: string) => {
    if (!universe.has(s)) { orphanRefs.push(`${slug}.similares → ${s}`); return false; }
    return true;
  });
  const divergentes = (parsed.divergentes ?? []).filter((s: string) => {
    if (!universe.has(s)) { orphanRefs.push(`${slug}.divergentes → ${s}`); return false; }
    return true;
  });

  const fileRaw = readFileSync(path, 'utf8');
  const file = matter(fileRaw);
  file.data.similares = similares;
  file.data.divergentes = divergentes;

  writeFileSync(path, matter.stringify(file.content, file.data), 'utf8');
  updated++;
  console.log(`✓ ${slug}  similares=${similares.length}  divergentes=${divergentes.length}`);
}

console.log(`\n${updated} arquivo(s) atualizados.`);
if (skipped.length) console.log(`Pulados (slug sem MD): ${skipped.join(', ')}`);
if (orphanRefs.length) {
  console.log('\n⚠ Refs órfãs ignoradas:');
  for (const r of orphanRefs) console.log(`  ${r}`);
}
