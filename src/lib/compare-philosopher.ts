import type { Match, EpocaCmp } from './compare-concept';

export interface PhilosopherInfo {
  slug: string;
  nome: string;
  anoNasc: number;
  regiao: string;
  tradicao: string;
  escola: string[];
  ramos: string[];
  influencias: string[];
}

export interface PhilosopherResult {
  guess: PhilosopherInfo;
  epoca: EpocaCmp;
  regiao: Match;
  escola: Match;
  ramos: Match;
  influencias: Match;
  exact: boolean;
}

export function comparePhilosopher(guess: PhilosopherInfo, target: PhilosopherInfo): PhilosopherResult {
  const epoca: EpocaCmp =
    guess.anoNasc === target.anoNasc ? 'correct'
    : guess.anoNasc < target.anoNasc ? 'later'
    : 'earlier';

  const regiao: Match = guess.regiao === target.regiao ? 'correct' : 'wrong';
  const escola: Match = setMatch(guess.escola, target.escola);
  const ramos: Match = setMatch(guess.ramos, target.ramos);
  const influencias: Match = setMatch(guess.influencias, target.influencias);

  return { guess, epoca, regiao, escola, ramos, influencias, exact: guess.slug === target.slug };
}

/**
 * Compares two string arrays by set semantics:
 *   'correct' – both sets are identical (same elements, same size)
 *   'partial'  – there is at least one element in common but the sets differ
 *   'wrong'    – no elements in common (or both empty and treated as no-match)
 *
 * Edge case: two empty arrays return 'correct' because both philosophers
 * genuinely share "no influences listed", which is a meaningful exact match.
 */
function setMatch(a: string[], b: string[]): Match {
  if (a.length === 0 && b.length === 0) return 'correct';
  const setA = new Set(a);
  const setB = new Set(b);
  const intersection = [...setA].filter(x => setB.has(x));
  if (intersection.length === 0) return 'wrong';
  if (setA.size === setB.size && intersection.length === setA.size) return 'correct';
  return 'partial';
}
