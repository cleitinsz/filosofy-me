/** @jsxImportSource preact */
import { useState, useEffect } from 'preact/hooks';
import Autocomplete from './Autocomplete';
import GuessRow from './GuessRow';
import { compareConcept, type ConceptInfo } from '../lib/compare-concept';
import { decodeAnswerClient } from '../lib/daily';
import { loadGame, saveGame, type GameState } from '../lib/storage';
import { formatShare, type CellStatus } from '../lib/share';
import ShareButton from './ShareButton';

const MAX_GUESSES = 6;
const COLUMNS = ['Conceito', 'Época', 'Ramo', 'Escola', 'Filósofo'];

interface Props {
  date: string;
  encodedSlug: string;
  concepts: ConceptInfo[];
}

function readForceSlug(): string | null {
  try {
    const url = new URL(window.location.href);
    return url.searchParams.get('force');
  } catch { return null; }
}

export default function ConceptGame({ date, encodedSlug, concepts }: Props) {
  const forcedSlug = readForceSlug();
  const defaultSlug = decodeAnswerClient(encodedSlug);
  const targetSlug = forcedSlug ?? defaultSlug;
  const target =
    concepts.find(c => c.slug === targetSlug) ??
    concepts.find(c => c.slug === defaultSlug)!;

  const storageDate = forcedSlug ? `${date}:${forcedSlug}` : date;

  const [state, setState] = useState<GameState>(() =>
    loadGame('concept', storageDate) ?? { guesses: [], status: 'playing' }
  );

  useEffect(() => { saveGame('concept', storageDate, state); }, [state, storageDate]);

  function submit(slug: string) {
    if (state.status !== 'playing') return;
    const guess = concepts.find(c => c.slug === slug);
    if (!guess) return;
    const next: GameState = { ...state, guesses: [...state.guesses, slug] };
    if (guess.slug === target.slug) {
      next.status = 'won';
      next.solvedAt = Date.now();
    } else if (next.guesses.length >= MAX_GUESSES) {
      next.status = 'lost';
    }
    setState(next);
  }

  const results = state.guesses.map(slug => {
    const g = concepts.find(c => c.slug === slug)!;
    return compareConcept(g, target);
  });

  const remaining = MAX_GUESSES - state.guesses.length;

  // Remaining options (don't suggest already-guessed)
  const remainingOptions = concepts
    .filter(c => !state.guesses.includes(c.slug))
    .map(c => ({ slug: c.slug, nome: c.nome, meta: `${c.epoca} · ${c.escola}` }));

  return (
    <div class="fy-game" style={{ marginTop: 24 }}>
      {(state.status === 'won' || state.status === 'lost') && (() => {
        const shareRows: CellStatus[][] = results.map(r => [
          r.exact ? 'correct' : 'wrong',
          r.epoca,
          r.ramo,
          r.escola,
          r.filosofo,
        ]);
        const isWon = state.status === 'won';
        const shareText = formatShare({
          mode: 'concept',
          date,
          attempts: state.guesses.length,
          maxAttempts: 6,
          solved: isWon,
          rows: shareRows,
        });
        return (
          <div class={`fy-win${isWon ? '' : ' loss'}`}>
            <div style={{ width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, flexWrap: 'wrap' }}>
                <div class="left">
                  <div class="eyebrow">
                    {isWon
                      ? `Acertou em ${state.guesses.length} ${state.guesses.length === 1 ? 'tentativa' : 'tentativas'}`
                      : 'Sem acerto hoje'}
                  </div>
                  <h3>{isWon ? target.nome : `A resposta era ${target.nome}`}</h3>
                </div>
                <div class="fy-win-actions">
                  <ShareButton
                    text={shareText}
                    forced={!!forcedSlug}
                    helpText={isWon ? undefined : 'Mesmo sem acerto, vale partilhar a tentativa. Um X/6 tem a sua dignidade.'}
                  />
                  <a href={`/ideia/${target.slug}`} class="fy-share-secondary">
                    {isWon ? `Ler sobre ${target.nome}` : 'Saiba mais'} →
                  </a>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      <div class="fy-cols">
        {COLUMNS.map(c => <div key={c} class="fy-col-head" style={{ textAlign: 'center' }}>{c}</div>)}
      </div>

      <div class="fy-grid">
        {results.map((r, i) => (
          <GuessRow key={i} cells={[
            { label: r.guess.nome, status: r.exact ? 'correct' : 'wrong' },
            { label: String(r.guess.epoca), status: r.epoca },
            { label: r.guess.ramo, status: r.ramo },
            { label: r.guess.escola, status: r.escola },
            { label: r.guess.filosofo, status: r.filosofo },
          ]} />
        ))}
        {/* Render empty placeholder rows for remaining attempts */}
        {state.status === 'playing' && Array.from({ length: remaining }).map((_, i) => (
          <div key={`empty-${i}`} class="fy-row">
            {COLUMNS.map((_, j) => <div key={j} class="fy-cell" />)}
          </div>
        ))}
      </div>

      {state.status === 'playing' && (
        <>
          <Autocomplete
            options={remainingOptions}
            onSelect={submit}
            placeholder="Digite um conceito filosófico…"
          />
          <p class="fy-foot-counter">
            {remaining} {remaining === 1 ? 'tentativa restante' : 'tentativas restantes'}
          </p>
        </>
      )}
    </div>
  );
}
