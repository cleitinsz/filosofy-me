/** @jsxImportSource preact */
import { useState, useEffect } from 'preact/hooks';
import Autocomplete from './Autocomplete';
import GuessRow from './GuessRow';
import { comparePhilosopher, type PhilosopherInfo } from '../lib/compare-philosopher';
import { decodeAnswerClient } from '../lib/daily';
import { loadGame, saveGame, type GameState } from '../lib/storage';
import { formatShare, type CellStatus } from '../lib/share';
import ShareButton from './ShareButton';

const MAX_GUESSES = 6;
const COLUMNS = ['Filósofo', 'Época', 'Região', 'Escola', 'Influências'];

function formatYear(n: number): string {
  if (!Number.isFinite(n) || n === 0) return '—';
  return n < 0 ? `${Math.abs(n)} a.C.` : String(n);
}

interface Props {
  date: string;
  encodedSlug: string;
  philosophers: PhilosopherInfo[];
}

function readForceSlug(): string | null {
  try {
    const url = new URL(window.location.href);
    return url.searchParams.get('force');
  } catch { return null; }
}

export default function PhilosopherGame({ date, encodedSlug, philosophers }: Props) {
  const forcedSlug = readForceSlug();
  const defaultSlug = decodeAnswerClient(encodedSlug);
  const targetSlug = forcedSlug ?? defaultSlug;
  const target =
    philosophers.find(p => p.slug === targetSlug) ??
    philosophers.find(p => p.slug === defaultSlug)!;

  const storageDate = forcedSlug ? `${date}:${forcedSlug}` : date;

  const [state, setState] = useState<GameState>(() =>
    loadGame('philosopher', storageDate) ?? { guesses: [], status: 'playing' }
  );

  useEffect(() => { saveGame('philosopher', storageDate, state); }, [state, storageDate]);

  function submit(slug: string) {
    if (state.status !== 'playing') return;
    const guess = philosophers.find(p => p.slug === slug);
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
    const g = philosophers.find(p => p.slug === slug)!;
    return comparePhilosopher(g, target);
  });

  const remaining = MAX_GUESSES - state.guesses.length;

  const remainingOptions = philosophers
    .filter(p => !state.guesses.includes(p.slug))
    .map(p => ({ slug: p.slug, nome: p.nome, meta: `${formatYear(p.anoNasc)} · ${p.escola.join(', ')}` }));

  const slugToName = new Map(philosophers.map(p => [p.slug, p.nome]));
  const formatInfluencias = (slugs: string[]) =>
    slugs.map(s => slugToName.get(s) ?? s).join(', ') || '—';

  return (
    <div class="fy-game" style={{ marginTop: 24 }}>
      {(state.status === 'won' || state.status === 'lost') && (() => {
        const shareRows: CellStatus[][] = results.map(r => [
          r.exact ? 'correct' : 'wrong',
          r.epoca,
          r.regiao,
          r.escola,
          r.influencias,
        ]);
        const isWon = state.status === 'won';
        const shareText = formatShare({
          mode: 'philosopher',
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
                  <a href={`/filosofo/${target.slug}`} class="fy-share-secondary">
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
            { label: formatYear(r.guess.anoNasc), status: r.epoca },
            { label: r.guess.regiao, status: r.regiao },
            { label: r.guess.escola.join('/') || '—', status: r.escola },
            { label: formatInfluencias(r.guess.influencias), status: r.influencias },
          ]} />
        ))}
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
            placeholder="Digite o nome de um filósofo…"
          />
          <p class="fy-foot-counter">
            {remaining} {remaining === 1 ? 'tentativa restante' : 'tentativas restantes'}
          </p>
        </>
      )}
    </div>
  );
}
