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

// ----- Vocabulário controlado (B) -----
// Termos canônicos para campos comparados no jogo. Manter ordenado.
const RAMOS_VALIDOS = new Set([
  'Metafísica', 'Ontologia', 'Epistemologia', 'Ética', 'Política', 'Estética',
  'Lógica', 'Filosofia da Mente', 'Filosofia da Linguagem', 'História',
  'Educação', 'Teologia', 'Matemática', 'Economia', 'Crítica da Cultura',
]);
const REGIOES_VALIDAS = new Set([
  'Ocidental', 'Oriental', 'Árabe-Islâmica', 'Africana',
]);

const vocabErros: string[] = [];

for (const i of ideas) {
  if (!RAMOS_VALIDOS.has(i.ramo)) {
    vocabErros.push(`Ideia "${i.slug}": ramo "${i.ramo}" fora do vocabulário controlado`);
  }
}
for (const p of philosophers) {
  if (!REGIOES_VALIDAS.has(p.regiao)) {
    vocabErros.push(`Filósofo "${p.slug}": regiao "${p.regiao}" fora do vocabulário controlado`);
  }
  for (const ramo of p.ramos ?? []) {
    if (!RAMOS_VALIDOS.has(ramo)) {
      vocabErros.push(`Filósofo "${p.slug}": ramo "${ramo}" fora do vocabulário controlado`);
    }
  }
}

if (vocabErros.length > 0) {
  console.error('Erros de vocabulário (B):');
  for (const e of vocabErros) console.error(`  - ${e}`);
  console.error('\nCorrija o termo ou adicione-o à lista canônica em src/scripts/validate.ts');
  process.exit(1);
}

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
