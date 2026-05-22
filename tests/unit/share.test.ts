import { describe, it, expect } from 'vitest';
import { formatShare } from '../../src/lib/share';

describe('formatShare', () => {
  it('vitória com 2 tentativas no modo Conceito', () => {
    const txt = formatShare({
      mode: 'concept',
      date: '2026-05-22',
      attempts: 2,
      maxAttempts: 6,
      solved: true,
      rows: [
        ['wrong', 'later', 'correct', 'partial', 'wrong'],
        ['correct', 'correct', 'correct', 'correct', 'correct'],
      ],
    });
    expect(txt).toContain('Filosofy · Conceito · 22/05/26 · 2/6');
    expect(txt).toContain('⬜🔼🟩🟨⬜');
    expect(txt).toContain('🟩🟩🟩🟩🟩');
    expect(txt).toContain('filosofy.me');
  });

  it('derrota mostra X/6', () => {
    const txt = formatShare({
      mode: 'philosopher',
      date: '2026-05-22',
      attempts: 6,
      maxAttempts: 6,
      solved: false,
      rows: Array(6).fill(['wrong', 'wrong', 'wrong', 'wrong', 'wrong']),
    });
    expect(txt).toContain('Filósofo');
    expect(txt).toContain('X/6');
  });

  it('mapeia earlier para 🔽 e later para 🔼', () => {
    const txt = formatShare({
      mode: 'concept',
      date: '2026-05-22',
      attempts: 1,
      maxAttempts: 6,
      solved: false,
      rows: [['earlier', 'later', 'correct', 'wrong', 'partial']],
    });
    expect(txt).toContain('🔽🔼🟩⬜🟨');
  });

  it('não revela o nome da resposta no texto compartilhado', () => {
    const txt = formatShare({
      mode: 'concept',
      date: '2026-05-22',
      attempts: 3,
      maxAttempts: 6,
      solved: true,
      rows: [
        ['wrong', 'wrong', 'wrong', 'wrong', 'wrong'],
        ['partial', 'correct', 'wrong', 'partial', 'wrong'],
        ['correct', 'correct', 'correct', 'correct', 'correct'],
      ],
    });
    expect(txt.toLowerCase()).not.toContain('eterno');
    expect(txt.toLowerCase()).not.toContain('nietzsche');
  });
});
