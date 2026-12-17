import { useEffect, useMemo, useRef } from 'react';
import { TbArrowRight } from 'react-icons/tb';
import { useTranslation } from 'react-i18next';
import { profile } from '../../data/profile';
import CircleTransition from '../CircleTransition/CircleTransition';
import FallingPetals from '../Decorative/FallingPetals';
import styles from './Hero.module.css';

export default function Hero({ onNavUpdate, onNavLeave }) {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const nav = useMemo(
    () => ({ onUpdate: onNavUpdate, onLeave: onNavLeave, onLeaveBack: onNavLeave }),
    [onNavUpdate, onNavLeave],
  );

  // A cena acompanha o mouse em camadas: a árvore com o anel anda pra um lado
  // e a foto, dentro do anel, pro outro. Só com mouse e sem reduzir movimento;
  // o CSS lê --mx/--my (de -1 a 1) em CircleTransition.module.css.
  useEffect(() => {
    const query = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
    );
    if (!query.matches) return undefined;
    const el = sectionRef.current;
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
  }, []);

  return (
    <section ref={sectionRef} id="top" className={styles.hero} aria-label={t('hero.coverAria')}>
      <CircleTransition sectionRef={sectionRef} nav={nav}>
        <FallingPetals />

        <p className={`eyebrow ${styles.cover__kicker}`} data-hero-label>
          <span className="jp" lang="ja">
            {profile.roleJp}
          </span>
          {t('hero.kicker', { year: profile.year })}
        </p>

        <h1 className={styles.name}>
          <span className={styles.name__first} data-hero-fade data-hero-name="left">
            <span className={`jp ${styles.name__kana}`} lang="ja" aria-hidden="true">
              {profile.kana.first}
            </span>
            {profile.name.first}{' '}
          </span>
          <span className={styles.name__last} data-hero-fade data-hero-name="right">
            {profile.name.last}
            <span className={`jp ${styles.name__kana}`} lang="ja" aria-hidden="true">
              {profile.kana.last}
            </span>
          </span>
        </h1>

        <div className={styles.lead} data-hero-fade>
          <p className={styles.lead__role}>{t('hero.role')}</p>
          <p className={styles.lead__intro}>{t('hero.intro')}</p>
        </div>

        <div className={styles.action} data-hero-fade>
          <p className={styles.action__meta}>
            <span className={styles.action__dot} aria-hidden="true" />
            {t('hero.available')}
            <span aria-hidden="true">·</span>
            {t('hero.location')}
          </p>
          <div className={styles.action__cta}>
            <a href="#projects" className="btn btn--solid">
              <span className="btn__fill" />
              {t('hero.viewWork')}
              <TbArrowRight aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn--outline">
              <span className="btn__fill" />
              {t('hero.contact')}
            </a>
          </div>
        </div>

        <p className={`jp ${styles.vertical}`} lang="ja" aria-hidden="true" data-hero-label>
          私はアマンダです
        </p>

        <div className={styles.scrollHint} data-hero-label>
          <span className="eyebrow">{t('hero.scroll')}</span>
          <span className={styles.scrollHint__line} aria-hidden="true" />
        </div>
      </CircleTransition>
    </section>
  );
}
