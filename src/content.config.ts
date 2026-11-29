import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const destinos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/destinos' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    country: z.string().optional().default(''),
    order: z.coerce.number().default(99),
    cover: z.string().optional().default(''),
    quote: z.string().optional().default(''),
    hidden: z.boolean().optional().default(false),
  }),
});

const lugares = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/lugares' }),
  schema: z.object({
    name: z.string(),
    destino: z.string(),
    category: z.string(),
    order: z.coerce.number().default(99),
    zone: z.string().optional().default(''),
    image: z.string().optional().default(''),
    address: z.string().optional().default(''),
    curiosity: z.string().optional().default(''),
    glutenFree: z.string().optional().default(''),
    hidden: z.boolean().optional().default(false),
  }),
});

const viajes = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/viajes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    cover: z.string().optional().default(''),
    excerpt: z.string().optional().default(''),
    draft: z.boolean().optional().default(false),
  }),
});

const paginas = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/paginas' }),
  schema: z.object({
    title: z.string(),
    image: z.string().optional().default(''),
    quotes: z.array(z.string()).optional().default([]),
    gallery: z.array(z.string()).optional().default([]),
  }),
});

export const collections = { destinos, lugares, viajes, paginas };
