import { useRef } from 'react';
import { useTranslation, Trans } from 'react-i18next';
import { profile } from '../../data/profile';
import { stack } from '../../data/stack';
import { initAboutAnimations } from '../../animations/sectionAnimations';
import { useAnimation } from '../../hooks/useAnimation';
import ResponsiveImage from '../ui/ResponsiveImage';
import SectionHead from '../ui/SectionHead';
import styles from './About.module.css';

function Equation() {
  const { t } = useTranslation();
  const parts = ['design', 'strategy', 'code'];

  return (
    <p className={styles.equation} role="img" aria-label={t('about.equationAria')} data-anim="para">
      {parts.map((part, i) => (
        <span key={part} className={styles.equation__group} aria-hidden="true">
          {i > 0 && <span className={styles.equation__op}>+</span>}
          <span className={styles.equation__term}>{t(`about.equation.${part}`)}</span>
        </span>
      ))}
      <span className={styles.equation__op} aria-hidden="true">
        =
      </span>
      <span className={styles.equation__result} aria-hidden="true">
        <span className="jp" lang="ja">
          意味
        </span>
        {t('about.equation.result')}
      </span>
    </p>
  );
}

function Tools() {
  const { t } = useTranslation();

  return (
    <div className={styles.tools} data-anim="tools">
      <h3 className={styles.tools__title}>
        <span className="jp" lang="ja">
          道具
        </span>
        {t('about.toolsTitle')}
      </h3>
      <div className={styles.tools__groups}>
        {stack.groups.map((group, i) => (
          <div key={group.id} className={styles.tools__group}>
            <p className={styles.tools__label}>
              <span className={styles.tools__num}>{String(i + 1).padStart(2, '0')}</span>
              {t(`stack.groups.${group.id}`)}
            </p>
            <ul className={styles.tools__list}>
              {group.tools.map(({ name, Icon, color }) => (
                <li
                  key={name}
                  className={styles.tool}
                  style={{ '--brand': color }}
                  data-anim="tool"
                >
                  <Icon className={styles.tool__icon} aria-hidden="true" />
                  <span className={styles.tool__name}>{name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function About() {
  const { t } = useTranslation();
  const ref = useRef(null);
  useAnimation(ref, initAboutAnimations);

  const [intro] = t('about.paragraphs', { returnObjects: true });
  const approach = t('about.approach', { returnObjects: true });

  return (
    <section ref={ref} id="about" className={`section ${styles.about}`}>
      <div className="section__inner">
        <div className={styles.top}>
          <div className={styles.text}>
            <SectionHead id="about" />

            <h2 className={`section-heading ${styles.heading}`}>
              <span data-anim="heading">
                <Trans i18nKey="about.h1a" components={{ em: <em /> }} />
              </span>
              <span data-anim="heading">
                <Trans i18nKey="about.h1b" components={{ em: <em /> }} />
              </span>
            </h2>

            <p className={styles.para} data-anim="para">
              {intro}
            </p>

            <Equation />

            <blockquote className={styles.quote} data-anim="para">
              <p>“{t('about.quote')}”</p>
              <cite className={styles.hand}>— {profile.name.first}</cite>
            </blockquote>
          </div>

          <div className={styles.board}>
            <p className={`${styles.hand} ${styles.me}`} aria-hidden="true">
              {t('about.me')}
            </p>
            <svg className={styles.arrow} viewBox="0 0 64 56" aria-hidden="true">
              <path d="M6 6 C 18 28, 36 42, 56 46 M44 36 L56 46 L42 52" />
            </svg>

            <figure className={styles.polaroid} data-anim="pin">
              <span className={styles.tape} aria-hidden="true" />
              <div className={styles.polaroid__photo}>
                <ResponsiveImage
                  image={profile.portrait}
                  alt={t('about.portraitAlt')}
                  className={styles.polaroid__img}
                  sizes="(max-width: 720px) 70vw, 300px"
                />
              </div>
              <figcaption className={styles.hand}>{t('about.caption')}</figcaption>
            </figure>

            <span className={styles.hanko} aria-hidden="true" data-anim="pin">
              <span className="jp" lang="ja">
                愛
              </span>
            </span>

            <div className={styles.postit} data-anim="pin">
              <p className={styles.postit__title}>{t('about.approachTitle')}:</p>
              <ul className={styles.postit__list}>
                {approach.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <p className={`jp ${styles.vertical}`} lang="ja" aria-hidden="true">
              私について
            </p>
          </div>
        </div>

        <Tools />
      </div>
    </section>
  );
}
