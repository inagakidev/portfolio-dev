// Enquanto a tela de abertura cobre a página, <html data-intro="playing">.
// Quando os painéis começam a abrir, o atributo sai e INTRO_REVEAL_EVENT é
// disparado: a entrada do Hero espera esse sinal pra não rodar escondida
// atrás da cortina.
export const INTRO_REVEAL_EVENT = 'intro:reveal';

export function isIntroPlaying() {
  return document.documentElement.dataset.intro === 'playing';
}

export function markIntroPlaying() {
  document.documentElement.dataset.intro = 'playing';
}

export function revealPage() {
  if (!isIntroPlaying()) return;
  delete document.documentElement.dataset.intro;
  window.dispatchEvent(new Event(INTRO_REVEAL_EVENT));
}
