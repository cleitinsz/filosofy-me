import { describe, it, expect } from 'vitest';
import { comparePhilosopher, type PhilosopherInfo } from '../../src/lib/compare-philosopher';

const nietzsche: PhilosopherInfo = {
  slug: 'nietzsche', nome: 'Nietzsche', anoNasc: 1844,
  regiao: 'Ocidental', tradicao: 'Filosofia Continental',
  escola: ['Existencialismo', 'Niilismo'], ramos: ['Ética', 'Metafísica'],
  influencias: ['schopenhauer'],
};

const sartre: PhilosopherInfo = {
  slug: 'sartre', nome: 'Sartre', anoNasc: 1905,
  regiao: 'Ocidental', tradicao: 'Filosofia Continental',
  escola: ['Existencialismo'], ramos: ['Ética', 'Ontologia'],
  influencias: ['nietzsche'],
};

const schopenhauer: PhilosopherInfo = {
  slug: 'schopenhauer', nome: 'Schopenhauer', anoNasc: 1788,
  regiao: 'Ocidental', tradicao: 'Filosofia Continental',
  escola: ['Idealismo Alemão'], ramos: ['Metafísica', 'Ética'],
  influencias: [],
};

describe('comparePhilosopher', () => {
  it('match exato', () => {
    const r = comparePhilosopher(nietzsche, nietzsche);
    expect(r.exact).toBe(true);
    expect(r.epoca).toBe('correct');
    expect(r.regiao).toBe('correct');
    // escola idêntica → correct
    expect(r.escola).toBe('correct');
  });

  it('Sartre como palpite, Nietzsche é o alvo → palpite mais novo, escola parcial, influencias wrong', () => {
    const r = comparePhilosopher(sartre, nietzsche);
    // sartre nasceu 1905, nietzsche 1844 → palpite > alvo → "earlier" (vá para um filósofo anterior)
    expect(r.epoca).toBe('earlier');
    expect(r.regiao).toBe('correct');
    // sartre.escola = ['Existencialismo'], nietzsche.escola = ['Existencialismo', 'Niilismo']
    // interseção parcial → 'partial'
    expect(r.escola).toBe('partial');
    // sartre.influencias = ['nietzsche'], nietzsche.influencias = ['schopenhauer'] → sem interseção
    expect(r.influencias).toBe('wrong');
  });

  it('Schopenhauer vs Nietzsche → palpite anterior; escola wrong', () => {
    const r = comparePhilosopher(schopenhauer, nietzsche);
    // schopenhauer nasceu 1788, nietzsche 1844 → palpite < alvo → 'later' (vá para frente)
    expect(r.epoca).toBe('later');
    // 'Idealismo Alemão' não está em nietzsche.escola → wrong
    expect(r.escola).toBe('wrong');
  });
});
