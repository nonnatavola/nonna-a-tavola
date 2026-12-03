// Genera versiones ligeras (WebP, 480/960/1600 px de ancho) de cada foto de public/media
// en public/_img/. La web las usa con srcset para que el móvil descargue la pequeña.
// Las fotos originales no se tocan. Solo procesa lo nuevo o cambiado.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

export const WIDTHS = [480, 960, 1600];
const SRC = 'public/media', OUT = 'public/_img';
const files = fs.readdirSync(SRC, { recursive: true }).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
let made = 0, skipped = 0, failed = 0, small = 0;
const queue = [...files];
async function work() {
  for (let f; (f = queue.shift()); ) {
    const src = path.join(SRC, f);
    const base = path.join(OUT, f.replace(/\.[^.]+$/, ''));
    const mtime = fs.statSync(src).mtimeMs;
    // imagen para compartir (WhatsApp, Instagram, Facebook…): JPG 1200×630 recortado
    const og = path.join(OUT, 'og', f.replace(/\.[^.]+$/, '') + '.jpg');
    if (!fs.existsSync(og) || fs.statSync(og).mtimeMs < mtime) {
      try {
        fs.mkdirSync(path.dirname(og), { recursive: true });
        await sharp(src, { failOn: 'none' }).rotate().resize(1200, 630, { fit: 'cover', position: 'attention' }).flatten({ background: '#ffffff' }).jpeg({ quality: 80, mozjpeg: true }).toFile(og);
      } catch (e) { console.warn('Sin imagen para compartir', f, e.message); }
    }
    const done = WIDTHS.every((w) => fs.existsSync(`${base}-${w}.webp`) && fs.statSync(`${base}-${w}.webp`).mtimeMs >= mtime);
    if (done) { skipped++; continue; }
    try {
      fs.mkdirSync(path.dirname(base), { recursive: true });
      const img = sharp(src, { failOn: 'none' }).rotate();
      const { width = 0, height = 0 } = await img.metadata();
      // fotos pequeñas (menos de 1000 px de lado largo): no se recomprimen, se sirve el original tal cual
      if (Math.max(width, height) < 1000) {
        for (const w of WIDTHS) fs.rmSync(`${base}-${w}.webp`, { force: true });
        small++;
        continue;
      }
      for (const w of WIDTHS) {
        // si la foto es más pequeña que el tamaño, se guarda a su tamaño real
        await img.clone().resize({ width: Math.min(w, width || w), withoutEnlargement: true }).webp({ quality: 84 }).toFile(`${base}-${w}.webp`);
      }
      made++;
    } catch (e) { failed++; console.warn('No se pudo procesar', f, e.message); }
  }
}
await Promise.all(Array.from({ length: 4 }, work));
console.log(`Fotos optimizadas: ${made} nuevas, ${skipped} ya hechas, ${small} pequeñas sin tocar, ${failed} con error`);
