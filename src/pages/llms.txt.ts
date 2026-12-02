// /llms.txt: resumen de la web para buscadores con IA (ChatGPT, Perplexity, Gemini…).
import { getCollection } from 'astro:content';
import { CATEGORIES, placeCity, settings } from '../lib/i18n';
import { plain } from '../lib/seo';

export async function GET() {
  const SITE = 'https://nonnatavola.com';
  const destinos = (await getCollection('destinos', (d) => !d.data.hidden)).sort((a, b) => a.data.order - b.data.order);
  const lugares = await getCollection('lugares', (l) => !l.data.hidden);
  const lines: string[] = [
    `# ${settings.siteTitle}`,
    '',
    `> Guía personal de restaurantes, cafeterías, hoteles y planes en ${destinos.length} destinos, escrita por Tinny. Todos los sitios están probados en persona; muchas fichas incluyen información sobre opciones sin gluten (la autora es celíaca). Disponible en castellano (${SITE}/), inglés (${SITE}/en/) e italiano (${SITE}/it/).`,
    '',
    '## Páginas principales',
    `- [Tavolas (todos los destinos)](${SITE}/)`,
    `- [Mapa con todos los sitios](${SITE}/mapa/)`,
    ...((settings as { datesLive?: boolean }).datesLive ? [`- [Dates: ideas para una cita según el momento, el ambiente y los gustos](${SITE}/dates/)`] : []),
    `- [Tinny's trips (diarios de viaje)](${SITE}/trips/)`,
    `- [Acerca de](${SITE}/acerca-de/)`,
    `- [Contacto](${SITE}/contacto/)`,
    '',
  ];
  for (const d of destinos) {
    const places = lugares.filter((l) => placeCity(l) === d.data.slug);
    if (!places.length) continue;
    lines.push(`## ${d.data.title}${d.data.country ? ` (${d.data.country})` : ''}`, `Guía: ${SITE}/tavolas/${d.data.slug}/ · English: ${SITE}/en/tavolas/${d.data.slug}/`, '');
    for (const c of CATEGORIES) {
      const items = places.filter((l) => l.data.category === c.id);
      if (!items.length) continue;
      lines.push(`### ${c.label}`);
      for (const l of items) {
        const desc = plain(l.body ?? '', 160);
        const gf = l.data.gf === '100' ? ' [100% sin gluten]' : l.data.gf === 'celiaco' ? ' [seguro para celíacos]' : l.data.gf ? ' [opciones sin gluten]' : '';
        lines.push(`- [${l.data.name}](${SITE}/tavolas/${d.data.slug}/#${l.id})${l.data.zone ? `, ${l.data.zone}` : ''}${gf}: ${desc}`);
      }
      lines.push('');
    }
  }
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
