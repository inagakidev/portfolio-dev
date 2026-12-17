import { useRef } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { aboutJourney, aboutJourneyNow, aboutProcess } from '../../data/about';
import { ensoImage } from '../../data/images';
import { initReveal } from '../../animations/reveal';
import { useAnimation } from '../../hooks/useAnimation';
import ResponsiveImage from '../ui/ResponsiveImage';
import SectionHead from '../ui/SectionHead';
import GithubContributions from './GithubContributions';
import styles from './About.module.css';

const nowIndex = aboutJourney.indexOf(aboutJourneyNow);

export default function About() {
  const { t } = useTranslation();
  const ref = useRef(null);
  useAnimation(ref, initReveal);

  return (
    <section ref={ref} id="about" className="section">
      <div className="wrap">
        <SectionHead id="about" />

        <div className={`grid ${styles.spread}`}>
          <div className={styles.text}>
            <h2 className="h2" data-reveal="lines">
              <span className="line-mask">
                <span>
                  <Trans i18nKey="about.h1a" />
                </span>
              </span>
              <span className="line-mask">
                <span>
                  <Trans i18nKey="about.h1b" components={{ em: <em /> }} />
                </span>
              </span>
            </h2>

            <p className={`lead ${styles.intro}`} data-reveal="fade">
              <Trans i18nKey="about.intro" components={{ b: <b /> }} />
            </p>

            <div className={styles.block}>
              <h3 className="label label--ink">{t('about.folders.journey.title')}</h3>
              <ol className={styles.journey} data-reveal="stagger">
                {aboutJourney.map((id, i) => (
                  <li
                    key={id}
                    className={styles.step}
                    data-state={i < nowIndex ? 'done' : i === nowIndex ? 'now' : 'next'}
                  >
                    <span className={styles.step__num}>{String(i + 1).padStart(2, '0')}</span>
                    <div>
                      <p className={styles.step__title}>
                        {t(`about.journey.${id}.title`)}
                        {i === nowIndex && (
                          <span className={styles.now}>
                            <span className="status-dot" aria-hidden="true" />
                            {t('about.journeyNow')}
                          </span>
                        )}
                      </p>
                      <p className={styles.step__text}>{t(`about.journey.${id}.text`)}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <figure className={styles.figure}>
            <div className={styles.frame} data-reveal="image">
              <ResponsiveImage
                image={ensoImage}
                alt={t('about.illustrationAlt')}
                className={styles.frame__img}
                sizes="(max-width: 900px) 90vw, 36vw"
              />
            </div>
            <figcaption className={styles.caption}>
              <span className="label label--ink">Fig. 02</span>
              <span className="label">{t('about.illustration')}</span>
            </figcaption>
          </figure>
        </div>

        <div className={`grid ${styles.process}`}>
          <div className={styles.process__head}>
            <h3 className="label label--ink">{t('about.folders.process.title')}</h3>
            <p className="muted">{t('about.folders.process.desc')}</p>
          </div>
          <ol className={styles.process__list} data-reveal="stagger">
            {aboutProcess.map((id, i) => (
              <li key={id}>
                <span className={styles.step__num}>{String(i + 1).padStart(2, '0')}</span>
                <span className={styles.process__name}>{t(`about.process.${id}`)}</span>
              </li>
            ))}
          </ol>
          <p className={`label ${styles.process__note}`}>
            <span aria-hidden="true">↺ </span>
            {t('about.processNote')}
          </p>
        </div>

        <div data-reveal="fade">
          <GithubContributions />
        </div>
      </div>
    </section>
  );
}
