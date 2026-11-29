# Nonna a Tavola

Web de recomendaciones gastronómicas y de viaje. Está hecha con [Astro](https://astro.build), se aloja gratis en Cloudflare Pages y se edita con [Pages CMS](https://pagescms.org), sin tocar código.

## Cómo está organizado el contenido

| Qué | Dónde | Se edita en el CMS como… |
|---|---|---|
| Destinos (Roma, Milano…) | `src/content/destinos/` | **Destinos (Tavolas)** |
| Cada restaurante, hotel o plan | `src/content/lugares/` | **Lugares** |
| Entradas del diario | `src/content/viajes/` | **Tinny's trips** |
| Página «Acerca de» | `src/content/paginas/acerca-de.md` | **Página «Acerca de»** |
| Instagram, email, frases | `src/data/settings.json` | **Ajustes de la web** |
| Fotos | `public/media/` | Se suben desde cualquier campo «Foto» |

Cada lugar tiene: nombre, destino, categoría (Colazione, Gelato, Lunch & Dinners, Aperitivo, Vermut, Stays, Places & Plans), foto, barrio, descripción, dato curioso, info sin gluten y dirección (que se convierte en enlace a Google Maps). Los contadores de cada destino (Tavolas / Stays / Places) se calculan solos.

## Puesta en marcha (una sola vez)

1. **GitHub** (gratis): crea una cuenta y un repositorio privado vacío, por ejemplo `nonna-a-tavola`. Sube ahí el contenido de esta carpeta.
2. **Cloudflare Pages** (gratis): *Workers & Pages → Create → Pages → Connect to Git*, elige el repositorio y pon:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   
   En un par de minutos tendrás la web en `algo.pages.dev`. En *Custom domains* conectas tu dominio.
3. **Pages CMS** (gratis): entra en https://app.pagescms.org con tu cuenta de GitHub, dale acceso al repositorio y ábrelo. Ya puedes editar.

## Día a día: añadir un sitio nuevo

1. Entra en app.pagescms.org → tu web → **Lugares** → **Add an entry**.
2. Rellena nombre, destino y categoría, sube la foto y escribe la descripción.
3. Pulsa **Save**. Cloudflare reconstruye la web sola y en 1–2 minutos el sitio aparece publicado.

Para un destino nuevo, créalo primero en **Destinos** (con su foto de portada) y luego añade sus lugares.

Para ocultar algo sin borrarlo, marca **Ocultar en la web**.

## Para desarrolladores

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera /dist
```

## Idiomas

La web está en castellano (`/`), inglés (`/en/`) e italiano (`/it/`). Se escribe siempre en castellano en el editor;
la GitHub Action «Coordenadas y traducciones» traduce con DeepL lo nuevo o lo que cambia y lo guarda en
`src/i18n/en.json` e `src/i18n/it.json`. Necesita el secreto `DEEPL_API_KEY` en el repositorio.
Los textos fijos de la interfaz (menú, botones) están en `src/lib/i18n.ts`.

## Lugares por ciudad

Cada ciudad tiene su carpeta en `src/content/lugares/<ciudad>/` y su sección «Lugares · Ciudad» en el editor
(`.pages.yml`). Para una ciudad nueva hay que crear el destino y añadir su sección en `.pages.yml`.
