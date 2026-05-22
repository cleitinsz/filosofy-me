// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { loadGame, saveGame, type GameState } from '../../src/lib/storage';

beforeEach(() => localStorage.clear());

describe('storage', () => {
  it('retorna null quando não há estado', () => {
    expect(loadGame('concept', '2026-05-22')).toBeNull();
  });

  it('persiste e recupera o estado', () => {
    const state: GameState = { guesses: ['eterno-retorno'], status: 'won', solvedAt: 1 };
    saveGame('concept', '2026-05-22', state);
    expect(loadGame('concept', '2026-05-22')).toEqual(state);
  });

  it('chave por modo + data não colide', () => {
    saveGame('concept', '2026-05-22', { guesses: ['a'], status: 'playing' });
    saveGame('philosopher', '2026-05-22', { guesses: ['b'], status: 'playing' });
    expect(loadGame('concept', '2026-05-22')?.guesses).toEqual(['a']);
    expect(loadGame('philosopher', '2026-05-22')?.guesses).toEqual(['b']);
  });
});
