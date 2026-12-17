import { useState } from 'react';
import { TbArrowRight } from 'react-icons/tb';
import * as Dialog from '@radix-ui/react-dialog';
import { useTranslation } from 'react-i18next';
import { marketingBrands, pieceCover } from '../../data/marketing';
import CarouselViewer from './CarouselViewer';
import IdentityBoard from './IdentityBoard';
import { useLocalize } from './localize';
import styles from './Marketing.module.css';

const FAN = [
  [-250, 40, -14],
  [-125, 10, -7],
  [0, 0, 0],
  [125, 10, 7],
  [250, 40, 14],
];

// Até 5 cartas pro leque, alternando entre as peças da marca pra que cada
// uma apareça: a capa de cada peça primeiro, depois os slides seguintes.
function fanCards(brand) {
  const lists = brand.pieces.map((piece, p) =>
    piece.type === 'identity'
      ? [{ piece: p, slide: 0, src: pieceCover(piece), alt: piece.title, ratio: '1 / 1' }]
      : piece.slides.map((slide, s) => ({
          piece: p,
          slide: s,
          src: slide.thumb,
          alt: slide.alt,
          ratio: piece.ratio,
        })),
  );
  const cards = [];
  for (let round = 0; cards.length < FAN.length; round++) {
    const before = cards.length;
    lists.forEach((list) => list[round] && cards.length < FAN.length && cards.push(list[round]));
    if (cards.length === before) break;
  }
  return cards;
}

function BrandInfo({ brand, piece }) {
  const { t } = useTranslation();
  const l = useLocalize();
  return (
    <div className={styles.info}>
      <p className={styles.info__summary}>{l(brand.summary)}</p>
      <dl className={styles.info__list}>
        <dt>{t('projects.marketing.client')}</dt>
        <dd>{l(brand.client)}</dd>
        <dt>{t('projects.marketing.year')}</dt>
        <dd>{brand.year}</dd>
        <dt>{t('projects.marketing.role')}</dt>
        <dd>{l(brand.role)}</dd>
        <dt>{t('projects.marketing.tools')}</dt>
        <dd>{l(brand.tools)}</dd>
        <dt>{t('projects.marketing.format')}</dt>
        <dd>{l(piece.format)}</dd>
      </dl>
      {brand.note && <p className={styles.info__note}>{l(brand.note)}</p>}
    </div>
  );
}

// Gaveta de pastas: cada pasta é uma marca; a ativa espalha as peças em
// leque, e clicar abre a marca num Dialog do Radix, já na peça clicada.
export default function MarketingDrawer() {
  const { t } = useTranslation();
  const l = useLocalize();
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(null);

  const brand = marketingBrands[active];
  const cards = fanCards(brand);
  const offset = Math.floor((FAN.length - cards.length) / 2);
  const piece = open && brand.pieces[open.piece];

  return (
    <div className={styles.drawer}>
      <p className={styles.drawer__intro}>{t('projects.marketing.intro')}</p>

      <Dialog.Root open={open !== null} onOpenChange={(isOpen) => !isOpen && setOpen(null)}>
        <div className={styles.fan} key={brand.id}>
          {cards.map((card, i) => {
            const [x, y, r] = FAN[i + offset];
            return (
              <button
                key={`${card.piece}-${card.slide}`}
                type="button"
                className={styles.fan__card}
                style={{
                  '--x': `${x}px`,
                  '--y': `${y}px`,
                  '--r': `${r}deg`,
                  '--i': i,
                  '--ratio': card.ratio,
                  zIndex: 10 - Math.abs(i + offset - 2),
                }}
                onClick={() => setOpen({ piece: card.piece, slide: card.slide })}
                aria-label={`${t('projects.marketing.openProject')}: ${brand.title} · ${l(card.alt)}`}
              >
                <img src={card.src} alt="" loading="lazy" decoding="async" />
              </button>
            );
          })}
        </div>

        <div className={styles.caption}>
          <p className={styles.caption__title}>{brand.title}</p>
          <Dialog.Trigger asChild>
            <button
              type="button"
              className="btn btn--solid"
              onClick={() => setOpen({ piece: 0, slide: 0 })}
            >
              <span className="btn__fill" />
              {t('projects.marketing.openProject')}
              <TbArrowRight aria-hidden="true" />
            </button>
          </Dialog.Trigger>
        </div>

        <Dialog.Portal>
          <Dialog.Overlay className={styles.overlay} />
          <Dialog.Content className={styles.dialog}>
            <header className={styles.dialog__head}>
              <div>
                <p className={`eyebrow ${styles.dialog__eyebrow}`}>
                  <span className="jp" lang="ja">
                    {brand.jp}
                  </span>
                  {brand.file}
                </p>
                <Dialog.Title className={styles.dialog__title}>{brand.title}</Dialog.Title>
              </div>
              <Dialog.Close asChild>
                <button
                  type="button"
                  className={styles.dialog__close}
                  aria-label={t('projects.marketing.close')}
                >
                  ✕
                </button>
              </Dialog.Close>
            </header>
            <Dialog.Description className="visually-hidden">{l(brand.summary)}</Dialog.Description>

            {brand.pieces.length > 1 && (
              <div
                className={styles.pieces}
                role="group"
                aria-label={t('projects.marketing.piecesAria')}
              >
                {brand.pieces.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    className={styles.piece}
                    aria-pressed={open?.piece === i}
                    onClick={() => setOpen({ piece: i, slide: 0 })}
                  >
                    <img src={pieceCover(p)} alt="" className={styles.piece__cover} />
                    {l(p.title)}
                  </button>
                ))}
              </div>
            )}

            {piece && (
              <div className={styles.body}>
                <BrandInfo brand={brand} piece={piece} />
                {piece.type === 'identity' ? (
                  <IdentityBoard piece={piece} brand={brand} />
                ) : (
                  <CarouselViewer key={piece.id} piece={piece} startAt={open.slide} />
                )}
              </div>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <ul className={styles.folders} aria-label={t('projects.marketing.drawerAria')}>
        {marketingBrands.map((b, i) => (
          <li key={b.id}>
            <button
              type="button"
              className={styles.folder}
              aria-pressed={i === active}
              aria-label={`${b.file} · ${b.title}`}
              onClick={() => setActive(i)}
              style={{
                '--front': b.tone.bg,
                '--fg': b.tone.fg,
                '--peek': `url(${pieceCover(b.pieces[0])})`,
              }}
            >
              <span className={styles.folder__tab} aria-hidden="true" />
              <span className={styles.folder__back} aria-hidden="true" />
              <span className={styles.folder__paper} aria-hidden="true" />
              <span className={styles.folder__front}>
                <span className="jp" lang="ja">
                  {b.jp}
                </span>
                <span className={styles.folder__file}>{b.file}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
