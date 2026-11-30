import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://nonnatavola.com',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      // Una URL por idioma, enlazadas entre sí (hreflang) para Google.
      i18n: { defaultLocale: 'es', locales: { es: 'es-ES', en: 'en-GB', it: 'it-IT' } },
      // Páginas que no deben aparecer en Google.
      filter: (page) => !/\/(guardados|404)\/?$/.test(new URL(page).pathname.replace(/^\/(en|it)/, '')),
      changefreq: 'weekly',
      lastmod: new Date(),
    }),
  ],
});
