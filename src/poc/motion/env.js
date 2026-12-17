// Ambiente de motion da POC.
//
// "Movimento reduzido" vale quando o sistema pede (prefers-reduced-motion) ou
// quando a página abre com ?reduced=1, que é o botão da barra da POC. O
// atributo no <html> deixa o CSS dos módulos reagir ao modo simulado também.

const REDUCED_QUERY = '(prefers-reduced-motion: reduce)';
const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)';

export function isReducedMotion() {
  if (typeof window === 'undefined') return false;
  const forced = new URLSearchParams(window.location.search).get('reduced') === '1';
  return forced || window.matchMedia(REDUCED_QUERY).matches;
}

export function hasFinePointer() {
  return typeof window !== 'undefined' && window.matchMedia(FINE_POINTER_QUERY).matches;
}

// Abaixo disso a galeria vira lista vertical e o hero empilha árvore e texto,
// o mesmo corte que o site já usa (860px).
export const MOBILE_QUERY = '(max-width: 860px)';
export const DESKTOP_QUERY = '(min-width: 861px)';

export function markReducedMotion() {
  if (isReducedMotion()) document.documentElement.dataset.pocReduced = '';
}
