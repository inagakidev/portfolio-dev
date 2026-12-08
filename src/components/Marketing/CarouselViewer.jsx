import { useState } from 'react';
import { TbArrowLeft, TbArrowRight } from 'react-icons/tb';
import { useTranslation } from 'react-i18next';
import { TONES, useLocalize } from './localize';
import styles from './Marketing.module.css';

function Slide({ slide, index, total }) {
  const l = useLocalize();
  const tone = TONES[slide.tone] ?? TONES.paper;
  const label = l(slide.title);

  if (slide.image) {
    return <img className={styles.slide__img} src={slide.image} alt={label} />;
  }
  return (
    <div className={styles.slide__placeholder} style={{ background: tone.bg, color: tone.fg }}>
      <span className={styles.slide__count}>
        {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
      </span>
      <span className={styles.slide__title}>{label}</span>
    </div>
  );
}

// Visualizador de carrossel: slide grande com o "bloco" de papéis atrás,
// setas, miniaturas e setas do teclado.
export default function CarouselViewer({ project, startAt = 0 }) {
  const { t } = useTranslation();
  const l = useLocalize();
  const [index, setIndex] = useState(startAt);
  const total = project.slides.length;
  const go = (step) => setIndex((i) => (i + step + total) % total);

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') go(1);
    if (event.key === 'ArrowLeft') go(-1);
  };

  return (
    <div className={styles.carousel}>
      <div className={styles.info}>
        <p className={styles.info__summary}>{l(project.summary)}</p>
        <dl className={styles.info__list}>
          <dt>{t('projects.marketing.client')}</dt>
          <dd>{project.client}</dd>
          <dt>{t('projects.marketing.format')}</dt>
          <dd>{l(project.format)}</dd>
          <dt>{t('projects.marketing.role')}</dt>
          <dd>{l(project.role)}</dd>
        </dl>
        {project.result && (
          <p className={styles.result}>
            <span className={styles.result__value}>{project.result.value}</span>
            <span className={styles.result__label}>{l(project.result.label)}</span>
          </p>
        )}
      </div>

      <div
        className={styles.viewer}
        role="group"
        aria-roledescription="carousel"
        aria-label={t('projects.marketing.slidesAria')}
      >
        <div className={styles.viewer__row}>
          <button
            type="button"
            className={styles.arrowBtn}
            onClick={() => go(-1)}
            onKeyDown={onKeyDown}
            aria-label={t('projects.marketing.prev')}
          >
            <TbArrowLeft aria-hidden="true" />
          </button>
          <div className={styles.stack}>
            <span className={styles.stack__sheet} aria-hidden="true" />
            <span className={styles.stack__sheet} aria-hidden="true" />
            <div className={styles.slide} key={index}>
              <Slide slide={project.slides[index]} index={index} total={total} />
            </div>
          </div>
          <button
            type="button"
            className={`${styles.arrowBtn} ${styles['arrowBtn--solid']}`}
            onClick={() => go(1)}
            onKeyDown={onKeyDown}
            aria-label={t('projects.marketing.next')}
          >
            <TbArrowRight aria-hidden="true" />
          </button>
        </div>
        <p className="visually-hidden" aria-live="polite">
          {t('projects.marketing.slide', { num: index + 1, total })}
        </p>
        <ul className={styles.thumbs}>
          {project.slides.map((slide, i) => {
            const tone = TONES[slide.tone] ?? TONES.paper;
            return (
              <li key={i}>
                <button
                  type="button"
                  className={styles.thumb}
                  aria-current={i === index}
                  aria-label={t('projects.marketing.slide', { num: i + 1, total })}
                  onClick={() => setIndex(i)}
                  onKeyDown={onKeyDown}
                  style={
                    slide.image
                      ? { backgroundImage: `url(${slide.image})` }
                      : { background: tone.bg, color: tone.fg }
                  }
                >
                  {!slide.image && String(i + 1).padStart(2, '0')}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
