import { useRef } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { aboutStudying, stackGroups } from '../../data/about';
import { initReveal } from '../../animations/reveal';
import { useAnimation } from '../../hooks/useAnimation';
import SectionHead from '../ui/SectionHead';
import styles from './Stack.module.css';

const pad = (n) => String(n).padStart(2, '0');

export default function Stack() {
  const { t } = useTranslation();
  const ref = useRef(null);
  useAnimation(ref, initReveal);

  return (
    <section ref={ref} id="stack" className={`section ${styles.stack}`}>
      <div className="wrap">
        <SectionHead id="stack" />

        <div className="grid">
          <div className={styles.head}>
            <h2 className="h2" data-reveal="lines">
              <span className="line-mask">
                <span>
                  <Trans i18nKey="stack.h2a" />
                </span>
              </span>
              <span className="line-mask">
                <span>
                  <Trans i18nKey="stack.h2b" components={{ em: <em /> }} />
                </span>
              </span>
            </h2>
            <p className="muted" data-reveal="fade">
              {t('stack.intro')}
            </p>
          </div>

          <div className={styles.groups}>
            {stackGroups.map((group, i) => (
              <div key={group.id} className={styles.group} data-reveal="fade">
                <h3 className={styles.group__head}>
                  <span className="label">{pad(i + 1)}</span>
                  <span className="label label--ink">{t(`stack.groups.${group.id}`)}</span>
                  <span className="label">({group.items.length})</span>
                </h3>
                <ul className={styles.items}>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={`grid ${styles.studying}`}>
          <div className={styles.studying__head}>
            <h3 className="label label--ink">{t('about.folders.studying.title')}</h3>
            <p className="muted">{t('about.folders.studying.desc')}</p>
          </div>
          <ol className={styles.studying__list} data-reveal="stagger">
            {aboutStudying.map((id, i) => (
              <li key={id}>
                <span className="label">{pad(i + 1)}</span>
                <p className={styles.studying__name}>{t(`about.studying.${id}.name`)}</p>
                <p className="muted">{t(`about.studying.${id}.text`)}</p>
              </li>
            ))}
          </ol>
          <p className={`label ${styles.studying__more}`}>{t('about.studyingMore')}</p>
        </div>
      </div>
    </section>
  );
}
