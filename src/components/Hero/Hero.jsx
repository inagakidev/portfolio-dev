import { useEffect, useMemo, useRef, useState } from 'react';
import { TbArrowRight } from 'react-icons/tb';
import { useTranslation } from 'react-i18next';
import { profile } from '../../data/profile';
import CircleTransition from '../CircleTransition/CircleTransition';
import FallingPetals from '../Decorative/FallingPetals';
import styles from './Hero.module.css';

// Rascunho: ?hero=a|b|c liga cada ideia (podem ser combinadas: ?hero=abc).
const VARIANT = new URLSearchParams(window.location.search).get('hero') ?? '';
const ROLE_KEYS = ['dev', 'design', 'marketing'];

function RotatingRole() {
  const { t } = useTranslation();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const id = setInterval(() => setI((n) => (n + 1) % ROLE_KEYS.length), 2600);
    return () => clearInterval(id);
  }, []);
  return (
    <p className={styles.lead__role}>
      <span className="visually-hidden">
        {ROLE_KEYS.map((k) => t(`hero.roles.${k}`)).join(', ')}
      </span>
      <span className={styles.roll} aria-hidden="true">
        <span key={i} className={styles.roll__item}>
          {t(`hero.roles.${ROLE_KEYS[i]}`)}
        </span>
      </span>
    </p>
  );
}

function SplitName({ text }) {
  return (
    <span>
      {[...text].map((c, i) => (
        <span key={i} className={styles.char} style={{ '--i': i }}>
          {c}
        </span>
      ))}
    </span>
  );
}

export default function Hero({ onNavUpdate, onNavLeave }) {
  const { t } = useTranslation();
  const sectionRef = useRef(null);
  const nav = useMemo(
    () => ({ onUpdate: onNavUpdate, onLeave: onNavLeave, onLeaveBack: onNavLeave }),
    [onNavUpdate, onNavLeave],
  );

  // B: a cena acompanha o mouse em camadas (árvore pra um lado, foto pro outro).
  useEffect(() => {
    if (!VARIANT.includes('b')) return undefined;
    const el = sectionRef.current;
    const move = (e) => {
      el.style.setProperty('--mx', ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
      el.style.setProperty('--my', ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
    };
    window.addEventListener('pointermove', move);
    return () => window.removeEventListener('pointermove', move);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      className={styles.hero}
      aria-label={t('hero.coverAria')}
      data-hero-variant={VARIANT}
    >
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
            {VARIANT.includes('a') ? (
              <SplitName text={profile.name.first} />
            ) : (
              profile.name.first
            )}{' '}
          </span>
          <span className={styles.name__last} data-hero-fade data-hero-name="right">
            <span className={styles.name__text}>
              {VARIANT.includes('a') ? <SplitName text={profile.name.last} /> : profile.name.last}
              {VARIANT.includes('c') && (
                <span className={styles.hanko} aria-hidden="true" lang="ja">
                  稲垣
                </span>
              )}
            </span>
            <span className={`jp ${styles.name__kana}`} lang="ja" aria-hidden="true">
              {profile.kana.last}
            </span>
          </span>
        </h1>

        <div className={styles.lead} data-hero-fade>
          {VARIANT.includes('a') ? (
            <RotatingRole />
          ) : (
            <p className={styles.lead__role}>{t('hero.role')}</p>
          )}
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
