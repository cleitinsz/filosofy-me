# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

**Filosofy** — Termo/Wordle de filosofia em PT-BR. Site estático (Astro SSG) com dois modos de jogo diário (adivinhar Conceito ou Filósofo) e uma biblioteca editorial de ideias/filósofos conectados em grafo. Projeto pessoal, não-comercial.

Spec autoritativa: `docs/superpowers/specs/2026-05-22-filosofy-design.md`
Plano de implementação: `docs/superpowers/plans/2026-05-22-filosofy.md`

## Comandos

```sh
pnpm dev               # localhost:4321 (Astro + HMR)
pnpm build             # validate + astro build → ./dist
pnpm preview           # serve ./dist localmente
pnpm test              # vitest run
pnpm test:watch
pnpm test [filter]     # ex: pnpm test compare-concept
pnpm test:e2e          # playwright (sobe build + preview)
pnpm astro check       # type-check Astro + TS
```

**Use `pnpm preview`** (não `pnpm dev`) quando for testar velocidade de carregamento — `dev` compila páginas sob demanda e é enganosamente lento.

## Pipeline de conteúdo

Conteúdo é Markdown em `src/content/`. **Não edite os MDs à mão para imports em lote** — use o pipeline:

```sh
# 1. Cole a saída do Perplexity (ou similar) em ./import.md (gitignored)
pnpm split-import      # quebra import.md em src/content/{philosophers,ideas}/*.md
pnpm fix-refs          # resolve aliases (spinoza→espinosa, foucault→michel-foucault) + remove órfãs

# Para popular similares/divergentes de ideias existentes sem reescrever texto:
# Cole YAML de relações em ./relations.md
pnpm apply-relations   # atualiza só esses campos

pnpm validate          # checa integridade do grafo (referências cruzadas, datas únicas)
pnpm new-idea          # scaffold interativo de UMA ideia
```

O splitter é **tolerante a formatos bagunçados do Perplexity**: insere `---` ausentes, conserta `]` → `[]`, ignora cabeçalhos de seção como "Sócrates" ou "Ideias".

## Arquitetura

### Modelo de dados (`src/content/config.ts`)

Duas coleções Astro com schema Zod:
- **`philosophers/<slug>.md`**: `nome, epoca (string "1844-1900"), seculo, regiao, tradicao, escola[], ramos[], influencias[], influenciou[]`
- **`ideas/<slug>.md`**: `nome, filosofo (slug), epoca (number — aceita "~1976"), ramo, escola, similares[], divergentes[], data_publicacao "YYYY-MM-DD"`

`slug` é opcional no frontmatter (Astro 5 deriva do filename). Datas em ideias precisam ser string entre aspas para sobreviver ao YAML.

### Grafo bidirecional derivado no build

`src/pages/filosofo/[slug].astro` e `src/pages/ideia/[slug].astro` computam **simetria automaticamente**: se A declara B em `influencias`, B aparece em `influenciou` de A no build, mesmo que B.md não declare. Mesma lógica para `similares`/`divergentes`. **Consequência prática:** ao criar conteúdo, preencha apenas um lado de cada relação — o outro vem de graça.

### Jogo (ilhas Preact)

- `src/components/ConceptGame.tsx` e `PhilosopherGame.tsx` — ilhas com `client:only="preact"` (intencional: evita hydration mismatch quando `localStorage` é lido durante init)
- Lógica de comparação isolada em `src/lib/compare-concept.ts` e `compare-philosopher.ts` (puros, testáveis)
- `src/lib/daily.ts` — seleção do dia via `data_publicacao` + ofuscação base64 da resposta
- `src/lib/storage.ts` — wrapper resiliente de `localStorage` (chave: `filosofy:{mode}:{date}[:forcedSlug]`)

### Override de alvo

Query param `?force=<slug>` em qualquer ambiente substitui o alvo do dia. Em dev (`import.meta.env.DEV`), um painel flutuante (`DevPanel.tsx`) no canto inferior direito oferece seletor + botão de reset. Progresso forçado é isolado em chave separada do localStorage (`filosofy:concept:2026-05-22:eterno-retorno`) — não pisa no real.

### Design system

`src/styles/global.css` tem **tokens em CSS variables** (`--bg`, `--ink`, `--carmim`, `--correct`, etc.) + classes nomeadas (`.fy-cell`, `.fy-win`, `.fy-share-btn`, `.fy-rel-card`, ...). Dark mode é override de `:root` ativado via `body.dark` (toggle persiste em `filosofy:theme`).

**Não use utility classes do Tailwind para visuais.** Tailwind está no projeto mas serve só de preflight/reset. Tudo de visual é classe semântica + CSS var. Razão: as identidades visuais vêm de exports do Claude Design (em `design/`, `design-dark/`, `design-share/`) que distribuem CSS via classes nomeadas.

### Share (estilo Termo)

`src/lib/share.ts` produz texto plaintext com grid de emojis (🟩🟨⬜🔼🔽) sem revelar a resposta. `ShareButton.tsx` mostra preview inline antes de copiar. Em modo `?force=` (dev), share é desativado pra não vazar tentativas em alvos não-canônicos.

## Testes

- **Unit (Vitest)** em `tests/unit/` — comparações, daily picking, share format, validações de grafo. Para tests que precisam de `localStorage`, use docblock `// @vitest-environment jsdom` no topo do arquivo (`environmentMatchGlobs` não é suportado em Vitest 4).
- **E2E (Playwright)** em `tests/e2e/` — sobe build+preview e testa fluxos. Os browsers ficam em cache local; primeira execução em ambiente novo precisa de `pnpm exec playwright install chromium`.

## Convenções de slugs

- Kebab-case sem acento (`g-e-m-anscombe`, `agostinho-de-hipona`)
- Use nome conhecido em PT quando claro (`espinosa`, não `spinoza`; `platon`, não `platao`)
- Slugs do banco atual em `src/content/philosophers/` e `src/content/ideas/` — `pnpm validate` falha se um ref apontar pra slug inexistente

## Diretórios de design

`design/`, `design-dark/`, `design-share/` contêm exports do Claude Design (artboards JSX para inspeção visual + `tokens.css` definitivo). **Não edite** — são entradas read-only. Quando o design evolui, o fluxo é: baixar novo bundle, copiar partes relevantes de `tokens.css` para `src/styles/global.css`, atualizar templates.

## Stack

- Astro 5 SSG (`output: 'static'`) + content collections
- Preact 10 (ilhas; nunca React)
- Tailwind v3 (só reset; vars CSS são o sistema)
- Vitest 4 + Playwright 1.60 + jsdom (per-file via docblock)
- gray-matter + js-yaml para scripts de conteúdo
- pnpm (Node 22+)
