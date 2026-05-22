import { describe, it, expect } from 'vitest';
import { encodeAnswer, decodeAnswer, pickForDate } from '../../src/lib/daily';

describe('encode/decode', () => {
  it('roundtrip', () => {
    expect(decodeAnswer(encodeAnswer('eterno-retorno'))).toBe('eterno-retorno');
  });

  it('não revela slug em texto claro', () => {
    expect(encodeAnswer('eterno-retorno')).not.toContain('eterno');
  });
});

describe('pickForDate', () => {
  const index = {
    '2026-05-22': 'eterno-retorno',
    '2026-05-23': 'vontade-de-potencia',
  };

  it('retorna slug exato para a data', () => {
    expect(pickForDate(index, '2026-05-22')).toBe('eterno-retorno');
  });

  it('retorna fallback aleatório quando não há entrada', () => {
    const r = pickForDate(index, '2099-01-01');
    expect(['eterno-retorno', 'vontade-de-potencia']).toContain(r);
  });
});
