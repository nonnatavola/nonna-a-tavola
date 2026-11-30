import { settings, type Lang, LOCALES } from './i18n';

const SITE = 'https://nonnatavola.com';
export const abs = (p: string) => new URL(p, SITE).href;
export const plain = (s: string, max = 300) => {
  const t = (s || '').replace(/<[^>]+>/g, ' ').replace(/[*_#>`\[\]]/g, '').replace(/\(https?:[^)]+\)/g, '').replace(/\s+/g, ' ').trim();
  return t.length > max ? t.slice(0, max - 1).replace(/\s+\S*$/, '') + '…' : t;
};

/** schema.org type for each category of the guide. */
export const schemaType = (cat: string) =>
  ({ mornings: 'CafeOrCoffeeShop', gelato: 'IceCreamShop', 'lunch-dinners': 'Restaurant', aperitivo: 'BarOrPub', vermut: 'BarOrPub', stays: 'Hotel', places: 'TouristAttraction' })[cat] ?? 'LocalBusiness';

export const publisher = () => ({
  '@type': 'Organization',
  '@id': `${SITE}/#org`,
  name: settings.siteTitle,
  url: `${SITE}/`,
  logo: abs('/favicon.svg'),
  sameAs: [settings.instagram, settings.facebook].filter(Boolean),
});

export const inLang = (lang: Lang) => LOCALES[lang].split('-')[0];
