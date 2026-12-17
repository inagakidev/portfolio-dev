import { useEffect, useMemo, useRef } from 'react';
import { TbArrowRight } from 'react-icons/tb';
import { useTranslation } from 'react-i18next';
import { profile } from '../../data/profile';
import FallingPetals from '../../components/Decorative/FallingPetals';
import CircleTransition from './CircleTransition';
import styles from './Hero.module.css';

// Mesma cena (ensō, foto no anel, pétalas, disco que vira capítulo) e mesmo
// texto. O que muda é a hierarquia: o nome manda, o resto se agrupa em dois
// blocos, e o vermelho fica para o sobrenome, o disco e o botão principal.
// variant "a": composição original refinada (cena à esquerda, texto à direita).
// variant "b": cena à direita e o nome em escala grande passando por trás da árvore.
export default function Hero({ variant = 'a', onNavUpdate, onNavLeave }) {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const nav = useMemo(
    () => ({ onUpdate: onNavUpdate, onLeave: onNavLeave, onLeaveBack: onNavLeave }),
    [onNavUpdate, onNavLeave],
  );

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
    <section
      ref={sectionRef}
      id="top"
      className={styles.hero}
      data-variant={variant}
      aria-label={t('hero.coverAria')}
    >
      <CircleTransition sectionRef={sectionRef} nav={nav} variant={variant}>
        <FallingPetals />

        <p className={`eyebrow ${styles.kicker}`} data-hero-label>
          <span className="jp" lang="ja">
            {profile.roleJp}
          </span>
          {t('hero.kicker', { year: profile.year })}
        </p>

        <h1 className={styles.name} data-hero-fade>
          <span className={styles.line}>
            <span className={styles.first} data-hero-line>
              {profile.name.first}{' '}
            </span>
          </span>
          <span className={styles.line}>
            <span className={styles.last} data-hero-line>
              {profile.name.last}
            </span>
          </span>
        </h1>
        <p className={`jp ${styles.kana}`} lang="ja" aria-hidden="true" data-hero-label>
          {profile.kana.first}・{profile.kana.last}
        </p>

        <div className={styles.lead} data-hero-fade>
          <p className={styles.role}>{t('hero.role')}</p>
          <p className={styles.intro}>{t('hero.intro')}</p>
        </div>

        <div className={styles.action} data-hero-fade>
          <div className={styles.cta}>
            <a href="#projects" className="btn btn--solid">
              <span className="btn__fill" />
              {t('hero.viewWork')}
              <TbArrowRight aria-hidden="true" />
            </a>
            <a href="#contact" className={`btn btn--ghost ${styles.ghost}`}>
              {t('hero.contact')}
            </a>
          </div>
          <p className={styles.meta}>
            <span className={styles.dot} aria-hidden="true" />
            {t('hero.available')}
            <span aria-hidden="true">·</span>
            {t('hero.location')}
          </p>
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
