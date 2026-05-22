/** @jsxImportSource preact */
import { useState, useEffect } from 'preact/hooks';
import Autocomplete from './Autocomplete';
import GuessRow from './GuessRow';
import { comparePhilosopher, type PhilosopherInfo } from '../lib/compare-philosopher';
import { decodeAnswerClient } from '../lib/daily';
import { loadGame, saveGame, type GameState } from '../lib/storage';

const MAX_GUESSES = 6;
const COLUMNS = ['Filósofo', 'Época', 'Região', 'Escola', 'Influências'];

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
    .map(p => ({ slug: p.slug, nome: p.nome, meta: `${p.anoNasc} · ${p.escola.join(', ')}` }));

  const slugToName = new Map(philosophers.map(p => [p.slug, p.nome]));
  const formatInfluencias = (slugs: string[]) =>
    slugs.map(s => slugToName.get(s) ?? s).join(', ') || '—';

  return (
    <div class="fy-game" style={{ marginTop: 24 }}>
      {state.status === 'won' && (
        <div class="fy-win">
          <div class="left">
            <div class="eyebrow">Acertou em {state.guesses.length} {state.guesses.length === 1 ? 'tentativa' : 'tentativas'}</div>
            <h3>{target.nome}</h3>
          </div>
          <a href={`/filosofo/${target.slug}`} class="right">Ler sobre {target.nome} →</a>
        </div>
      )}

      {state.status === 'lost' && (
        <div class="fy-win" style={{ borderColor: 'var(--ink-3)' }}>
          <div class="left">
            <div class="eyebrow" style={{ color: 'var(--ink-3)' }}>Sem acerto hoje</div>
            <h3>A resposta era {target.nome}</h3>
          </div>
          <a href={`/filosofo/${target.slug}`} class="right">Saiba mais →</a>
        </div>
      )}

      <div class="fy-cols">
        {COLUMNS.map(c => <div key={c} class="fy-col-head" style={{ textAlign: 'center' }}>{c}</div>)}
      </div>

      <div class="fy-grid">
        {results.map((r, i) => (
          <GuessRow key={i} cells={[
            { label: r.guess.nome, status: r.exact ? 'correct' : 'wrong' },
            { label: String(r.guess.anoNasc), status: r.epoca },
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
