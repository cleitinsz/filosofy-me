import { describe, it, expect } from 'vitest';
import { validateRelations } from '../../src/lib/relations';

describe('validateRelations', () => {
  it('passa quando todas as refs existem', () => {
    const ideas = [
      { slug: 'a', filosofo: 'x', similares: ['b'], divergentes: [] },
      { slug: 'b', filosofo: 'x', similares: [], divergentes: [] },
    ];
    const result = validateRelations(ideas, [{ slug: 'x', influencias: [], influenciou: [] }]);
    expect(result.ok).toBe(true);
  });

  it('falha quando filósofo referenciado não existe', () => {
    const ideas = [{ slug: 'a', filosofo: 'ghost', similares: [], divergentes: [] }];
    const result = validateRelations(ideas, []);
    expect(result.ok).toBe(false);
    expect(result.errors.join('\n')).toContain('ghost');
  });

  it('falha quando similar referenciado não existe', () => {
    const ideas = [{ slug: 'a', filosofo: 'x', similares: ['ghost'], divergentes: [] }];
    const result = validateRelations(ideas, [{ slug: 'x', influencias: [], influenciou: [] }]);
    expect(result.ok).toBe(false);
    expect(result.errors.join('\n')).toContain('ghost');
  });

  it('falha quando influência de filósofo não existe', () => {
    const result = validateRelations([], [{ slug: 'x', influencias: ['ghost'], influenciou: [] }]);
    expect(result.ok).toBe(false);
    expect(result.errors.join('\n')).toContain('ghost');
  });
});
