// Nivel sin gluten de un sitio. Si no se elige en el editor, se deduce del texto «Sin gluten».
export type GfLevel = '' | 'opciones' | 'celiaco' | '100';
const NEG = /^(sin informaci[oó]n|no (tienen|hay|ofrecen)|ninguna opci|no es apto|no apto|no recomendable)|no (es )?apto para cel/i;
const L100 = /100\s?%|todo (es |el local |la carta |el men[uú] )?(es )?sin gluten|totalmente (sin gluten|gluten.free)|completamente sin gluten|entirely gluten|fully gluten.free/i;
const CEL = /cel[ií]ac|contaminaci[oó]n cruzada|cross.contam|freidora (aparte|separada|propia|exclusiva|independiente)|cocina (aparte|separada)|horno dedicado|protocolo|\baic\b|certificad|acreditad/i;
export function gfLevel(chosen: string | undefined, text: string): GfLevel {
  if (chosen === 'ninguno') return '';
  if (chosen === '100' || chosen === 'celiaco' || chosen === 'opciones') return chosen;
  const t = (text || '').trim();
  if (!t || NEG.test(t)) return '';
  if (L100.test(t)) return '100';
  if (CEL.test(t) && !/no (es )?(apt|segur)[a-z]* para cel/i.test(t)) return 'celiaco';
  return 'opciones';
}
/** Para filtrar: un sitio 100% también cuenta como apto celíacos y con opciones */
export const gfIncludes = (l: GfLevel) => (l === '100' ? ['100', 'celiaco', 'opciones'] : l === 'celiaco' ? ['celiaco', 'opciones'] : l ? ['opciones'] : []);
