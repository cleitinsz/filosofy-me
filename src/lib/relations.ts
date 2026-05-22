interface IdeaRef {
  slug: string;
  filosofo: string;
  similares: string[];
  divergentes: string[];
}

interface PhilosopherRef {
  slug: string;
  influencias: string[];
  influenciou: string[];
}

export interface ValidationResult {
  ok: boolean;
  errors: string[];
}

export function validateRelations(
  ideas: IdeaRef[],
  philosophers: PhilosopherRef[],
): ValidationResult {
  const errors: string[] = [];
  const ideaSlugs = new Set(ideas.map(i => i.slug));
  const philSlugs = new Set(philosophers.map(p => p.slug));

  for (const i of ideas) {
    if (!philSlugs.has(i.filosofo)) {
      errors.push(`Ideia "${i.slug}" referencia filósofo inexistente "${i.filosofo}"`);
    }
    for (const s of i.similares) {
      if (!ideaSlugs.has(s)) {
        errors.push(`Ideia "${i.slug}" referencia similar inexistente "${s}"`);
      }
    }
    for (const d of i.divergentes) {
      if (!ideaSlugs.has(d)) {
        errors.push(`Ideia "${i.slug}" referencia divergente inexistente "${d}"`);
      }
    }
  }

  for (const p of philosophers) {
    for (const r of p.influencias) {
      if (!philSlugs.has(r)) {
        errors.push(`Filósofo "${p.slug}" referencia influência inexistente "${r}"`);
      }
    }
    for (const r of p.influenciou) {
      if (!philSlugs.has(r)) {
        errors.push(`Filósofo "${p.slug}" referencia influenciado inexistente "${r}"`);
      }
    }
  }

  return { ok: errors.length === 0, errors };
}
