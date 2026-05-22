# Filosofy

Site no estilo Termo focado em filosofia. Uma ideia por dia, dois modos de jogo (Conceito e Filósofo), arquivo navegável.

**Dominio:** filosofy.me (a configurar)
**Spec:** [docs/superpowers/specs/2026-05-22-filosofy-design.md](docs/superpowers/specs/2026-05-22-filosofy-design.md)
**Plano:** [docs/superpowers/plans/2026-05-22-filosofy.md](docs/superpowers/plans/2026-05-22-filosofy.md)

## Dev

```sh
pnpm install
pnpm dev          # localhost:4321
pnpm test         # unit (vitest)
pnpm test:e2e     # e2e (playwright)
pnpm validate     # checa integridade do conteudo
pnpm build        # gera site estatico em ./dist
```

## Adicionar uma ideia

```sh
pnpm new-idea
```

Edite o arquivo gerado em `src/content/ideas/`. Preencha o texto (rascunho de LLM + revisao manual) e popule `similares`/`divergentes` consultando o banco existente. Commit + push -> deploy.

## Stack

- **Astro** SSG + content collections (Markdown + Zod)
- **Preact** ilhas de interatividade no jogo
- **Tailwind** + design tokens em CSS variables (`src/styles/global.css`)
- **Vitest** unit + **Playwright** E2E

## Deploy

Vercel ou Netlify — basta apontar para o repo. Comando: `pnpm build`. Output: `dist`.
