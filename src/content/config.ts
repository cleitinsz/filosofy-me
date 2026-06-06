import { defineCollection, z } from 'astro:content';

const philosophers = defineCollection({
  type: 'content',
  schema: z.object({
    slug: z.string().optional(),
    nome: z.string(),
    epoca: z.string(),
    seculo: z.string(),
    regiao: z.string(),
    tradicao: z.string(),
    escola: z.array(z.string()),
    ramos: z.array(z.string()),
    influencias: z.array(z.string()).default([]),
    influenciou: z.array(z.string()).default([]),
    obras_principais: z.array(z.string()).default([]),
    // Nome de arquivo em public/portraits/ (opcional — sem ele, usa fallback tipográfico)
    imagem: z.string().optional(),
  }),
});

const ideas = defineCollection({
  type: 'content',
  schema: z.object({
    slug: z.string().optional(),
    nome: z.string(),
    filosofo: z.string(),
    // Aceita número (1882) ou string com prefixo de incerteza (~1976 / ~380 a.C.)
    epoca: z.union([z.number().int(), z.string()]).transform((v) => {
      if (typeof v === 'number') return v;
      const m = v.replace('~', '').match(/-?\d+/);
      const n = m ? parseInt(m[0], 10) : NaN;
      // Se contém "a.C." trata como negativo
      return /a\.?\s*c\.?/i.test(v) ? -Math.abs(n) : n;
    }),
    ramo: z.string(),
    escola: z.string(),
    similares: z.array(z.string()).default([]),
    divergentes: z.array(z.string()).default([]),
    data_publicacao: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    // Frase-síntese destacada como pullquote na página da ideia
    frase_memoravel: z.string().optional(),
    // Obra-fonte onde a ideia é formulada (ex: "Crítica do Juízo (1790)")
    fonte: z.string().optional(),
  }),
});

export const collections = { philosophers, ideas };
