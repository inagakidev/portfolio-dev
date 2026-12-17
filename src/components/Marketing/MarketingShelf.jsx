import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Trans, useTranslation } from 'react-i18next';
import { TbArrowUpRight } from 'react-icons/tb';
import { brandPoster, marketingBrands, pieceCover } from '../../data/marketing';
import CarouselViewer from './CarouselViewer';
import IdentityBoard from './IdentityBoard';
import { useLocalize } from './localize';
import styles from './Marketing.module.css';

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

// Estante de marketing: uma capa por marca, em alturas diferentes. Clicar
// abre a marca num Dialog do Radix, já na peça da capa.
export default function MarketingShelf() {
  const { t } = useTranslation();
  const l = useLocalize();
  const [open, setOpen] = useState(null); // { brand, piece, slide }

  const brand = open && marketingBrands[open.brand];
  const piece = brand && brand.pieces[open.piece];

  return (
    <div className={`grid ${styles.shelf}`}>
      <header className={styles.shelf__head}>
        <p className="label">{t('projects.marketing.kicker')}</p>
        <h3 className={styles.shelf__title} data-reveal="lines">
          <span className="line-mask">
            <span>
              <Trans i18nKey="projects.marketing.title" />
            </span>
          </span>
        </h3>
        <p className="muted">{t('projects.marketing.intro')}</p>
      </header>

      <Dialog.Root open={open !== null} onOpenChange={(isOpen) => !isOpen && setOpen(null)}>
        <ul className={styles.posters}>
          {marketingBrands.map((b, i) => {
            const poster = brandPoster(b);
            return (
              <li key={b.id} className={styles.poster} data-reveal="fade">
                <button
                  type="button"
                  className={styles.poster__btn}
                  onClick={() => setOpen({ brand: i, piece: poster.piece, slide: 0 })}
                  aria-label={`${t('projects.marketing.openProject')}: ${b.title}`}
                >
                  <span className={styles.poster__frame} style={{ '--ratio': poster.ratio }}>
                    <img src={poster.src} alt="" loading="lazy" decoding="async" />
                    <span className={styles.poster__open} aria-hidden="true">
                      {t('projects.marketing.openProject')}
                      <TbArrowUpRight />
                    </span>
                  </span>
                  <span className={styles.poster__caption}>
                    <span className={styles.poster__name}>{b.title}</span>
                    <span className="label">{l(b.role)}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        <Dialog.Portal>
          <Dialog.Overlay className={styles.overlay} />
          {brand && (
            <Dialog.Content className={styles.dialog}>
              <header className={styles.dialog__head}>
                <div>
                  <p className={`label ${styles.dialog__eyebrow}`}>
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
                    {t('projects.marketing.close')}
                  </button>
                </Dialog.Close>
              </header>
              <Dialog.Description className="visually-hidden">
                {l(brand.summary)}
              </Dialog.Description>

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
                      aria-pressed={open.piece === i}
                      onClick={() => setOpen({ ...open, piece: i, slide: 0 })}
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
          )}
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
