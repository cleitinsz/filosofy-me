# Filosofy — Design Document

**Data:** 2026-05-22
**Tipo:** Projeto pessoal, não-comercial, sem monetização

## Resumo

Site no formato do Termo, mas voltado para filosofia. Todo dia uma ideia/conceito filosófico complexo é publicada e o usuário joga um mini-jogo de adivinhação em dois modos (estilo dueto/quarteto do Termo). Após resolver, acessa uma página rica detalhando a ideia, o filósofo de origem e conexões com ideias similares ou divergentes. Dias passados ficam disponíveis em um arquivo navegável, formando uma biblioteca filosófica que cresce com o tempo.

## Objetivos

- Criar um jogo diário leve com valor educativo real
- Construir, ao longo do tempo, uma biblioteca navegável de ideias filosóficas interconectadas (grafo)
- Operar com custo zero e fricção operacional mínima
- Foco em conteúdo, não em gestão de usuários

## Não-objetivos

- Não é SaaS, não tem monetização
- Sem contas de usuário, sem backend de auth
- Sem rede social, comentários ou contribuição da comunidade (por ora)

## Decisões-chave (resumo)

| Decisão | Escolha |
|---|---|
| Estilo de interação | Jogo de adivinhação (modo Conceito + modo Filósofo) |
| Mecânica | Híbrido — palpite + feedback por categorias (estilo Loldle/Mundle) |
| Tentativas/dia | 6 (igual Termo) |
| Detalhamento das ideias | Bloqueado até resolver o jogo do dia; arquivo navegável dos dias passados |
| Fonte de conteúdo | Banco pré-populado em lote (B) + rascunho via IA com revisão manual (C) |
| Autenticação | Anônimo total — `localStorage` |
| Arquitetura | SSG puro (Astro), conteúdo em Markdown no repo |
| Compartilhamento social (grid de emojis) | **Backlog** — decidir depois |

## Stack

- **Astro** com content collections tipadas (Zod) — valida frontmatter no build
- **Preact** como ilha de interatividade na home do jogo (~3kb)
- **Tailwind CSS** para estilização
- **Vitest** para unit tests
- **Playwright** para E2E mínimo
- **Deploy:** Vercel ou Netlify (free tier)
- **Repo:** GitHub público

## Modelo de Conteúdo

Duas coleções no Astro:

### `philosophers/<slug>.md`

```yaml
---
slug: nietzsche
nome: Friedrich Nietzsche
epoca: 1844-1900
seculo: XIX
regiao: Ocidental
tradicao: Filosofia Continental
escola: [Existencialismo, Niilismo]
ramos: [Ética, Metafísica, Estética]
influencias: [schopenhauer, heraclito]
influenciou: [heidegger, foucault, deleuze]
---
Biografia, contexto, obras principais...
```

### `ideas/<slug>.md`

```yaml
---
slug: eterno-retorno
nome: Eterno Retorno
filosofo: nietzsche
epoca: 1882
ramo: Metafísica
escola: Niilismo
similares: [amor-fati, vontade-de-potencia]
divergentes: [progresso-hegeliano, escatologia-crista]
data_publicacao: 2026-06-15
---
Descrição rica, citações, contexto histórico...
```

Relações são por slug — formam um grafo navegável. Validação no build garante integridade referencial.

## Rotas

```
/                          Jogo do dia (modo Conceito)
/filosofo                  Jogo do dia (modo Filósofo)
/arquivo                   Lista cronológica paginada das ideias passadas
/ideia/[slug]              Página rica da ideia
/filosofo/[slug]           Página do filósofo
/sobre                     Sobre o projeto
```

### Comportamento da home

- Não jogou hoje → mostra o jogo
- Já acertou ou esgotou → mostra resultado + CTA para a página rica da ideia + link para o modo Filósofo
- Estado salvo em `localStorage` com chave por data (ex: `filosofy:2026-05-22`)

### Seleção do dia

