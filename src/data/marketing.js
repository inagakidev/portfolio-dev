// Projetos de marketing, mostrados na aba Marketing de Projetos como pastas.
//
// type 'carousel' abre o visualizador de slides; type 'identity' abre o
// manual de marca. Imagens: importe de src/assets e passe em `slides[].image`
// (carrossel) ou nos campos de `identity` (logo, mockups).
//
// Textos ficam aqui mesmo, por idioma, porque cada projeto é conteúdo único.
//
// Os exemplos abaixo têm `draft: true`: aparecem só no `npm run dev`, pra
// mostrar o layout. Em produção a aba mostra o estado "em breve" até existir
// pelo menos um projeto sem `draft`.

const t = (pt, en, ja) => ({ pt, en, ja });

export const marketingProjects = [
  {
    id: 'carrossel-exemplo',
    draft: true,
    type: 'carousel',
    file: 'carrossel_01',
    jp: '連載',
    tone: 'red',
    title: t('[Carrossel · Marca A]', '[Carousel · Brand A]', '[カルーセル · ブランドA]'),
    summary: t(
      '[O que a marca precisava comunicar e pra quem.]',
      '[What the brand needed to say, and to whom.]',
      '[ブランドが誰に何を伝えたかったか。]',
    ),
    client: '[Marca A]',
    format: t('Instagram · 6 slides', 'Instagram · 6 slides', 'Instagram · 6枚'),
    role: t('Roteiro, design e copy', 'Script, design and copy', '構成・デザイン・コピー'),
    result: { value: '[+X%]', label: t('[de alcance]', '[reach]', '[リーチ]') },
    slides: [
      { tone: 'red', title: t('[Capa]', '[Cover]', '[表紙]') },
      { tone: 'paper', title: t('[Contexto]', '[Context]', '[背景]') },
      { tone: 'blush', title: t('[Problema]', '[Problem]', '[課題]') },
      { tone: 'ink', title: t('[Virada]', '[Turn]', '[転換]') },
      { tone: 'paper', title: t('[Prova]', '[Proof]', '[根拠]') },
      { tone: 'red', title: t('[Chamada]', '[Call to action]', '[行動]') },
    ],
  },
  {
    id: 'identidade-exemplo',
    draft: true,
    type: 'identity',
    file: 'identidade_02',
    jp: '印象',
    tone: 'blush',
    title: t('[Identidade · Marca B]', '[Identity · Brand B]', '[アイデンティティ · ブランドB]'),
    summary: t(
      '[O conceito em uma frase: de onde veio a ideia da marca.]',
      '[The concept in one line: where the idea came from.]',
      '[コンセプトを一文で。]',
    ),
    client: '[Marca B]',
    format: t('Logo · paleta · papelaria', 'Logo · palette · stationery', 'ロゴ · カラー · 印刷物'),
    role: t('Identidade visual completa', 'Full visual identity', 'ビジュアルアイデンティティ全般'),
    identity: {
      palette: ['#bc002d', '#1c1613', '#f5ebe5', '#e8d5cf'],
      fonts: { display: '[Fonte de título]', text: '[Fonte de texto]' },
    },
  },
  {
    id: 'campanha-exemplo',
    draft: true,
    type: 'carousel',
    file: 'campanha_03',
    jp: '宣伝',
    tone: 'ink',
    title: t('[Campanha · Marca C]', '[Campaign · Brand C]', '[キャンペーン · ブランドC]'),
    summary: t('[Objetivo da campanha.]', '[Campaign goal.]', '[キャンペーンの目的。]'),
    client: '[Marca C]',
    format: t('Anúncios · 4 peças', 'Ads · 4 pieces', '広告 · 4点'),
    role: t('Conceito e design', 'Concept and design', 'コンセプト・デザイン'),
    result: { value: '[X]', label: t('[leads]', '[leads]', '[リード]') },
    slides: [
      { tone: 'ink', title: t('[Conceito]', '[Concept]', '[コンセプト]') },
      { tone: 'red', title: t('[Anúncio 1]', '[Ad 1]', '[広告1]') },
      { tone: 'paper', title: t('[Anúncio 2]', '[Ad 2]', '[広告2]') },
      { tone: 'blush', title: t('[Números]', '[Numbers]', '[数字]') },
    ],
  },
];

export const visibleMarketingProjects = marketingProjects.filter(
  (project) => !project.draft || import.meta.env.DEV,
);
