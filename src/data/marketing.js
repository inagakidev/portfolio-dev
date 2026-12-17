// Marketing: uma pasta por marca, mostrada na aba Marketing de Projetos.
//
// Cada marca tem `pieces`: peças que abrem no Dialog. type 'carousel' abre o
// visualizador de slides; type 'identity' abre o manual de marca.
// As imagens ficam em src/assets/marketing/<marca>/ em WebP, cada slide com
// uma versão `-thumb` pequena para miniaturas e para o leque da gaveta.
//
// Textos ficam aqui mesmo, por idioma, porque cada projeto é conteúdo único.

const t = (pt, en, ja) => ({ pt, en, ja });

const files = import.meta.glob('../assets/marketing/**/*.webp', {
  eager: true,
  import: 'default',
});
const asset = (path) => files[`../assets/marketing/${path}.webp`];

function slides(folder, prefix, alts) {
  return alts.map((alt, i) => {
    const name = `${folder}/${prefix}-${String(i + 1).padStart(2, '0')}`;
    return { image: asset(name), thumb: asset(`${name}-thumb`), alt };
  });
}

const CLIENT = t(
  'Comunidade He4rt · contribuição voluntária',
  'He4rt community · volunteer contribution',
  'He4rtコミュニティ · ボランティア',
);
const YEAR = '2026';
const MASCOT_NOTE = t(
  'O mascote é personagem da marca He4rt. A IA entrou só nas ilustrações dele; o resto foi feito à mão no Figma.',
  'The mascot is a character of the He4rt brand. AI was only used for its illustrations; everything else was made by hand in Figma.',
  'マスコットはHe4rtブランドのキャラクターです。AIはそのイラストにのみ使用し、それ以外はFigmaで制作しました。',
);
const TOOLS_WITH_MASCOT = t(
  'Figma · IA (mascote)',
  'Figma · AI (mascot)',
  'Figma · AI(マスコット)',
);

