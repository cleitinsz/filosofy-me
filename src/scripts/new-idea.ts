#!/usr/bin/env node
import { writeFileSync, existsSync } from 'fs';
import { join } from 'path';
import { createInterface } from 'readline/promises';
import { stdin as input, stdout as output } from 'process';

const rl = createInterface({ input, output });

const slug = (await rl.question('slug (kebab-case): ')).trim();
const nome = (await rl.question('nome: ')).trim();
const filosofo = (await rl.question('slug do filósofo: ')).trim();
const epoca = (await rl.question('época (ano, ex: 1882): ')).trim();
const ramo = (await rl.question('ramo (Ética/Metafísica/...): ')).trim();
const escola = (await rl.question('escola: ')).trim();
const data = (await rl.question('data_publicacao (YYYY-MM-DD): ')).trim();
await rl.close();

if (!slug || !nome || !filosofo || !epoca || !ramo || !escola || !data) {
  console.error('Todos os campos são obrigatórios.');
  process.exit(1);
}

const path = join('src/content/ideas', `${slug}.md`);
if (existsSync(path)) {
  console.error(`Já existe: ${path}`);
  process.exit(1);
}

const md = `---
slug: ${slug}
nome: ${nome}
filosofo: ${filosofo}
epoca: ${epoca}
ramo: ${ramo}
escola: ${escola}
similares: []
divergentes: []
data_publicacao: "${data}"
---
[Descrição. Substituir por rascunho gerado por IA + revisão manual.]
`;

writeFileSync(path, md, 'utf8');
console.log(`Criado: ${path}`);
console.log('Próximos passos:');
console.log('  1. Pedir rascunho de descrição a um LLM (cole o frontmatter como contexto)');
console.log('  2. Editar o arquivo e preencher similares/divergentes consultando o banco existente');
console.log('  3. pnpm astro check && pnpm build');
console.log('  4. git commit');