Determinada pelo campo `data_publicacao` do frontmatter. O build gera um `daily.json` mapeando `data → slug`. Resposta vem ofuscada em base64 no bundle do cliente — mesma abordagem do Termo.

### Navegação entre ideias

A página `/ideia/[slug]` exibe chips/cards de "Ideias similares" e "Ideias divergentes" lincando para outras ideias. Igual para filósofos via `influencias`/`influenciou`. O grafo é navegável a partir de qualquer nó.

## Mecânica do Jogo

- Input com **autocomplete restrito** à lista de filósofos/conceitos do banco — sem autocomplete o jogador chuta ortografia inexistente e quebra o feedback.
- Até **6 tentativas**.
- Cada palpite gera uma linha no grid com indicadores por dimensão.

### Modo Conceito — colunas de feedback

| Coluna | Indicador |
|---|---|
| Conceito chutado | nome |
| Época | ✅ mesma / ⬆️ alvo posterior / ⬇️ alvo anterior |
| Ramo | ✅ / ❌ |
| Escola | ✅ / 🟨 relacionada / ❌ |
| Filósofo de origem | ✅ / 🟨 mesma tradição / ❌ |

### Modo Filósofo — colunas de feedback

| Coluna | Indicador |
|---|---|
| Filósofo chutado | nome |
| Época | ✅ / ⬆️ / ⬇️ |
| Região/Tradição | ✅ / ❌ |
| Escola | ✅ / 🟨 relacionada / ❌ |
| Ramo principal | ✅ / 🟨 sobreposto / ❌ |
| Influências | ✅ se compartilham ao menos uma |

### Estados

- **Vitória:** todas as colunas ✅ (slug exato) → revela página rica
- **Derrota:** 6 erros → revela resposta + página rica
- **🟨 parcial:** existe relação no grafo mas não match exato (ex: chutei Sartre, alvo é Camus → escola Existencialismo é 🟨)

## Pipeline de Conteúdo

Combo B+C decidido: banco pré-populado em lote com rascunho via IA revisado à mão.

1. Script local `pnpm new-idea` solicita conceito ou filósofo
2. Script chama LLM gerando rascunho MD com frontmatter pré-preenchido (sugerindo relações com base no banco existente)
3. Revisão manual do MD — ajustar texto, validar relações
4. Commit → push → deploy automático
5. `data_publicacao` agenda a entrada no ar (preparar lote, publicar gradualmente)

### Validações no build (Zod)

- Todo slug referenciado (`similares`, `divergentes`, `influencias`, `influenciou`, `filosofo`) precisa existir no banco
- `data_publicacao` única — sem dois conceitos no mesmo dia
- Campos obrigatórios não vazios

## Tratamento de Erros

- **Sem ideia agendada para o dia:** fallback aleatório do arquivo + warning visível em dev
- **`localStorage` indisponível** (navegação anônima): jogo funciona, mas progresso/streak não persiste
- **Slug referenciado inexistente:** build falha antes do deploy

## Testes

- **Unit (Vitest):** função de comparação de palpite por dimensão — núcleo da mecânica, alta densidade lógica
- **E2E (Playwright):** smoke do fluxo crítico — carregar jogo do dia, dar palpite, receber feedback, vencer, ver página rica

## Riscos e Mitigações

| Risco | Mitigação |
|---|---|
| Sustentabilidade de produção diária de conteúdo | Banco pré-populado em lotes + agendamento por `data_publicacao` |
| Qualidade de rascunhos de IA | Revisão manual obrigatória antes de commit |
| Resposta exposta no bundle | Ofuscação leve (base64) — igual Termo; aceito para projeto pessoal |
| Estado perdido em troca de dispositivo | Aceito por design (anônimo total) |

## Itens em Backlog (decisão futura)

- Sistema de compartilhamento social estilo grid do Termo (🟩🟨⬜)
- Streak / estatísticas agregadas
- Versão internacional / inglês
- Contribuição da comunidade
