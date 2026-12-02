// Traduce automáticamente el contenido (escrito en castellano) al inglés y al italiano
// con DeepL, y lo guarda en src/i18n/en.json y src/i18n/it.json.
// Solo traduce lo nuevo o lo que ha cambiado. Lo ejecuta GitHub Actions
// (ver .github/workflows/automatico.yml) con el secreto DEEPL_API_KEY.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import YAML from 'yaml';
import { marked } from 'marked';

const KEY = process.env.DEEPL_API_KEY;
if (!KEY) {
  console.log('Sin DEEPL_API_KEY: no se traduce nada (la web muestra el castellano).');
  process.exit(0);
}
const API = KEY.endsWith(':fx') ? 'https://api-free.deepl.com/v2/translate' : 'https://api.deepl.com/v2/translate';
const TARGETS = { en: 'EN-GB', it: 'IT' };

const hash = (s) => crypto.createHash('sha1').update(String(s)).digest('hex').slice(0, 12);
function readMd(file) {
  const t = fs.readFileSync(file, 'utf8');
  const m = t.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  return m ? { data: YAML.parse(m[1]) ?? {}, body: m[2].trim() } : { data: {}, body: t.trim() };
}
const mdFiles = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { recursive: true }).filter((f) => f.endsWith('.md')).map((f) => path.join(d, f)) : []);
const id = (f) => path.basename(f, '.md');
const html = (md) => (md ? marked.parse(md) : '');
const inline = (md) => (md ? marked.parseInline(String(md)) : '');
const str = (v) => (v == null ? '' : String(v));

// 1) Qué hay que traducir: { key: { field: { text, html? , list? } } }
const items = {};
const add = (key, field, text, opts = {}) => {
  if (Array.isArray(text) ? text.some((x) => str(x).trim()) : str(text).trim()) (items[key] ??= {})[field] = { text, ...opts };
};
for (const f of mdFiles('src/content/destinos')) {
  const { data } = readMd(f);
  const k = `destinos/${data.slug || id(f)}`;
  add(k, 'title', data.title); add(k, 'country', data.country); add(k, 'quote', data.quote, { auto: true }); // la frase puede estar en italiano
}
for (const f of mdFiles('src/content/lugares')) {
  const { data, body } = readMd(f);
  const k = `lugares/${id(f)}`;
  add(k, 'description', html(body), { html: true });
  add(k, 'curiosity', inline(data.curiosity), { html: true });
  add(k, 'glutenFree', inline(data.glutenFree), { html: true });
}
for (const f of mdFiles('src/content/viajes')) {
  const { data, body } = readMd(f);
  const k = `viajes/${id(f)}`;
  add(k, 'title', data.title); add(k, 'when', data.when); add(k, 'excerpt', data.excerpt);
  add(k, 'body', html(body), { html: true });
  add(k, 'captions', (data.photos ?? []).map((p) => str(typeof p === 'string' ? '' : p?.caption)), { list: true });
}
{
  const f = 'src/content/paginas/acerca-de.md';
  if (fs.existsSync(f)) {
    const { data, body } = readMd(f);
    add('paginas/acerca-de', 'title', data.title);
    add('paginas/acerca-de', 'body', html(body), { html: true });
    add('paginas/acerca-de', 'quotes', (data.quotes ?? []).map(str), { list: true });
  }
}
{
  const s = JSON.parse(fs.readFileSync('src/data/settings.json', 'utf8'));
  for (const f of ['homeIntro', 'tagline', 'description', 'contactText', 'followLabel']) add('settings', f, s[f]);
}

// 2) DeepL
let chars = 0;
async function deepl(texts, target, isHtml, auto = false) {
  const out = [];
  for (let i = 0; i < texts.length; i += 40) {
    const batch = texts.slice(i, i + 40);
    chars += batch.reduce((n, t) => n + t.length, 0);
    const body = { text: batch, target_lang: target, preserve_formatting: true };
    if (!auto) body.source_lang = 'ES';
    if (isHtml) body.tag_handling = 'html';
    if (target === 'IT') body.formality = 'prefer_less';
    for (let attempt = 1; ; attempt++) {
      const res = await fetch(API, { method: 'POST', headers: { Authorization: `DeepL-Auth-Key ${KEY}`, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      if (res.ok) { out.push(...(await res.json()).translations.map((t) => t.text)); break; }
      if ((res.status === 429 || res.status >= 500) && attempt < 5) { await new Promise((r) => setTimeout(r, 2000 * attempt)); continue; }
      throw new Error(`DeepL ${res.status}: ${await res.text()}`);
    }
  }
  return out;
}

// 3) Para cada idioma: traducir solo lo que falta o ha cambiado
for (const [lang, target] of Object.entries(TARGETS)) {
  const file = `src/i18n/${lang}.json`;
  const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  const next = {};
  const jobs = { html: [], plain: [], auto: [] }; // { key, field, index? , text }
  for (const [key, fields] of Object.entries(items)) {
    next[key] = { _h: {} };
    for (const [field, f] of Object.entries(fields)) {
      const h = hash(JSON.stringify(f.text));
      next[key]._h[field] = h;
      const prev = old[key];
      if (prev?._h?.[field] === h && prev[field] != null) { next[key][field] = prev[field]; continue; }
      if (f.list) {
        next[key][field] = f.text.map(() => '');
        f.text.forEach((t, i) => { if (str(t).trim()) jobs.plain.push({ key, field, i, text: str(t) }); });
      } else {
        (f.html ? jobs.html : f.auto ? jobs.auto : jobs.plain).push({ key, field, text: str(f.text) });
      }
    }
  }
  for (const kind of ['html', 'plain', 'auto']) {
    const list = jobs[kind];
    if (!list.length) continue;
    const res = await deepl(list.map((j) => j.text), target, kind === 'html', kind === 'auto');
    list.forEach((j, n) => { if (j.i != null) next[j.key][j.field][j.i] = res[n]; else next[j.key][j.field] = res[n]; });
  }
  const sorted = Object.fromEntries(Object.keys(next).sort().map((k) => [k, next[k]]));
  fs.writeFileSync(file, JSON.stringify(sorted, null, 1) + '\n');
  console.log(`${lang}: ${jobs.html.length + jobs.plain.length + jobs.auto.length} textos traducidos`);
}
console.log(`Caracteres enviados a DeepL: ${chars}`);
