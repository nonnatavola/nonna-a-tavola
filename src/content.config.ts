import { defineCollection } from 'astro:content';
import { gfLevel } from './lib/gf';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Number that may be missing, empty or null (the CMS can save any of these).
const coord = z.preprocess((v) => (v === '' || v === null || v === undefined ? undefined : Number(v)), z.number().optional());
// "41.8906, 12.4711" (as copied from Google Maps) -> lat/lng.
const withCoords = <T extends { coords?: string | null; lat?: number; lng?: number }>(d: T) => {
  const m = String(d.coords ?? '').match(/(-?\d+(?:\.\d+)?)\s*[,; ]\s*(-?\d+(?:\.\d+)?)/);
  return m ? { ...d, lat: +m[1], lng: +m[2] } : d;
};

const destinos = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/destinos' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    country: z.string().nullish().transform((v) => v ?? ''),
    coords: z.string().nullish(),
    lat: coord,
    lng: coord,
    radius: coord,
    order: z.coerce.number().default(99),
    cover: z.string().nullish().transform((v) => v ?? ''),
    quote: z.string().nullish().transform((v) => v ?? ''),
    hidden: z.boolean().optional().default(false),
    comingSoon: z.boolean().optional().default(false),
  // un sitio sin foto es un borrador: no se publica hasta que tenga foto
  }).transform(withCoords),
});

const lugares = defineCollection({
  // One folder per city: src/content/lugares/<city>/<city>-<name>.md
  loader: glob({ pattern: '**/*.md', base: './src/content/lugares', generateId: ({ entry }) => entry.split('/').pop()!.replace(/\.md$/, '') }),
  schema: z.object({
    name: z.string(),
    destino: z.string().nullish().transform((v) => v ?? ''),
    category: z.string().nullish().transform((v) => v || 'lunch-dinners'),
    order: z.coerce.number().default(99),
    zone: z.string().nullish().transform((v) => v ?? ''),
    image: z.string().nullish().transform((v) => v ?? ''),
    gallery: z.array(z.string().nullish()).nullish().transform((v) => (v ?? []).filter((x): x is string => !!x)),
    address: z.string().nullish().transform((v) => v ?? ''),
    curiosity: z.string().nullish().transform((v) => v ?? ''),
    glutenFree: z.string().nullish().transform((v) => v ?? ''),
    gfLevel: z.string().nullish().transform((v) => v ?? ''),
    instagram: z.string().nullish().transform((v) => v ?? ''),
    price: z.string().nullish().transform((v) => v ?? ''),
    cuisine: z.array(z.string()).nullish().transform((v) => v ?? []),
    seating: z.array(z.string()).nullish().transform((v) => v ?? []),
    ambience: z.array(z.string()).nullish().transform((v) => v ?? []),
    coords: z.string().nullish(),
    lat: coord,
    lng: coord,
    geoStatus: z.string().optional().nullable(),
    hidden: z.boolean().optional().default(false),
    comingSoon: z.boolean().optional().default(false),
  // un sitio sin foto es un borrador: no se publica hasta que tenga foto
  }).transform((d) => withCoords({ ...d, hidden: d.hidden || !d.image, gf: gfLevel(d.gfLevel, d.glutenFree) })),
});

const viajes = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/viajes' }),
  schema: z.object({
    title: z.string(),
    destino: z.string().nullish().transform((v) => v ?? ''),
    date: z.coerce.date(),
    when: z.string().nullish().transform((v) => v ?? ''),
    cover: z.string().nullish().transform((v) => v ?? ''),
    excerpt: z.string().nullish().transform((v) => v ?? ''),
    photos: z
      .array(z.union([z.string(), z.object({ image: z.string().nullish(), caption: z.string().nullish() })]))
      .nullish()
      .transform((v) => (v ?? []).map((p) => (typeof p === 'string' ? { image: p, caption: '' } : { image: p.image ?? '', caption: p.caption ?? '' })).filter((p) => p.image)),
    lugares: z.array(z.string()).nullish().transform((v) => v ?? []),
    draft: z.boolean().nullish().transform((v) => !!v),
  }),
});

const paginas = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/paginas' }),
  schema: z.object({
    title: z.string(),
    image: z.string().nullish().transform((v) => v ?? ''),
    quotes: z.array(z.string()).optional().default([]),
    gallery: z.array(z.string()).optional().default([]),
  }),
});

export const collections = { destinos, lugares, viajes, paginas };
