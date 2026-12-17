import { useState } from 'react';
import { TbArrowLeft, TbArrowRight } from 'react-icons/tb';
import { useTranslation } from 'react-i18next';
import { useLocalize } from './localize';
import styles from './Marketing.module.css';

// Visualizador de carrossel: slide grande com o "bloco" de papéis atrás,
// setas, miniaturas e setas do teclado. Um post único mostra só a imagem.
export default function CarouselViewer({ piece, startAt = 0 }) {
  const { t } = useTranslation();
  const l = useLocalize();
  const [index, setIndex] = useState(startAt);
  const total = piece.slides.length;
  const single = total === 1;
  const go = (step) => setIndex((i) => (i + step + total) % total);
  const slide = piece.slides[index];

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') go(1);
    if (event.key === 'ArrowLeft') go(-1);
  };

  return (
    <div
      className={styles.viewer}
      style={{ '--ratio': piece.ratio }}
      role="group"
      aria-roledescription={single ? undefined : 'carousel'}
      aria-label={single ? l(piece.title) : t('projects.marketing.slidesAria')}
    >
      <div className={styles.viewer__row}>
        {!single && (
          <button
            type="button"
            className={styles.arrowBtn}
            onClick={() => go(-1)}
            onKeyDown={onKeyDown}
            aria-label={t('projects.marketing.prev')}
          >
            <TbArrowLeft aria-hidden="true" />
          </button>
        )}
        <div className={styles.stack}>
          <span className={styles.stack__sheet} aria-hidden="true" />
          <span className={styles.stack__sheet} aria-hidden="true" />
          <div className={styles.slide} key={index}>
            <img
              className={styles.slide__img}
              src={slide.image}
              alt={l(slide.alt)}
              decoding="async"
            />
          </div>
        </div>
        {!single && (
          <button
            type="button"
            className={`${styles.arrowBtn} ${styles['arrowBtn--solid']}`}
            onClick={() => go(1)}
            onKeyDown={onKeyDown}
            aria-label={t('projects.marketing.next')}
          >
            <TbArrowRight aria-hidden="true" />
          </button>
        )}
      </div>
      {!single && (
        <>
          <p className="visually-hidden" aria-live="polite">
            {t('projects.marketing.slide', { num: index + 1, total })}
          </p>
          <ul className={styles.thumbs}>
            {piece.slides.map((s, i) => (
              <li key={s.image}>
                <button
                  type="button"
                  className={styles.thumb}
                  aria-current={i === index}
                  aria-label={t('projects.marketing.slide', { num: i + 1, total })}
                  onClick={() => setIndex(i)}
                  onKeyDown={onKeyDown}
                  style={{ backgroundImage: `url(${s.thumb})` }}
                />
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
