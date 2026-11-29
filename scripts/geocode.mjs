// Rellena lat/lng de destinos y lugares que aún no tienen coordenadas,
// usando el geocodificador gratuito de OpenStreetMap (Nominatim).
// Lo ejecuta GitHub Actions automáticamente (ver .github/workflows/geocode.yml).
import fs from 'node:fs';
import path from 'node:path';

const UA = 'nonnatavola.com geocoder (nonnatavola11@gmail.com)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let last = 0;

async function search(params) {
  const wait = 1100 - (Date.now() - last);
  if (wait > 0) await sleep(wait); // Nominatim: máximo 1 petición por segundo
  last = Date.now();
  const url = 'https://nominatim.openstreetmap.org/search?' + new URLSearchParams({ format: 'jsonv2', limit: '1', ...params });
  const res = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'es' } });
  if (!res.ok) throw new Error(`Nominatim ${res.status}`);
  const j = await res.json();
  return j[0] ? { lat: +(+j[0].lat).toFixed(6), lng: +(+j[0].lon).toFixed(6) } : null;
}

// Segundo intento: Photon (también OpenStreetMap), mejor con nombres de locales.
async function photon(q, c) {
  const wait = 1100 - (Date.now() - last);
  if (wait > 0) await sleep(wait);
  last = Date.now();
  const r = c.radius;
  const url = 'https://photon.komoot.io/api/?' + new URLSearchParams({ q, limit: '1', lat: c.lat, lon: c.lng, bbox: [c.lng - r, c.lat - r, c.lng + r, c.lat + r].join(',') });
  const res = await fetch(url, { headers: { 'User-Agent': UA } });
  if (!res.ok) throw new Error(`Photon ${res.status}`);
  const f = (await res.json()).features?.[0];
  return f ? { lat: +f.geometry.coordinates[1].toFixed(6), lng: +f.geometry.coordinates[0].toFixed(6) } : null;
}

function read(file) {
  const t = fs.readFileSync(file, 'utf8');
  const m = t.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  return { t, fm: m[1], body: m[2] };
}
const get = (fm, k) => {
  const m = fm.match(new RegExp(`^${k}:[ \\t]*(.*)$`, 'm'));
  if (!m) return '';
  return m[1].trim().replace(/^["']|["']$/g, '');
};
const num = (v) => (v === '' || v === 'null' || isNaN(+v) ? null : +v);
// coords: "41.8906, 12.4711" (el mismo formato que copia Google Maps)
const coordsOf = (fm) => {
  const m = get(fm, 'coords').match(/(-?\d+(?:\.\d+)?)\s*[,; ]\s*(-?\d+(?:\.\d+)?)/);
  return m ? { lat: +m[1], lng: +m[2] } : null;
};
const setCoords = (fm, r) => set(fm, 'coords', `"${r.lat}, ${r.lng}"`);
function set(fm, k, v) {
  const line = `${k}: ${v}`;
  return new RegExp(`^${k}:.*$`, 'm').test(fm) ? fm.replace(new RegExp(`^${k}:.*$`, 'm'), line) : fm + '\n' + line;
}
const write = (file, fm, body) => fs.writeFileSync(file, `---\n${fm}\n---\n${body}`);

const dir = (d) => fs.readdirSync(d, { recursive: true }).filter((f) => f.endsWith('.md')).map((f) => path.join(d, f));
let changed = 0;

// 1) Destinos
const cities = {};
for (const file of dir('src/content/destinos')) {
  let { fm, body } = read(file);
  const slug = get(fm, 'slug');
  let { lat, lng } = coordsOf(fm) ?? { lat: null, lng: null };
  if (lat === null) {
    const r = await search({ q: [get(fm, 'title'), get(fm, 'country')].filter(Boolean).join(', ') });
    if (r) { ({ lat, lng } = r); fm = setCoords(fm, r); write(file, fm, body); changed++; console.log('destino', slug, r); }
  }
  cities[slug] = { lat, lng, radius: num(get(fm, 'radius')) ?? 0.3, title: get(fm, 'title') };
}

// 2) Lugares
const strip = (n) => n.replace(/^(visitar|desayunar en|merendar en|copa de vino pre cena|hotel)\s+/i, '').replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+[–-]\s+.*$/, '').trim();
for (const file of dir('src/content/lugares')) {
  let { fm, body } = read(file);
  if (coordsOf(fm)) continue;
  if (get(fm, 'geoStatus') === 'notfound') continue;
  // la ciudad es la carpeta del archivo: src/content/lugares/<ciudad>/...
  const c = cities[path.basename(path.dirname(file))] ?? cities[(get(fm, 'destino').split('/').pop() || '').replace(/\.md$/, '')];
  if (!c || c.lat === null) continue;
  const name = get(fm, 'name'), addr = get(fm, 'address');
  const vb = { viewbox: [c.lng - c.radius, c.lat + c.radius, c.lng + c.radius, c.lat - c.radius].join(','), bounded: '1' };
  const tries = [];
  if (addr) tries.push({ q: addr });
  tries.push({ q: name, ...vb });
  if (strip(name) !== name) tries.push({ q: strip(name), ...vb });
  tries.push({ q: `${strip(name)}, ${c.title}` });
  let r = null;
  for (const t of tries) {
    try { r = await search(t); } catch (e) { console.error(e.message); }
    // descarta resultados lejos de su destino
    if (r && (Math.abs(r.lat - c.lat) > c.radius * 1.5 || Math.abs(r.lng - c.lng) > c.radius * 1.5)) r = null;
    if (r) break;
  }
  for (const q of [...new Set([name, strip(name)])]) {
    if (r) break;
    try { r = await photon(q, c); } catch (e) { console.error(e.message); }
    if (r && (Math.abs(r.lat - c.lat) > c.radius * 1.5 || Math.abs(r.lng - c.lng) > c.radius * 1.5)) r = null;
  }
  if (r) { fm = setCoords(fm, r); fm = fm.replace(/^geoStatus:.*\n?/m, ''); console.log('ok', name, r); }
  else { fm = set(fm, 'geoStatus', 'notfound'); console.log('NO', name); }
  write(file, fm.trimEnd(), body); changed++;
}
console.log('cambios:', changed);
