// Nivel sin gluten de un sitio. Si no se elige en el editor, se deduce del texto «Sin gluten».
export type GfLevel = '' | 'opciones' | '100';
const NEG = /^(sin informaci[oó]n|no (tienen|hay|ofrecen)|ninguna opci|no es apto|no apto|no recomendable)|no (es )?apto para cel/i;
const L100 = /100\s?%|todo (es |el local |la carta |el men[uú] )?(es )?sin gluten|totalmente (sin gluten|gluten.free)|completamente sin gluten|entirely gluten|fully gluten.free/i;
export function gfLevel(chosen: string | undefined, text: string): GfLevel {
  if (chosen === 'ninguno') return '';
  if (chosen === '100') return '100';
  if (chosen === 'opciones' || chosen === 'celiaco') return 'opciones';
  const t = (text || '').trim();
  if (!t || NEG.test(t)) return '';
  if (L100.test(t)) return '100';
  return 'opciones';
}
/** Para filtrar: un sitio 100% sin gluten también cuenta como «con opciones» */
export const gfIncludes = (l: GfLevel) => (l === '100' ? ['100', 'opciones'] : l ? ['opciones'] : []);
