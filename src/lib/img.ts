// Versiones ligeras de las fotos (las genera scripts/images.mjs antes de construir la web)
import fs from 'node:fs';

const WIDTHS = [480, 960, 1600];
const variant = (src: string, w: number) => src.replace(/^\/media\//, '/_img/').replace(/\.[^./]+$/, '') + `-${w}.webp`;
const exists = (url: string) => fs.existsSync('public' + decodeURI(url));

/** srcset para <img>, o undefined si la foto no tiene versiones ligeras */
export function srcset(src?: string) {
  if (!src || !src.startsWith('/media/') || !exists(variant(src, 480))) return undefined;
  return WIDTHS.map((w) => `${variant(src, w)} ${w}w`).join(', ');
}
/** La versión de un ancho concreto (para miniaturas en JS: mapa, guardados) */
export function sized(src: string | undefined, w: 480 | 960 | 1600 = 480) {
  if (!src || !src.startsWith('/media/')) return src;
  const v = variant(src, w);
  return exists(v) ? v : src;
}
/** Imagen para compartir (1200×630 JPG), o la original si no existe */
export function ogImage(src?: string) {
  if (!src || !src.startsWith('/media/')) return src;
  const v = src.replace(/^\/media\//, '/_img/og/').replace(/\.[^./]+$/, '') + '.jpg';
  return exists(v) ? v : src;
}
