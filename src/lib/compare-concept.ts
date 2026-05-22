export interface ConceptInfo {
  slug: string;
  nome: string;
  filosofo: string;
  filosofoTradicao: string;
  epoca: number;
  ramo: string;
  escola: string;
}

export type Match = 'correct' | 'partial' | 'wrong';
export type EpocaCmp = 'correct' | 'earlier' | 'later';

export interface ConceptResult {
  guess: ConceptInfo;
  epoca: EpocaCmp;
  ramo: Match;
  escola: Match;
  filosofo: Match;
  exact: boolean;
}

export function compareConcept(guess: ConceptInfo, target: ConceptInfo): ConceptResult {
  const epoca: EpocaCmp =
    guess.epoca === target.epoca ? 'correct'
    : guess.epoca > target.epoca ? 'later'
    : 'earlier';

  const ramo: Match = guess.ramo === target.ramo ? 'correct' : 'wrong';

  const escola: Match =
    guess.escola === target.escola ? 'correct'
    : sharesSchoolFamily(guess.escola, target.escola) ? 'partial'
    : 'wrong';

  const filosofo: Match =
    guess.filosofo === target.filosofo ? 'correct'
    : guess.filosofoTradicao === target.filosofoTradicao ? 'partial'
    : 'wrong';

  return {
    guess, epoca, ramo, escola, filosofo,
    exact: guess.slug === target.slug,
  };
}

const SCHOOL_FAMILIES: Record<string, string[]> = {
  Fenomenologia: ['Existencialismo'],
  Existencialismo: ['Fenomenologia'],
  'Idealismo Alemão': ['Romantismo'],
};

function sharesSchoolFamily(a: string, b: string): boolean {
  return (SCHOOL_FAMILIES[a] ?? []).includes(b) || (SCHOOL_FAMILIES[b] ?? []).includes(a);
}
