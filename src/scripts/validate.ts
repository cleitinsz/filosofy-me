#!/usr/bin/env node
import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';
import matter from 'gray-matter';
import { validateRelations } from '../lib/relations.js';

function readCol(dir: string): any[] {
  return readdirSync(dir)
    .filter(f => f.endsWith('.md'))
    .map(f => {
      const data = matter(readFileSync(join(dir, f), 'utf8')).data as any;
      // Astro 5 strips frontmatter slug — derive from filename if missing
      if (!data.slug) data.slug = f.replace(/\.md$/, '');
      return data;
    });
}

const ideas = readCol('src/content/ideas');
const philosophers = readCol('src/content/philosophers');

// Check duplicate data_publicacao
const datas = ideas.map(i => i.data_publicacao);
const dupIdx = datas.findIndex((d, i) => datas.indexOf(d) !== i);
if (dupIdx !== -1) {
  console.error(`data_publicacao duplicada: ${datas[dupIdx]}`);
  process.exit(1);
}

const r = validateRelations(ideas as any, philosophers as any);
if (!r.ok) {
  console.error('Erros de integridade no conteúdo:');
  for (const e of r.errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log('Conteúdo OK');
