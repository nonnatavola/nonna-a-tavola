// Completa la ficha de cada sitio:
//  1) Tipo de cocina y tipo de mesa a partir de palabras de la descripción
//     (solo si ese campo aún no existe: si lo editas en el editor, se respeta).
//  2) Con OpenStreetMap (si no se pasa --offline): coordenadas exactas, Instagram,
//     cocina y terraza. Solo acepta un resultado si el nombre coincide de verdad.
//     Los sitios que no encuentra quedan marcados con geoStatus: revisar.
// Uso: node scripts/enrich.mjs [--offline] [--only=<ciudad>]
// Lo lanza a mano la acción «Revisar sitios (OpenStreetMap)».
import fs from 'node:fs';
import path from 'node:path';

const OFFLINE = process.argv.includes('--offline');
const ALL = process.argv.includes('--all'); // también los ya encontrados
const ONLY = (process.argv.find((a) => a.startsWith('--only=')) || '').slice(7);
const UA = 'nonnatavola.com enrich (nonnatavola11@gmail.com)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let last = 0;
async function get_(url) {
  const wait = 1100 - (Date.now() - last); // máximo 1 petición por segundo
  if (wait > 0) await sleep(wait);
  last = Date.now();
  for (let i = 0; i < 3; i++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'es' } });
      if (res.ok) return await res.json();
      if (res.status < 500 && res.status !== 429) return null;
    } catch {}
    await sleep(3000 * (i + 1));
  }
  return null;
}