export const marketingBrands = [
  {
    id: 'he4rt-conf',
    poster: 'grade', // peça que vira a capa na estante de Projetos
    file: 'he4rt_conf',
    jp: '会議',
    tone: { bg: '#7028e8', fg: '#fff4df' },
    title: 'He4rt Conf v2.0',
    summary: t(
      'A conferência de verão da He4rt, numa chácara. Criei a identidade visual inteira (paleta, tipografia, componentes, selos e regras de uso) e as peças que divulgaram a grade e esquentaram o evento.',
      "He4rt's summer conference, held at a country house. I created the whole visual identity (palette, type, components, stickers and usage rules) and the posts that announced the schedule and built up the hype.",
      '郊外の別荘で開かれたHe4rtの夏のカンファレンス。カラー、書体、コンポーネント、ステッカー、使用ルールまでのビジュアルアイデンティティ全体と、タイムテーブル告知や盛り上げ用の投稿を制作しました。',
    ),
    client: CLIENT,
    year: YEAR,
    role: t(
      'Identidade visual, copy e design',
      'Visual identity, copy and design',
      'ビジュアルアイデンティティ・コピー・デザイン',
    ),
    tools: TOOLS_WITH_MASCOT,
    note: MASCOT_NOTE,
    pieces: [
      {
        id: 'manual',
        type: 'identity',
        title: t('Manual de identidade', 'Brand guidelines', 'ブランドガイドライン'),
        format: t(
          'Paleta · tipografia · componentes · assets',
          'Palette · type · components · assets',
          'カラー · 書体 · コンポーネント · 素材',
        ),
        cover: asset('he4rt-conf/manual-thumb'),
        identity: {
          logo: asset('he4rt-conf/logo'),
          emblem: asset('he4rt-conf/emblema'),
          manual: asset('he4rt-conf/manual'),
          palette: [
            { name: 'Roxo He4rt', hex: '#7028E8' },
            { name: 'Escuro', hex: '#241A36' },
            { name: 'Creme Tropical', hex: '#FFF4DF' },
            { name: 'Amarelo Manga', hex: '#FFD447' },
            { name: 'Laranja Solar', hex: '#FF7A36' },
            { name: 'Azul Piscina', hex: '#42D9D0' },
            { name: 'Rosa Pitaya', hex: '#F4519B' },
            { name: 'Verde Coqueiro', hex: '#167A4B' },
          ],
          fonts: [
            { name: 'Bricolage Grotesque', use: t('títulos', 'headings', '見出し') },
            { name: 'Plus Jakarta Sans', use: t('texto', 'body', '本文') },
            { name: 'JetBrains Mono', use: t('sistema e pílulas', 'UI and pills', 'UI・ラベル') },
          ],
        },
      },
      {
        id: 'grade',
        type: 'carousel',
        title: t('A grade tá on', 'The schedule is out', 'タイムテーブル公開'),
        format: t(
          'Instagram · carrossel 4:5 · 5 slides',
          'Instagram · 4:5 carousel · 5 slides',
          'Instagram · 4:5 カルーセル · 5枚',
        ),
        ratio: '4 / 5',
        slides: slides('he4rt-conf', 'grade', [
          t('Capa: a grade tá on', 'Cover: the schedule is out', '表紙:タイムテーブル公開'),
          t('Programação de sexta', 'Friday schedule', '金曜日のプログラム'),
          t('Programação de sábado', 'Saturday schedule', '土曜日のプログラム'),
          t('Programação de domingo', 'Sunday schedule', '日曜日のプログラム'),
          t('Quem você quer ver ao vivo?', 'Who do you want to see live?', '誰に会いたい?'),
        ]),
      },
      {
        id: 'tipos',
        type: 'carousel',
        title: t(
          'Tipos de dev numa chácara',
          'Types of devs at a retreat',
          '別荘にいる開発者タイプ',
        ),
        format: t(
          'Instagram · carrossel 1:1 · 6 slides',
          'Instagram · 1:1 carousel · 6 slides',
          'Instagram · 1:1 カルーセル · 6枚',
        ),
        ratio: '1 / 1',
        slides: slides('he4rt-conf', 'tipos', [
          t('Capa: tipos de dev numa chácara', 'Cover: types of devs at a retreat', '表紙'),
          t('O do notebook', 'The one with the laptop', 'ノートPCの人'),
          t('O do churrasco', 'The barbecue one', 'バーベキューの人'),
          t('O da piscina', 'The pool one', 'プールの人'),
          t('O da fofoca técnica', 'The tech-gossip one', '技術ゴシップの人'),
          t('E você, qual deles é?', 'Which one are you?', 'あなたはどれ?'),
        ]),
      },
    ],
  },
  {
    id: 'he4rt-pub',
    poster: 'anuncio', // peça que vira a capa na estante de Projetos
    file: 'he4rt_pub',
    jp: '酒場',
    tone: { bg: '#141210', fg: '#f6c744' },
    title: 'He4rt Pub',
    summary: t(
      'O encontro presencial da comunidade num bar. O TBT relembra a 4ª edição com as fotos da noite e puxa conversa nos comentários; o anúncio chama pra 5ª.',
      "The community's in-person meetup at a bar. The throwback recaps the 4th edition with photos from the night and invites comments; the announcement calls people to the 5th.",
      'バーで開かれるコミュニティのオフ会。TBTは第4回の写真で振り返ってコメントを促し、告知は第5回への参加を呼びかけます。',
    ),
    client: CLIENT,
    year: YEAR,
    role: t('Copy e design', 'Copy and design', 'コピー・デザイン'),
    tools: 'Figma',
    pieces: [
      {
        id: 'tbt',
        type: 'carousel',
        title: t('TBT · 4ª edição', 'Throwback · 4th edition', 'TBT · 第4回'),
        format: t(
          'Instagram · carrossel 4:5 · 6 slides',
          'Instagram · 4:5 carousel · 6 slides',
          'Instagram · 4:5 カルーセル · 6枚',
        ),
        ratio: '4 / 5',
        slides: slides('he4rt-pub', 'tbt', [
          t(
            'Capa: TBT He4rt Pub, edição 04',
            'Cover: He4rt Pub throwback, edition 04',
            '表紙:He4rt Pub 第4回',
          ),
          t('Fotos da galera conversando', 'Photos of people chatting', '交流の写真'),
          t('Palestra com microfone', 'A talk with a microphone', 'マイクでのトーク'),
          t(
            'Bate-papo, network e comunidade',
            'Chats, networking and community',
            '交流とネットワーキング',
          ),
          t('Tá na memória?', 'Still on your mind?', '覚えてる?'),
          t(
            'Qual foi o seu momento favorito?',
            'What was your favorite moment?',
            '一番の思い出は?',
          ),
        ]),
      },
      {
        id: 'anuncio',
        type: 'carousel',
        title: t('Anúncio · 5ª edição', 'Announcement · 5th edition', '告知 · 第5回'),
        format: t('Instagram · post 4:5', 'Instagram · 4:5 post', 'Instagram · 4:5 投稿'),
        ratio: '4 / 5',
        slides: [
          {
            image: asset('he4rt-pub/anuncio'),
            thumb: asset('he4rt-pub/anuncio-thumb'),
            alt: t(
              'He4rt Pub 5ª edição: 31/10, 18h, na Cervejaria Rota 116, em Cachoeira Paulista',
              'He4rt Pub 5th edition: Oct 31, 6 pm, at Cervejaria Rota 116, Cachoeira Paulista',
              'He4rt Pub 第5回:10月31日18時、カショエイラ・パウリスタのCervejaria Rota 116',
            ),
          },
        ],
      },
    ],
  },
  {
    id: 'he4rt-ink',
    poster: 'docker', // peça que vira a capa na estante de Projetos
    file: 'he4rt_ink',
    jp: '墨',
    tone: { bg: '#2a2140', fg: '#cbb8ff' },
    title: 'he4rt ink',
    summary: t(
      'A plataforma de artigos técnicos da comunidade. O "Artigo da semana" vira um carrossel com as lições principais, quem escreveu e a chamada pro texto completo. Neste, o artigo é meu: Docker como ambiente de desenvolvimento reproduzível.',
      'The community\'s platform for technical articles. "Article of the week" turns a post into a carousel with the key lessons, the author and a link to the full text. This one is my own article: Docker as a reproducible dev environment.',
      'コミュニティの技術記事プラットフォーム。「今週の記事」は要点、著者、本文への誘導をカルーセルにまとめます。今回は私自身の記事、Dockerで再現可能な開発環境を作る話です。',
    ),
    client: CLIENT,
    year: YEAR,
    role: t('Copy e design', 'Copy and design', 'コピー・デザイン'),
    tools: TOOLS_WITH_MASCOT,
    note: MASCOT_NOTE,
    pieces: [
      {
        id: 'docker',
        type: 'carousel',
        title: t('Artigo da semana: Docker', 'Article of the week: Docker', '今週の記事:Docker'),
        format: t(
          'Instagram · carrossel 4:5 · 6 slides',
          'Instagram · 4:5 carousel · 6 slides',
          'Instagram · 4:5 カルーセル · 6枚',
        ),
        ratio: '4 / 5',
        slides: slides('he4rt-ink', 'docker', [
          t(
            'Capa: Docker, um ambiente de desenvolvimento reproduzível, por Amanda',
            'Cover: Docker, a reproducible development environment, by Amanda',
            '表紙:Docker、再現可能な開発環境(Amanda)',
          ),
          t('O ponto de partida', 'The starting point', '出発点'),
          t('Lição 1: investigue antes', 'Lesson 1: investigate first', '教訓1:まず調べる'),
          t(
            'Lição 2: olhe por trás do comando',
            'Lesson 2: look behind the command',
            '教訓2:コマンドの裏側を見る',
          ),
          t('Quem escreveu', 'Who wrote it', '著者'),
          t(
            'Leia o artigo completo no he4rt ink',
            'Read the full article on he4rt ink',
            'he4rt inkで全文を読む',
          ),
        ]),
      },
    ],
  },
];

// Capa de cada peça: a primeira miniatura do carrossel ou a do manual.
export const pieceCover = (piece) => piece.cover ?? piece.slides?.[0]?.thumb;

// Capa grande da marca na estante: primeiro slide da peça escolhida em `poster`.
export function brandPoster(brand) {
  const index = Math.max(
    0,
    brand.pieces.findIndex((piece) => piece.id === brand.poster),
  );
  const piece = brand.pieces[index];
  return {
    piece: index,
    src: piece.slides?.[0]?.image ?? piece.cover,
    ratio: piece.ratio ?? '4 / 5',
    format: piece.format,
  };
}
