import { describe, it, expect } from 'vitest';
import { compareConcept, type ConceptInfo } from '../../src/lib/compare-concept';

const eternoRetorno: ConceptInfo = {
  slug: 'eterno-retorno', nome: 'Eterno Retorno', filosofo: 'nietzsche',
  filosofoTradicao: 'Filosofia Continental', epoca: 1882,
  ramo: 'Metafísica', escola: 'Niilismo',
};

const vontadePotencia: ConceptInfo = {
  slug: 'vontade-de-potencia', nome: 'Vontade de Potência', filosofo: 'nietzsche',
  filosofoTradicao: 'Filosofia Continental', epoca: 1886,
  ramo: 'Metafísica', escola: 'Niilismo',
};

const maFe: ConceptInfo = {
  slug: 'ma-fe', nome: 'Má-fé', filosofo: 'sartre',
  filosofoTradicao: 'Filosofia Continental', epoca: 1943,
  ramo: 'Ontologia', escola: 'Existencialismo',
};

describe('compareConcept', () => {
  it('match exato → tudo correct', () => {
    const r = compareConcept(eternoRetorno, eternoRetorno);
    expect(r.epoca).toBe('correct');
    expect(r.ramo).toBe('correct');
    expect(r.escola).toBe('correct');
    expect(r.filosofo).toBe('correct');
    expect(r.exact).toBe(true);
  });

  it('mesmo filósofo e escola, época diferente (palpite posterior)', () => {
    const r = compareConcept(vontadePotencia, eternoRetorno);
    expect(r.epoca).toBe('later');
    expect(r.ramo).toBe('correct');
    expect(r.escola).toBe('correct');
    expect(r.filosofo).toBe('correct');
    expect(r.exact).toBe(false);
  });

  it('palpite anterior à resposta', () => {
    const r = compareConcept(eternoRetorno, vontadePotencia);
    expect(r.epoca).toBe('earlier');
  });

  it('outra tradição? mesma tradição → filosofo "partial"', () => {
    const r = compareConcept(maFe, eternoRetorno);
    expect(r.filosofo).toBe('partial');
    expect(r.ramo).toBe('wrong');
    expect(r.escola).toBe('wrong');
  });
});