// ---------- frontmatter ----------
function read(file) {
  const t = fs.readFileSync(file, 'utf8');
  const m = t.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  return { fm: m[1], body: m[2] };
}
const has = (fm, k) => new RegExp(`^${k}:`, 'm').test(fm);
const get = (fm, k) => {
  const m = fm.match(new RegExp(`^${k}:[ \\t]*(.*)$`, 'm'));
  return m ? m[1].trim().replace(/^["']|["']$/g, '') : '';
};
function set(fm, k, v) {
  // borra el valor anterior (también si era una lista en varias líneas)
  fm = fm.replace(new RegExp(`^${k}:.*(?:\\n[ \\t]+-.*)*`, 'm'), '').replace(/\n{2,}/g, '\n').trimEnd();
  return fm + '\n' + `${k}: ${v}`;
}
const list = (arr) => '[' + arr.map((x) => JSON.stringify(x)).join(', ') + ']';
const coordsOf = (fm) => {
  const m = get(fm, 'coords').match(/(-?\d+(?:\.\d+)?)\s*[,; ]\s*(-?\d+(?:\.\d+)?)/);
  return m ? { lat: +m[1], lng: +m[2] } : null;
};
const write = (file, fm, body) => fs.writeFileSync(file, `---\n${fm.trim()}\n---\n${body}`);
const dir = (d) => fs.readdirSync(d, { recursive: true }).filter((f) => f.endsWith('.md')).map((f) => path.join(d, f));

// ---------- 1) palabras clave ----------
const ITALY = ['roma', 'milano', 'lago-di-como'], PT = ['lisboa', 'oporto'];
const CUISINE_RULES = {
  pizza: /pizz/,
  italiana: /\b(pasta|trattoria|osteria|carbonara|cacio e pepe|risott|amatrician|gricia|lasagn|ossobuco|cotoletta|cucina italiana|cocina italiana|italian[oa]?)\b/,
  tapas: /\btapa/,
  espanola: /\b(cocina espa[nñ]ola|cocido|tortilla de patatas|torreznos|callos)\b/,
  catalana: /\b(catal[aá]n|catalana|cal[cç]ot|pa amb tom[aà]quet|escudella|fricand[oó])/,
  gallega: /\b(galleg|polbo|pulpo a feira|pulpo á feira|empanada gallega|lac[oó]n)/,
  menorquina: /\b(menorqu[ií]n|caldereta)/,
  portuguesa: /\b(portugu[eé]s|bacalhau|francesinha|past[eé]is? de nata|petisco|tasca)/,
  francesa: /\b(cocina francesa|carta francesa|bistr[oó]t? franc[eé]s|brasserie|inspiraci[oó]n francesa|cl[aá]sicos franceses|parisin[oa])\b/,
  mediterranea: /(cocina|carta|platos|sabores|inspiraci[oó]n) mediterr[aá]ne/,
  griega: /\bgrieg/,
  turca: /\b(turc[oa]|kebab|meze|baklava|lokanta|pide)\b/,
  britanica: /\b(brit[aá]nic|british|sunday roast|fish and chips|pub)\b/,
  japonesa: /\b(japon|sushi|ramen|izakaya|omakase|udon|tempura)/,
  china: /\b(chin[oa]|dim sum|dumpling)/,
  asiatica: /\b(asi[aá]tic|thai|tailand|vietnam|corean|korean|curry|india\b|indio\b|hind[uú])/,
  indonesia: /\b(indones|nasi|warung|babi guling|satay|sate)\b/,
  mexicana: /\b(mexic|tacos?|taquer)/,
  latina: /\b(peruan|nikkei|(cocina|inspiraci[oó]n|parrilla|carne|cantina) (argentin|uruguay|venezol|colombian|mexican|latin)|arepa|brasile[ñn]a)/,
  marisco: /\b(marisc|ostras?|seafood|marisquer|pescado fresco|pescados|frutti di mare|crudo di pesce)/,
  brasa: /((?<!a la )\bbrasa|(?<!a la )\bparrilla|\bgrill\b|\basador|\bcarb[oó]n\b|horno de le[nñ]a)/,
  vegetariana: /\b(vegetarian|vegan|plant.based)/,
  autor: /\b(cocina de autor|michelin|men[uú] degustaci[oó]n|tasting menu|alta cocina|gastron[oó]mic[oa])\b/,
  fusion: /\bfusi[oó]n\b/,
  brunch: /\bbrunch/,
  cafe: /\b(caf[eé] de especialidad|specialty coffee|cappuccino|cornetto|flat white|cafeter[ií]a)/,
  pasteleria: /\b(pasteler|pastry|panader|bakery|boller[ií]a|obrador|maritozz|cannol|pastel de nata|pastis de nata|pastelito)/,
  helado: /\b(helad|gelat)/,
  vinos: /\b(enoteca|wine bar|bar de vinos|vinoteca|vinos naturales|vino natural|bodega)\b/,
  cocteles: /\b(c[oó]cteles?|cocktails?|cocteler[ií]a|mixolog)/,
};
const SEATING_RULES = {
  terraza: /\b(terraz|terrace|rooftop|azotea|dehors)/,
  barra: /\b(barra|bancone|counter)\b/,
  'aire-libre': /\b(jard[ií]n|patio|al aire libre|aire libre|open air|giardino|garden|bajo los [aá]rboles|pérgola|pergola)/,
  vistas: /\b(vistas|views|panor[aá]mic|mirador)/,
  mar: /\b((frente|junto|vistas|pie|orilla) (al|del) mar|playa|beach|seafront|primera l[ií]nea)/,
  'sala-privada': /\b(sala privada|reservado|private room|sal[oó]n privado|comedor privado)/,
  grupos: /\b(grupos|groups?)\b/,
  'mesa-compartida': /\b(mesas? compartidas?|communal table|mesas? largas?|mesa comunal)/,
  'cocina-vista': /\b(cocina (abierta|a la vista|vista)|open kitchen|ves c[oó]mo cocinan)/,
};
function keywords(fm, body, city) {
  const cat = get(fm, 'category');
  if (cat === 'stays' || cat === 'places') return { cuisine: [], seating: [] };
  const txt = (get(fm, 'name') + ' ' + get(fm, 'zone') + ' ' + body + ' ' + get(fm, 'curiosity')).toLowerCase();
  const cuisine = Object.entries(CUISINE_RULES).filter(([, re]) => re.test(txt)).map(([k]) => k);
  if (cat === 'gelato' && !cuisine.includes('helado')) cuisine.push('helado');
  if (cat === 'mornings' && !cuisine.some((c) => ['cafe', 'brunch', 'pasteleria'].includes(c))) cuisine.push('cafe');
  if (cat === 'lunch-dinners') {
    if (ITALY.includes(city) && !cuisine.some((c) => ['japonesa', 'china', 'asiatica', 'mexicana', 'latina', 'francesa'].includes(c)) && !cuisine.includes('italiana')) cuisine.push('italiana');
    if (PT.includes(city) && !cuisine.length) cuisine.push('portuguesa');
    if (city === 'estambul' && !cuisine.length) cuisine.push('turca');
    if (city === 'bali' && !cuisine.length) cuisine.push('indonesia');
  }
  if (cat === 'vermut' && !cuisine.includes('vinos')) cuisine.push('vinos');
  const seating = Object.entries(SEATING_RULES).filter(([, re]) => re.test(txt)).map(([k]) => k);
  return { cuisine, seating };
}

// ---------- 2) OpenStreetMap ----------
const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const STOP = new Set('ristorante restaurante restaurant trattoria osteria pizzeria bar caffe cafe hotel the la el il lo le los las da di del de dei della y e and a en in at gelateria pasticceria pasteleria visitar desayunar merendar copa vino pre cena'.split(' '));
const tokens = (s) => norm(s).split(' ').filter((w) => w && !STOP.has(w));
const strip = (n) => n.replace(/^(visitar|desayunar en|merendar en|copa de vino pre cena|hotel)\s+/i, '').replace(/\s*\(.*?\)\s*/g, ' ').replace(/\s+[–-]\s+.*$/, '').trim();
function sameName(a, b) {
  const A = tokens(a), B = tokens(b);
  if (!A.length || !B.length) return norm(a) === norm(b);
  if (A.join(' ') === B.join(' ')) return true;
  // todas las palabras del nombre corto están en el largo, y el largo tiene como mucho 1-2 palabras más
  const [S, L] = A.length <= B.length ? [A, B] : [B, A];
  if (!S.every((w) => L.includes(w)) || !S.some((w) => w.length >= 4)) return false;
  return L.length - S.length <= (S.length === 1 ? 1 : 2);
}
const BAD = new Set(['highway', 'boundary', 'place', 'landuse', 'railway', 'waterway', 'route']);
// el tipo de sitio en OpenStreetMap tiene que encajar con la categoría de la web
const FOOD_AMENITY = ['restaurant', 'cafe', 'bar', 'pub', 'ice_cream', 'fast_food', 'biergarten', 'food_court', 'nightclub'];
const FOOD_SHOP = ['bakery', 'pastry', 'confectionery', 'ice_cream', 'coffee', 'wine', 'deli', 'alcohol', 'beverages', 'chocolate'];
const STAY = ['hotel', 'guest_house', 'apartment', 'hostel', 'motel', 'chalet', 'resort'];
function okType(cat, k, v) {
  if (BAD.has(k)) return false;
  if (cat === 'places') return true;
  if (cat === 'stays') return (k === 'tourism' && STAY.includes(v)) || (k === 'leisure' && v === 'resort') || (k === 'building' && v === 'hotel');
  return (k === 'amenity' && FOOD_AMENITY.includes(v)) || (k === 'shop' && FOOD_SHOP.includes(v)) || (k === 'tourism' && v === 'hotel');
}
const OSM_CUISINE = {
  italian: 'italiana', pizza: 'pizza', tapas: 'tapas', spanish: 'espanola', catalan: 'catalana', galician: 'gallega',
  portuguese: 'portuguesa', french: 'francesa', mediterranean: 'mediterranea', greek: 'griega', turkish: 'turca', kebab: 'turca',
  british: 'britanica', japanese: 'japonesa', sushi: 'japonesa', ramen: 'japonesa', chinese: 'china', asian: 'asiatica', thai: 'asiatica',
  vietnamese: 'asiatica', korean: 'asiatica', indian: 'asiatica', indonesian: 'indonesia', balinese: 'indonesia', mexican: 'mexicana',
  peruvian: 'latina', argentinian: 'latina', latin_american: 'latina', brazilian: 'latina', seafood: 'marisco', fish: 'marisco',
  grill: 'brasa', barbecue: 'brasa', steak_house: 'brasa', vegetarian: 'vegetariana', vegan: 'vegetariana', fusion: 'fusion',
  brunch: 'brunch', coffee_shop: 'cafe', cake: 'pasteleria', pastry: 'pasteleria', ice_cream: 'helado', gelato: 'helado',
};
const igOf = (x = {}) => {
  const v = x['contact:instagram'] || x.instagram || '';
  const m = v.match(/instagram\.com\/([A-Za-z0-9_.]+)/) || v.match(/^@?([A-Za-z0-9_.]+)$/);
  return m ? '@' + m[1] : '';
};

async function nominatim(q, c) {
  const vb = [c.lng - c.radius, c.lat + c.radius, c.lng + c.radius, c.lat - c.radius].join(',');
  const url = 'https://nominatim.openstreetmap.org/search?' + new URLSearchParams({ q, format: 'jsonv2', limit: '8', viewbox: vb, bounded: '1', extratags: '1', namedetails: '1' });
  return (await get_(url)) || [];
}
async function photon(q, c) {
  const r = c.radius;
  const url = 'https://photon.komoot.io/api/?' + new URLSearchParams({ q, limit: '8', lat: c.lat, lon: c.lng, bbox: [c.lng - r, c.lat - r, c.lng + r, c.lat + r].join(',') });
  return (await get_(url))?.features || [];
}
async function lookup(type, id) {
  const url = 'https://nominatim.openstreetmap.org/lookup?' + new URLSearchParams({ osm_ids: type[0].toUpperCase() + id, format: 'jsonv2', extratags: '1', namedetails: '1' });
  return (await get_(url))?.[0] || null;
}
const names = (r) => [r.name, ...Object.values(r.namedetails || {})].filter(Boolean);
async function findOSM(name, c, cat) {
  const qs = [...new Set([name, strip(name)])];
  for (const q of qs) {
    const hit = (await nominatim(q, c)).find((r) => okType(cat, r.category, r.type) && names(r).some((n) => sameName(n, q)));
    if (hit) return hit;
  }
  for (const q of qs) {
    const f = (await photon(q, c)).find((f) => okType(cat, f.properties.osm_key, f.properties.osm_value) && f.properties.name && sameName(f.properties.name, q));
    if (f) {
      const r = await lookup(f.properties.osm_type, f.properties.osm_id);
      if (r) return r;
      return { lat: f.geometry.coordinates[1], lon: f.geometry.coordinates[0], extratags: {} };
    }
  }
  return null;
}

// ---------- main ----------
const cities = {};
for (const file of dir('src/content/destinos')) {
  const { fm } = read(file);
  const co = coordsOf(fm);
  if (co) cities[get(fm, 'slug')] = { ...co, radius: +get(fm, 'radius') || 0.3, title: get(fm, 'title') };
}
const files = dir('src/content/lugares').filter((f) => !ONLY || path.basename(path.dirname(f)) === ONLY);
// coordenadas repetidas entre sitios distintos = el geocodificador puso el centro de algo
const seen = {};
for (const f of files) { const co = coordsOf(read(f).fm); if (co) (seen[`${co.lat},${co.lng}`] ??= []).push(f); }

const report = { ok: [], revisar: [], ig: 0, kw: 0 };
for (const file of files) {
  let { fm, body } = read(file);
  const city = path.basename(path.dirname(file));
  const name = get(fm, 'name');
  const before = fm;

  // 1) palabras clave (solo si el campo no existe todavía)
  const kw = keywords(fm, body, city);
  if (!has(fm, 'cuisine') && kw.cuisine.length) fm = set(fm, 'cuisine', list(kw.cuisine));
  if (!has(fm, 'seating') && kw.seating.length) fm = set(fm, 'seating', list(kw.seating));

  // 2) OpenStreetMap
  const c = cities[city];
  if (!OFFLINE && c && get(fm, 'geoStatus') !== 'manual' && (ALL || get(fm, 'geoStatus') !== 'osm')) {
    const r0 = await findOSM(name, c, get(fm, 'category'));
    // si ya tenía un punto (no repetido) y OSM dice otro a más de 2 km, mejor que lo mires tú
    const prev = coordsOf(fm), isDup = prev && seen[`${prev.lat},${prev.lng}`]?.length > 1;
    const far = !!(r0 && prev && !isDup && Math.hypot((prev.lat - r0.lat) * 111, (prev.lng - r0.lon) * 111 * Math.cos(prev.lat * Math.PI / 180)) > 2);
    const r = far ? null : r0;
    const x = r?.extratags || {};
    if (r) {
      fm = set(fm, 'coords', `"${(+r.lat).toFixed(6)}, ${(+r.lon).toFixed(6)}"`);
      fm = set(fm, 'geoStatus', 'osm');
      if (!get(fm, 'instagram') && igOf(x)) { fm = set(fm, 'instagram', JSON.stringify(igOf(x))); report.ig++; }
      const cat = get(fm, 'category');
      if (!['stays', 'places'].includes(cat)) {
        const cur = (get(fm, 'cuisine').match(/"([^"]+)"/g) || []).map((s) => s.slice(1, -1));
        const add = (x.cuisine || '').split(/[;,]/).map((s) => OSM_CUISINE[s.trim()]).filter(Boolean);
        const merged = [...new Set([...cur, ...add])];
        if (merged.length > cur.length) fm = set(fm, 'cuisine', list(merged));
        const seat = (get(fm, 'seating').match(/"([^"]+)"/g) || []).map((s) => s.slice(1, -1));
        if (x.outdoor_seating === 'yes' && !seat.includes('terraza')) fm = set(fm, 'seating', list([...seat, 'terraza']));
      }
      report.ok.push(name);
      console.log('ok ', city, '·', name, '→', r.display_name?.split(',').slice(0, 2).join(','));
    } else {
      const co = coordsOf(fm);
      const dup = co && seen[`${co.lat},${co.lng}`]?.length > 1;
      fm = set(fm, 'geoStatus', 'revisar');
      report.revisar.push({ city, name, file, dup: !!dup, missing: !co, far });
      console.log('?? ', city, '·', name, far ? '(OSM lo pone a más de 2 km)' : '');
    }
  }
  if (fm !== before) { write(file, fm, body); report.kw++; }
}

const lines = [
  `## Revisar sitios`,
  `Encontrados en OpenStreetMap: ${report.ok.length} · Instagram añadidos: ${report.ig} · Fichas cambiadas: ${report.kw}`,
  '',
  `### Para revisar a mano (${report.revisar.length})`,
  ...report.revisar.map((r) => `- **${r.name}** (${r.city})${r.missing ? ' — sin punto en el mapa' : r.far ? ' — OpenStreetMap lo pone en otro sitio' : r.dup ? ' — punto repetido con otro sitio' : ''} · [Google Maps](https://www.google.com/maps/search/${encodeURIComponent(r.name + ' ' + (cities[r.city]?.title || r.city))})`),
];
fs.mkdirSync('scripts/out', { recursive: true });
fs.writeFileSync('scripts/out/revisar.json', JSON.stringify(report.revisar, null, 1));
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n');
console.log(lines.slice(0, 2).join('\n'));
