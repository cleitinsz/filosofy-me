#!/usr/bin/env node
// Corrige referências cruzadas em src/content/philosophers e src/content/ideas:
// - Resolve aliases conhecidos (spinoza → espinosa, foucault → michel-foucault, etc)
// - Resolve por sufixo: qualquer slug curto que case com -<ref> em um slug existente
// - Remove referências para slugs que não existem (após resolução)

import { readdirSync, readFileSync, writeFileSync } from 'fs';
import { join } from 'path';
import matter from 'gray-matter';

const PHIL_DIR = 'src/content/philosophers';
const IDEA_DIR = 'src/content/ideas';

// Aliases manuais (variantes que não casam por sufixo)
const MANUAL_ALIASES: Record<string, string> = {
  spinoza: 'espinosa',
};

function readDir(dir: string) {
  return readdirSync(dir).filter(f => f.endsWith('.md')).map(f => {
    const path = join(dir, f);
    const raw = readFileSync(path, 'utf8');
    const parsed = matter(raw);
    const slug = (parsed.data as any).slug ?? f.replace(/\.md$/, '');
    return { path, slug, raw, parsed };
  });
}

const phils = readDir(PHIL_DIR);
const ideas = readDir(IDEA_DIR);

const philSlugs = new Set(phils.map(p => p.slug));
const ideaSlugs = new Set(ideas.map(i => i.slug));

function resolve(ref: string, universe: Set<string>): string | null {
  if (universe.has(ref)) return ref;
  if (MANUAL_ALIASES[ref] && universe.has(MANUAL_ALIASES[ref])) return MANUAL_ALIASES[ref];
  // Try suffix match: find slugs ending with "-<ref>"
  const matches = [...universe].filter(s => s.endsWith(`-${ref}`));
  if (matches.length === 1) return matches[0];
  return null;
}

function fixArray(arr: any, universe: Set<string>): { fixed: string[]; removed: string[]; changed: boolean } {
  if (!Array.isArray(arr)) return { fixed: [], removed: [], changed: false };
  const fixed: string[] = [];
  const removed: string[] = [];
  let changed = false;
  for (const ref of arr) {
    if (typeof ref !== 'string') continue;
    const resolved = resolve(ref, universe);
    if (resolved === null) {
      removed.push(ref);
      changed = true;
    } else {
      if (resolved !== ref) changed = true;
      fixed.push(resolved);
    }
  }
  return { fixed, removed, changed };
}

function fixScalar(ref: any, universe: Set<string>): { value: string | null; removed: boolean; changed: boolean } {
  if (typeof ref !== 'string') return { value: ref, removed: false, changed: false };
  const resolved = resolve(ref, universe);
  if (resolved === null) return { value: null, removed: true, changed: true };
  return { value: resolved, removed: false, changed: resolved !== ref };
}

let totalFixed = 0;
const log: string[] = [];

for (const { path, parsed } of phils) {
  const data = parsed.data as any;
  let changed = false;
  for (const field of ['influencias', 'influenciou'] as const) {
    const r = fixArray(data[field], philSlugs);
    if (r.changed) {
      changed = true;
      if (r.removed.length > 0) log.push(`  ${data.slug}.${field}: removidos [${r.removed.join(', ')}]`);
      data[field] = r.fixed;
    }
  }
  if (changed) {
    writeFileSync(path, matter.stringify(parsed.content, data), 'utf8');
    totalFixed++;
  }
}

for (const { path, parsed } of ideas) {
  const data = parsed.data as any;
  let changed = false;
  const fScalar = fixScalar(data.filosofo, philSlugs);
  if (fScalar.changed) {
    changed = true;
    if (fScalar.removed) log.push(`  ${data.slug}.filosofo: ${data.filosofo} → REMOVIDO`);
    data.filosofo = fScalar.value;
  }
  for (const field of ['similares', 'divergentes'] as const) {
    const r = fixArray(data[field], ideaSlugs);
    if (r.changed) {
      changed = true;
      if (r.removed.length > 0) log.push(`  ${data.slug}.${field}: removidos [${r.removed.join(', ')}]`);
      data[field] = r.fixed;
    }
  }
  if (changed) {
    writeFileSync(path, matter.stringify(parsed.content, data), 'utf8');
    totalFixed++;
  }
}

console.log(`${totalFixed} arquivo(s) atualizados.`);
if (log.length > 0) {
  console.log('\nAlterações:');
  for (const l of log) console.log(l);
}
