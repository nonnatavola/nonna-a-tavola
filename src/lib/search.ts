// Índice del buscador (uno por idioma): ciudades y sitios con sus palabras clave.
import { getCollection } from 'astro:content';
import { CATEGORIES, CUISINES, SEATING, GF_LEVELS, href, labelOf, placeCity, tr, type Lang } from './i18n';
import { sized } from './img';

export async function searchIndex(lang: Lang) {
  const destinos = (await getCollection('destinos', (d) => !d.data.hidden && !d.data.comingSoon)).sort((a, b) => a.data.order - b.data.order);
  const lugares = await getCollection('lugares', (l) => !l.data.hidden);
  const catLabel = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.label]));
  const cityTitle = (d: (typeof destinos)[number]) => tr(lang, `destinos/${d.data.slug}`, 'title') ?? d.data.title;
  const country = (d: (typeof destinos)[number]) => (d.data.country && (tr(lang, `destinos/${d.data.slug}`, 'country') ?? d.data.country)) || '';
  const cities = destinos.map((d) => ({ t: 'c', n: cityTitle(d), s: country(d), u: href(lang, `/tavolas/${d.data.slug}/`), i: sized(d.data.cover) }));
  const places = lugares.flatMap((l) => {
    const d = destinos.find((x) => x.data.slug === placeCity(l));
    if (!d) return [];
    const k = [
      ...l.data.cuisine.map((c) => labelOf(CUISINES, c, lang)),
      ...l.data.seating.map((c) => labelOf(SEATING, c, lang)),
      l.data.gf ? labelOf(GF_LEVELS, l.data.gf, lang) : '',
      l.data.gf ? 'gluten sin gluten gluten-free senza glutine celiaco celíaco gf' : '',
      l.data.zone, country(d), l.data.price,
    ].filter(Boolean).join(' ');
    return [{ t: 'p', n: l.data.name, s: `${cityTitle(d)} · ${catLabel[l.data.category] ?? l.data.category}`, k, u: href(lang, `/tavolas/${d.data.slug}/`) + '#' + l.id, i: sized(l.data.image) }];
  });
  return new Response(JSON.stringify([...cities, ...places]), { headers: { 'Content-Type': 'application/json' } });
}
