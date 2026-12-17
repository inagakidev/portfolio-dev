import { useEffect, useRef } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { TbArrowDown, TbArrowRight } from 'react-icons/tb';
import { profile } from '../../data/profile';
import { initHeroReveal } from '../../animations/reveal';
import { useAnimation } from '../../hooks/useAnimation';
import ResponsiveImage from '../ui/ResponsiveImage';
import styles from './Hero.module.css';

// Retrato e sol se afastam um do outro conforme o mouse (só com mouse fino e
// sem redução de movimento). O CSS lê --mx/--my, de -1 a 1.
function usePointerDepth(ref) {
  useEffect(() => {
    const query = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    if (!query.matches) return undefined;
    const el = ref.current;
    let frame = 0;
    const move = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--mx', ((event.clientX / window.innerWidth) * 2 - 1).toFixed(3));
        el.style.setProperty('--my', ((event.clientY / window.innerHeight) * 2 - 1).toFixed(3));
      });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
    };
  }, [ref]);
}

export default function Hero() {
  const { t } = useTranslation();
  const ref = useRef(null);
  useAnimation(ref, initHeroReveal);
  usePointerDepth(ref);

  return (
    <section ref={ref} id="top" className={styles.hero} aria-label={t('hero.coverAria')}>
      <div className={`wrap grid ${styles.spread}`}>
        <figure className={styles.plate} data-hero="plate">
          {/* Caixa com a proporção da foto (2:3), apoiada embaixo: o sol fica
              sempre atrás da cabeça, qualquer que seja o tamanho do quadro. */}
          <span className={styles.stage}>
            <span className={styles.box}>
              <span className={styles.sunDepth} aria-hidden="true">
                <span className={styles.sun} data-hero="sun" />
              </span>
              <span className={styles.portraitDepth}>
                <span className={styles.portrait} data-hero="portrait">
                  <ResponsiveImage
                    image={profile.portrait}
                    alt={t('about.portraitAlt')}
                    className={styles.portrait__img}
                    sizes="(max-width: 900px) 92vw, 40vw"
                    loading="eager"
                    fetchPriority="high"
                  />
                </span>
              </span>
            </span>
          </span>
          <figcaption className={styles.plate__caption}>
            <span className="label label--ink">{t('hero.location')}</span>
            <span className="label label--ink">{profile.year}</span>
          </figcaption>
        </figure>

        <p className={`jp ${styles.tate}`} lang="ja" aria-hidden="true" data-hero="fade">
          {profile.kana.first}・{profile.kana.last}
          <span>{profile.roleJp}</span>
        </p>

        <div className={styles.index} data-hero="rule">
          <span className="label label--ink">{t('hero.kicker', { year: profile.year })}</span>
          <span className="label">{t('hero.pillars')}</span>
        </div>

        <div className={styles.title}>
          <h1 className={`display ${styles.name}`} data-hero="name">
            <span className="line-mask">
              <span>{profile.name.first}</span>
            </span>
            <span className="line-mask">
              <span>{profile.name.last}</span>
            </span>
          </h1>
          <p className={`lead ${styles.statement}`} data-hero="fade">
            <Trans i18nKey="hero.statement" components={{ b: <b /> }} />
          </p>
        </div>

        <div className={styles.foot}>
          <p className={styles.intro} data-hero="fade">
            {t('hero.intro')}
          </p>
          <ul className={styles.facts} data-hero="fade">
            <li className="label label--ink">{t('hero.role')}</li>
            <li className="label">
              <span className="status-dot" aria-hidden="true" />
              {t('hero.available')}
            </li>
          </ul>
          <div className={styles.cta} data-hero="fade">
            <a href="#projects" className="link">
              {t('hero.viewWork')}
              <TbArrowDown aria-hidden="true" />
            </a>
            <a href="#contact" className="link">
              {t('hero.contact')}
              <TbArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
