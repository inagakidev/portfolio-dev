// Tokens de motion da direção "Sumi & Sakura" (ver poc/motion/DIRECAO.md).
//
// Quatro gestos, cada um com um papel:
// - pincel: algo é desenhado ou descoberto (máscaras, o ensō). Começa e
//   termina devagar, como a tinta que encosta e sai do papel.
// - assentar: texto e peças chegando. Sai rápido e pousa longo (expo.out,
//   o mesmo desenho do --ease-soft do site).
// - vento: o ambiente vivo (pássaros, pétalas). Seno, amplitude mínima,
//   períodos longos e dessincronizados para não parecer loop.
// - hanko: confirmação curta com um leve excesso, como o carimbo.

export const EASE = {
  brush: 'power2.inOut',
  settle: 'expo.out',
  wind: 'sine.inOut',
  hanko: 'back.out(1.6)',
  exit: 'power2.in',
};

// Segundos. micro: hovers e estados; ui: botões e rótulos; reveal: textos e
// imagens entrando; cine: o gesto principal de uma cena.
export const DUR = {
  micro: 0.3,
  ui: 0.6,
  reveal: 1.1,
  cine: 1.8,
};

export const STAGGER = {
  char: 0.035,
  word: 0.06,
  block: 0.12,
};

// Profundidade do cursor no hero, em px para o cursor na borda da tela.
// O texto não se move: só a ilustração ganha profundidade.
export const DEPTH = {
  scene: 9,
  portrait: 12,
  birds: 20,
};
