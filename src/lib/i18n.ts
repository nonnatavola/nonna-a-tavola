import settings from '../data/settings.json';

export const LANGS = ['es', 'en', 'it'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'es';
export const LANG_NAMES: Record<Lang, string> = { es: 'ES', en: 'EN', it: 'IT' };
export const LOCALES: Record<Lang, string> = { es: 'es-ES', en: 'en-GB', it: 'it-IT' };

/** Interface texts. Content (places, trips…) is translated automatically into src/i18n/*.json. */
const UI = {
  es: {
    about: 'Acerca de', tavolas: 'Tavolas', countries: 'Países', trips: "Tinny's trips", map: 'Mapa', contact: 'Contacto',
    openMenu: 'Abrir menú', language: 'Idioma', otherDestinations: 'Otros destinos',
    fine: 'Recomendaciones personales, sin publicidad.',
    seeOnMap: 'Ver en el mapa', curiosity: 'Dato curioso', glutenFree: 'Sin gluten', summary: 'Resumen', categories: 'Categorías',
    cityDescription: 'Dónde comer, dormir y qué hacer en {city}: {n} recomendaciones de Nonna a Tavola.',
    myTripsTo: 'Mis viajes a {city}',
    allDestinations: 'Todos los destinos', all: 'Todo', destination: 'Destino', category: 'Categoría',
    mapNote: '{n} sitios en el mapa. Toca un punto para ver su ficha.', seePlace: 'Ver ficha →', mapLabel: 'Mapa de recomendaciones',
    mapDescription: 'Todos los restaurantes, hoteles y planes de Nonna a Tavola en un mapa.',
    tripsIntro: 'Mis viajes, con fotos, planes y las mesas donde me senté.', tripsSoon: 'Muy pronto, los diarios de viaje.',
    tripsDescription: 'Diarios de viaje de Tinny: fotos, planes y los sitios donde comió en cada ciudad.',
    seeTrip: 'Ver viaje', tripPhotos: 'El viaje en fotos', whereIAte: 'Dónde comí y dormí', fullGuide: 'Guía completa de {city}',
    sharedTitle: 'Compartidos', sharedHint: 'Los sitios que has compartido, del más reciente al más antiguo.', share: 'Compartir', copied: 'Enlace copiado', moreIn: 'Más sitios en {city}', saved: 'Guardados', save: 'Guardar', unsave: 'Quitar de guardados', savedIntro: 'Los sitios que has guardado con el corazón. Se guardan en este navegador.',
    savedEmpty: 'Todavía no has guardado ningún sitio. Pulsa el corazón de cualquier restaurante, hotel o plan para tenerlo aquí.',
    shareList: 'Compartir mi lista', linkCopied: 'Enlace copiado', sharedIntro: 'Una lista compartida contigo.', saveAll: 'Guardar todos en mi lista',
    viewMine: 'Ver mi lista', seeSavedOnMap: 'Ver en el mapa', clearList: 'Vaciar lista', confirmClear: '¿Seguro? Pulsa otra vez para vaciar', copyFallback: 'Copia este enlace:',
    cityTitle: '{city}: dónde comer, dormir y qué hacer', siteTagline: 'Guía de restaurantes, hoteles y planes con opciones sin gluten',
    cityDescriptionGf: 'Dónde comer, dormir y qué hacer en {city}: {n} sitios probados por Nonna a Tavola, con información sin gluten.',
    gfCross: 'Puede haber contaminación cruzada: pregunta en el local.', gfCrossNote: 'Salvo en los sitios 100% sin gluten, puede haber contaminación cruzada.', soon: 'Pronto', legalNotice: 'Aviso legal', privacy: 'Privacidad', search: 'Buscar', searchPh: 'Busca un sitio, ciudad, barrio o cocina…', searchNone: 'Nada por aquí. Prueba con otra palabra.', searchCity: 'Ciudad', close: 'Cerrar', filters: 'Filtrar', cuisine: 'Cocina', seating: 'Mesa', price: 'Precio', clearFilters: 'Quitar filtros', noResults: 'Ningún sitio coincide con estos filtros.', results: '{n} sitios',
    prev: 'Anterior', next: 'Siguiente', photosLabel: 'Fotos del viaje',
    quotes: 'Frases', aboutAlt: 'Tinny, autora de Nonna a Tavola', follow: 'Seguir',
    notFound: 'Página no encontrada', notFoundText: 'Esta mesa no existe… pero hay muchas otras esperándote.', backHome: 'Volver a las Tavolas',
  },
  en: {
    about: 'About', tavolas: 'Tavolas', countries: 'Countries', trips: "Tinny's trips", map: 'Map', contact: 'Contact',
    openMenu: 'Open menu', language: 'Language', otherDestinations: 'Other destinations',
    fine: 'Personal recommendations, no advertising.',
    seeOnMap: 'See on the map', curiosity: 'Did you know?', glutenFree: 'Gluten-free', summary: 'Summary', categories: 'Categories',
    cityDescription: 'Where to eat, stay and what to do in {city}: {n} recommendations by Nonna a Tavola.',
    myTripsTo: 'My trips to {city}',
    allDestinations: 'All destinations', all: 'All', destination: 'Destination', category: 'Category',
    mapNote: '{n} places on the map. Tap a point to see its card.', seePlace: 'See details →', mapLabel: 'Map of recommendations',
    mapDescription: 'Every restaurant, hotel and plan from Nonna a Tavola on one map.',
    tripsIntro: 'My trips, with photos, plans and the tables I sat at.', tripsSoon: 'Travel diaries coming soon.',
    tripsDescription: "Tinny's travel diaries: photos, plans and the places she ate in each city.",
    seeTrip: 'See the trip', tripPhotos: 'The trip in photos', whereIAte: 'Where I ate and stayed', fullGuide: 'Full guide to {city}',
    sharedTitle: 'Shared', sharedHint: 'The places you have shared, most recent first.', share: 'Share', copied: 'Link copied', moreIn: 'More places in {city}', saved: 'Saved', save: 'Save', unsave: 'Remove from saved', savedIntro: 'The places you saved with the heart. They are kept in this browser.',
    savedEmpty: "You haven't saved any places yet. Tap the heart on any restaurant, hotel or plan to keep it here.",
    shareList: 'Share my list', linkCopied: 'Link copied', sharedIntro: 'A list shared with you.', saveAll: 'Save all to my list',
    viewMine: 'See my list', seeSavedOnMap: 'See on the map', clearList: 'Clear list', confirmClear: 'Sure? Tap again to clear', copyFallback: 'Copy this link:',
    cityTitle: '{city}: where to eat, stay and what to do', siteTagline: 'A guide to restaurants, hotels and plans, with gluten-free options',
    cityDescriptionGf: 'Where to eat, stay and what to do in {city}: {n} places tried by Nonna a Tavola, with gluten-free notes.',
    gfCross: 'Cross-contamination possible: check with the venue.', gfCrossNote: 'Except at 100% gluten-free places, cross-contamination is possible.', soon: 'Soon', legalNotice: 'Legal notice', privacy: 'Privacy', search: 'Search', searchPh: 'Search a place, city, area or cuisine…', searchNone: 'Nothing here. Try another word.', searchCity: 'City', close: 'Close', filters: 'Filter', cuisine: 'Cuisine', seating: 'Seating', price: 'Price', clearFilters: 'Clear filters', noResults: 'No places match these filters.', results: '{n} places',
    prev: 'Previous', next: 'Next', photosLabel: 'Trip photos',
    quotes: 'Quotes', aboutAlt: 'Tinny, author of Nonna a Tavola', follow: 'Follow',
    notFound: 'Page not found', notFoundText: "This table doesn't exist… but plenty of others are waiting for you.", backHome: 'Back to the Tavolas',
  },
  it: {
    about: 'Chi sono', tavolas: 'Tavolas', countries: 'Paesi', trips: "Tinny's trips", map: 'Mappa', contact: 'Contatti',
    openMenu: 'Apri il menu', language: 'Lingua', otherDestinations: 'Altre destinazioni',
    fine: 'Consigli personali, senza pubblicità.',
    seeOnMap: 'Vedi sulla mappa', curiosity: 'Curiosità', glutenFree: 'Senza glutine', summary: 'Riepilogo', categories: 'Categorie',
    cityDescription: 'Dove mangiare, dormire e cosa fare a {city}: {n} consigli di Nonna a Tavola.',
    myTripsTo: 'I miei viaggi a {city}',
    allDestinations: 'Tutte le destinazioni', all: 'Tutto', destination: 'Destinazione', category: 'Categoria',
    mapNote: '{n} posti sulla mappa. Tocca un punto per vedere la scheda.', seePlace: 'Vedi la scheda →', mapLabel: 'Mappa dei consigli',
    mapDescription: 'Tutti i ristoranti, gli hotel e i piani di Nonna a Tavola su una mappa.',
    tripsIntro: 'I miei viaggi, con foto, piani e le tavole a cui mi sono seduta.', tripsSoon: 'Presto i diari di viaggio.',
    tripsDescription: 'I diari di viaggio di Tinny: foto, piani e i posti dove ha mangiato in ogni città.',
    seeTrip: 'Vedi il viaggio', tripPhotos: 'Il viaggio in foto', whereIAte: 'Dove ho mangiato e dormito', fullGuide: 'Guida completa di {city}',
    sharedTitle: 'Condivisi', sharedHint: 'I posti che hai condiviso, dal più recente.', share: 'Condividi', copied: 'Link copiato', moreIn: 'Altri posti a {city}', saved: 'Salvati', save: 'Salva', unsave: 'Rimuovi dai salvati', savedIntro: 'I posti che hai salvato con il cuore. Restano salvati in questo browser.',
    savedEmpty: 'Non hai ancora salvato nessun posto. Tocca il cuore di un ristorante, hotel o piano per ritrovarlo qui.',
    shareList: 'Condividi la mia lista', linkCopied: 'Link copiato', sharedIntro: 'Una lista condivisa con te.', saveAll: 'Salva tutti nella mia lista',
    viewMine: 'Vedi la mia lista', seeSavedOnMap: 'Vedi sulla mappa', clearList: 'Svuota la lista', confirmClear: 'Sicuro? Tocca di nuovo per svuotare', copyFallback: 'Copia questo link:',
    cityTitle: '{city}: dove mangiare, dormire e cosa fare', siteTagline: 'Guida a ristoranti, hotel e piani, con opzioni senza glutine',
    cityDescriptionGf: 'Dove mangiare, dormire e cosa fare a {city}: {n} posti provati da Nonna a Tavola, con informazioni senza glutine.',
    gfCross: 'Possibile contaminazione crociata: chiedi al locale.', gfCrossNote: 'Tranne nei posti 100% senza glutine, può esserci contaminazione crociata.', soon: 'Presto', legalNotice: 'Note legali', privacy: 'Privacy', search: 'Cerca', searchPh: 'Cerca un posto, città, quartiere o cucina…', searchNone: 'Niente qui. Prova con un’altra parola.', searchCity: 'Città', close: 'Chiudi', filters: 'Filtra', cuisine: 'Cucina', seating: 'Tavolo', price: 'Prezzo', clearFilters: 'Rimuovi filtri', noResults: 'Nessun posto corrisponde a questi filtri.', results: '{n} posti',
    prev: 'Precedente', next: 'Successiva', photosLabel: 'Foto del viaggio',
    quotes: 'Frasi', aboutAlt: 'Tinny, autrice di Nonna a Tavola', follow: 'Segui',
    notFound: 'Pagina non trovata', notFoundText: 'Questa tavola non esiste… ma ce ne sono tante altre che ti aspettano.', backHome: 'Torna alle Tavolas',
  },
} as const;
export type UIKey = keyof (typeof UI)['es'];

export function t(lang: Lang, key: UIKey, vars: Record<string, string | number> = {}) {
  let s: string = (UI[lang] as Record<string, string>)[key] ?? UI.es[key];
  for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
  return s;
}

/** Category titles stay the same in every language; the small subtitle is translated. */
export const CATEGORIES = [
  { id: 'mornings', label: 'Mornings', sub: { es: 'Desayunos y brunch', en: 'Breakfast & brunch', it: 'Colazioni e brunch' } },
  { id: 'gelato', label: 'Gelato', sub: { es: 'Heladerías', en: 'Ice cream', it: 'Gelaterie' } },
  { id: 'lunch-dinners', label: 'Lunch & Dinners', sub: { es: 'Comidas y cenas', en: 'Lunch and dinner', it: 'Pranzi e cene' } },
  { id: 'aperitivo', label: 'Aperitivo', sub: { es: 'Copas y aperitivo', en: 'Drinks & aperitivo', it: 'Drink e aperitivo' } },
  { id: 'vermut', label: 'Vermut', sub: { es: 'La hora del vermut', en: 'Vermouth hour', it: "L'ora del vermut" } },
  { id: 'stays', label: 'Stays', sub: { es: 'Dónde dormir', en: 'Where to stay', it: 'Dove dormire' } },
  { id: 'places', label: 'Places & Plans', sub: { es: 'Qué ver y qué hacer', en: 'What to see and do', it: 'Cosa vedere e fare' } },
] as const;
export const FOOD = ['mornings', 'gelato', 'lunch-dinners', 'aperitivo', 'vermut'];
export const catLabel = (id: string) => CATEGORIES.find((c) => c.id === id)?.label ?? id;

/** Internal link in a given language: /mapa/ -> /en/mapa/ */
export function href(lang: Lang, path: string) {
  return lang === DEFAULT_LANG ? path : `/${lang}${path}`;
}
/** Same page in another language, from the current pathname. */
export function switchLang(pathname: string, to: Lang) {
  const bare = pathname.replace(/^\/(en|it)(?=\/|$)/, '') || '/';
  return href(to, bare);
}
export const slugify = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export const langFromPath = (pathname: string): Lang => (pathname.match(/^\/(en|it)(\/|$)/)?.[1] as Lang) ?? DEFAULT_LANG;

export const fmtMonth = (lang: Lang, d: Date) => d.toLocaleDateString(LOCALES[lang], { month: 'long', year: 'numeric' });

/** The CMS may store a reference as a slug or a file path: normalise it. */
export const refSlug = (v: string) => (v || '').split('/').pop()!.replace(/\.(md|json)$/, '').trim().toLowerCase();

/** A place's city is the folder it lives in (src/content/lugares/<city>/...). */
export const placeCity = (entry: { filePath?: string; data: { destino?: string } }) =>
  entry.filePath?.match(/lugares\/([^/]+)\//)?.[1] ?? refSlug(entry.data.destino ?? '');
/** Dirección propia de cada sitio: /tavolas/<ciudad>/<sitio>/ */
export const placeSlug = (entry: { id: string; filePath?: string; data: { destino?: string } }) => {
  const city = placeCity(entry);
  return entry.id.startsWith(city + '-') ? entry.id.slice(city.length + 1) : entry.id;
};
export const placeUrl = (lang: Lang, entry: { id: string; filePath?: string; data: { destino?: string } }) =>
  href(lang, `/tavolas/${placeCity(entry)}/${placeSlug(entry)}/`);

// ---------- automatic content translations ----------
type Tr = Record<string, Record<string, unknown>>;
const files = import.meta.glob<{ default: Tr }>('../i18n/*.json', { eager: true });
const TR: Partial<Record<Lang, Tr>> = {};
for (const [p, m] of Object.entries(files)) TR[p.match(/(\w+)\.json$/)![1] as Lang] = m.default;

/** Translated value for a content field, or undefined (then the Spanish original is shown). */
export function tr<T = string>(lang: Lang, key: string, field: string): T | undefined {
  if (lang === DEFAULT_LANG) return undefined;
  const v = TR[lang]?.[key]?.[field];
  return (v === '' || v == null ? undefined : v) as T | undefined;
}

/** Settings text (homeIntro, contactText…) in the current language. */
export function setting(lang: Lang, key: keyof typeof settings) {
  return tr(lang, 'settings', key) ?? (settings[key] as string);
}
export { settings };

// ---------- Filtros: tipo de cocina, tipo de mesa, precio ----------
type L3 = Record<Lang, string>;
export const CUISINES: { id: string; label: L3 }[] = [
  { id: 'italiana', label: { es: 'Italiana', en: 'Italian', it: 'Italiana' } },
  { id: 'pizza', label: { es: 'Pizza', en: 'Pizza', it: 'Pizza' } },
  { id: 'tapas', label: { es: 'Tapas', en: 'Tapas', it: 'Tapas' } },
  { id: 'espanola', label: { es: 'Española', en: 'Spanish', it: 'Spagnola' } },
  { id: 'catalana', label: { es: 'Catalana', en: 'Catalan', it: 'Catalana' } },
  { id: 'gallega', label: { es: 'Gallega', en: 'Galician', it: 'Galiziana' } },
  { id: 'menorquina', label: { es: 'Menorquina', en: 'Menorcan', it: 'Minorchina' } },
  { id: 'portuguesa', label: { es: 'Portuguesa', en: 'Portuguese', it: 'Portoghese' } },
  { id: 'francesa', label: { es: 'Francesa', en: 'French', it: 'Francese' } },
  { id: 'mediterranea', label: { es: 'Mediterránea', en: 'Mediterranean', it: 'Mediterranea' } },
  { id: 'griega', label: { es: 'Griega', en: 'Greek', it: 'Greca' } },
  { id: 'turca', label: { es: 'Turca', en: 'Turkish', it: 'Turca' } },
  { id: 'britanica', label: { es: 'Británica', en: 'British', it: 'Britannica' } },
  { id: 'japonesa', label: { es: 'Japonesa', en: 'Japanese', it: 'Giapponese' } },
  { id: 'china', label: { es: 'China', en: 'Chinese', it: 'Cinese' } },
  { id: 'asiatica', label: { es: 'Asiática', en: 'Asian', it: 'Asiatica' } },
  { id: 'indonesia', label: { es: 'Indonesia', en: 'Indonesian', it: 'Indonesiana' } },
  { id: 'mexicana', label: { es: 'Mexicana', en: 'Mexican', it: 'Messicana' } },
  { id: 'latina', label: { es: 'Latinoamericana', en: 'Latin American', it: 'Latinoamericana' } },
  { id: 'marisco', label: { es: 'Pescado y marisco', en: 'Seafood', it: 'Pesce e frutti di mare' } },
  { id: 'brasa', label: { es: 'Carne y brasa', en: 'Grill', it: 'Carne e brace' } },
  { id: 'vegetariana', label: { es: 'Vegetariana / vegana', en: 'Vegetarian / vegan', it: 'Vegetariana / vegana' } },
  { id: 'autor', label: { es: 'De autor', en: 'Chef-driven', it: "D'autore" } },
  { id: 'fusion', label: { es: 'Fusión', en: 'Fusion', it: 'Fusion' } },
  { id: 'brunch', label: { es: 'Brunch', en: 'Brunch', it: 'Brunch' } },
  { id: 'cafe', label: { es: 'Café de especialidad', en: 'Specialty coffee', it: 'Caffè specialty' } },
  { id: 'pasteleria', label: { es: 'Panadería y pastelería', en: 'Bakery & pastry', it: 'Panetteria e pasticceria' } },
  { id: 'helado', label: { es: 'Helado', en: 'Ice cream', it: 'Gelato' } },
  { id: 'vinos', label: { es: 'Vinos', en: 'Wine', it: 'Vini' } },
  { id: 'cocteles', label: { es: 'Cócteles', en: 'Cocktails', it: 'Cocktail' } },
];
export const SEATING: { id: string; label: L3 }[] = [
  { id: 'terraza', label: { es: 'Terraza', en: 'Terrace', it: 'Terrazza' } },
  { id: 'barra', label: { es: 'Barra', en: 'Bar counter', it: 'Bancone' } },
  { id: 'aire-libre', label: { es: 'Al aire libre / jardín', en: 'Open air / garden', it: "All'aperto / giardino" } },
  { id: 'vistas', label: { es: 'Con vistas', en: 'With a view', it: 'Con vista' } },
  { id: 'mar', label: { es: 'Junto al mar', en: 'By the sea', it: 'Sul mare' } },
  { id: 'sala-privada', label: { es: 'Sala privada', en: 'Private room', it: 'Sala privata' } },
  { id: 'grupos', label: { es: 'Mesas para grupos', en: 'Group tables', it: 'Tavoli per gruppi' } },
  { id: 'mesa-compartida', label: { es: 'Mesa compartida', en: 'Shared table', it: 'Tavolo condiviso' } },
  { id: 'cocina-vista', label: { es: 'Cocina a la vista', en: 'Open kitchen', it: 'Cucina a vista' } },
];
export const PRICES = ['€', '€€', '€€€', '€€€€'];
export const labelOf = (list: { id: string; label: L3 }[], id: string, lang: Lang) => list.find((x) => x.id === id)?.label[lang] ?? id;
/** "@handle" a partir de lo que escriba en el editor (handle, @handle o URL de Instagram). */
export const igHandle = (v: string) => {
  const s = (v || '').trim();
  if (!s) return '';
  const m = s.match(/instagram\.com\/([A-Za-z0-9._]+)/i);
  return (m ? m[1] : s.replace(/^@/, '')).replace(/[/?#].*$/, '');
};

export const GF_LEVELS: { id: string; label: L3 }[] = [
  { id: 'opciones', label: { es: 'Con opciones sin gluten', en: 'Gluten-free options', it: 'Opzioni senza glutine' } },
  { id: '100', label: { es: '100% sin gluten', en: '100% gluten-free', it: '100% senza glutine' } },
];

export const AMBIENCE: { id: string; label: L3 }[] = [
  { id: 'romantico', label: { es: 'Romántico', en: 'Romantic', it: 'Romantico' } },
  { id: 'intimo', label: { es: 'Íntimo', en: 'Intimate', it: 'Intimo' } },
  { id: 'tranquilo', label: { es: 'Tranquilo', en: 'Quiet', it: 'Tranquillo' } },
  { id: 'animado', label: { es: 'Animado', en: 'Lively', it: 'Vivace' } },
  { id: 'informal', label: { es: 'Informal', en: 'Casual', it: 'Informale' } },
  { id: 'especial', label: { es: 'Especial', en: 'Special occasion', it: 'Occasione speciale' } },
];
