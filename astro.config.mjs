import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
const datesLive = JSON.parse(fs.readFileSync('./src/data/settings.json', 'utf8')).datesLive === true;

export default defineConfig({
  site: 'https://nonnatavola.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Una URL por idioma, enlazadas entre sí (hreflang) para Google.
      i18n: { defaultLocale: 'es', locales: { es: 'es-ES', en: 'en-GB', it: 'it-IT' } },
      // Páginas que no deben aparecer en Google.
      // Dates no entra en el sitemap hasta que se active en Ajustes
      filter: (page) => !(datesLive ? /\/(guardados|404)\/?$/ : /\/(guardados|404|dates)\/?$/).test(new URL(page).pathname.replace(/^\/(en|it)/, '')),
      changefreq: 'weekly',
      lastmod: new Date(),
    }),
  ],
});
