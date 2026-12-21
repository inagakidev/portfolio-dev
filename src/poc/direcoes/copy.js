import i18n from 'i18next';

// Textos só dos protótipos, por cima dos locales do site.
// - `reveal.open` não existe em nenhum idioma (achado A1): o botão da pasta
//   era anunciado como "reveal.open".
// - Na direção A o capítulo vermelho continua antes do Sobre, então deixa de
//   se chamar "Projetos selecionados" e passa a ser o índice (achado U2).
const OPEN = { pt: 'Abrir a pasta', en: 'Open the folder', ja: 'フォルダーを開く' };
const INDEX = {
  pt: { title: 'O PORTFÓLIO', titleEm: 'EM CAPÍTULOS' },
  en: { title: 'THE PORTFOLIO', titleEm: 'IN CHAPTERS' },
  ja: { title: 'ポートフォリオ', titleEm: '全四章' },
};

export function applyPrototypeCopy({ chapterAsIndex = false } = {}) {
  const patch = (lng) => {
    if (!OPEN[lng] || !i18n.hasResourceBundle(lng, 'translation')) return;
    const reveal = { open: OPEN[lng], ...(chapterAsIndex ? INDEX[lng] : {}) };
    i18n.addResourceBundle(lng, 'translation', { reveal }, true, true);
  };
  Object.keys(OPEN).forEach(patch);
  // Idiomas carregados sob demanda entram depois.
  i18n.on('languageChanged', patch);
}
