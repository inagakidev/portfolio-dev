// Transforma "texto com <b>negrito</b>" em palavras, guardando qual é ênfase.
// Os pedaços continuam no fluxo do parágrafo, então a leitura não muda.
export function toWords(markup) {
  const words = [];
  const parts = markup.split(/(<b>.*?<\/b>)/g).filter(Boolean);
  for (const part of parts) {
    const strong = part.startsWith('<b>');
    const text = strong ? part.slice(3, -4) : part;
    for (const word of text.split(/\s+/).filter(Boolean)) words.push({ word, strong });
  }
  return words;
}
