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
  }),
});

const ideas = defineCollection({
  type: 'content',
  schema: z.object({
    slug: z.string().optional(),
    nome: z.string(),
    filosofo: z.string(),
    epoca: z.number().int(),
    ramo: z.string(),
    escola: z.string(),
    similares: z.array(z.string()).default([]),
    divergentes: z.array(z.string()).default([]),
    data_publicacao: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  }),
});

export const collections = { philosophers, ideas };
