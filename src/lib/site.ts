import settings from '../data/settings.json';
export { settings };

const preview = import.meta.env.PREVIEW === '1' || process.env.PREVIEW === '1';

/** Build an internal link that works in both the real site and the preview build. */
export function link(path: string) {
  if (!preview) return path;
  if (path === '/') return '/index.html';
  const [p, hash] = path.split('#');
  return p.replace(/\/$/, '') + '.html' + (hash ? '#' + hash : '');
}

export const CATEGORIES = [
  { id: 'mornings', label: 'Colazione', sub: 'Desayunos y brunch' },
  { id: 'gelato', label: 'Gelato', sub: 'Heladerías' },
  { id: 'lunch-dinners', label: 'Lunch & Dinners', sub: 'Comidas y cenas' },
  { id: 'aperitivo', label: 'Aperitivo', sub: 'Copas y aperitivo' },
  { id: 'vermut', label: 'Vermut', sub: 'La hora del vermut' },
  { id: 'stays', label: 'Stays', sub: 'Dónde dormir' },
  { id: 'places', label: 'Places & Plans', sub: 'Qué ver y qué hacer' },
] as const;

export const FOOD = ['mornings', 'gelato', 'lunch-dinners', 'aperitivo', 'vermut'];

/** The CMS may store a reference as a slug or a file path: normalise it. */
export const refSlug = (v: string) => (v || '').split('/').pop()!.replace(/\.(md|json)$/, '').trim().toLowerCase();
