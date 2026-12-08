import { useTranslation } from 'react-i18next';
import { aboutJourney, aboutJourneyNow } from '../../../data/about';
import styles from './JourneyPanel.module.css';

const nowIndex = aboutJourney.indexOf(aboutJourneyNow);

// Quanto do trilho até a próxima etapa já está preenchido.
const FILL = { done: 1, current: 0.45, next: 0 };

function statusOf(i) {
  if (i < nowIndex) return 'done';
  return i === nowIndex ? 'current' : 'next';
}

export default function JourneyPanel() {
  const { t } = useTranslation();

  return (
    <ol className={styles.journey}>
      {aboutJourney.map((id, i) => {
        const status = statusOf(i);
        return (
          <li
            key={id}
            className={styles.stop}
            data-status={status}
            aria-current={status === 'current' ? 'step' : undefined}
            style={{ '--i': i, '--fill': FILL[status] }}
          >
            <div className={styles.track} aria-hidden="true">
              <span className={styles.marker}>
                {status === 'done' ? (
                  <svg viewBox="0 0 16 16" className={styles.check}>
                    <path d="M3.5 8.5l3 3 6-7" />
                  </svg>
                ) : (
                  <span className={styles.marker__num}>{i + 1}</span>
                )}
              </span>
              {status === 'current' && <span className={styles.now}>{t('about.journeyNow')}</span>}
              {i < aboutJourney.length - 1 && (
                <span className={styles.bar}>
                  <span className={styles.fill} />
                </span>
              )}
            </div>
            <h3 className={styles.title}>{t(`about.journey.${id}.title`)}</h3>
            <p className={styles.text}>{t(`about.journey.${id}.text`)}</p>
          </li>
        );
      })}
    </ol>
  );
}
