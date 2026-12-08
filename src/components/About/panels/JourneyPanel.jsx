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

export default function JourneyPanel({ variant = 'steps' }) {
  const { t } = useTranslation();

  return (
    <ol className={styles.journey} data-variant={variant}>
      {aboutJourney.map((id, i) => {
        const status = statusOf(i);
        const number = String(i + 1).padStart(2, '0');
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
              <span className={styles.bar}>
                <span className={styles.fill} />
              </span>
            </div>
            <span className={styles.num} aria-hidden="true">
              {number}
            </span>
            <h3 className={styles.title}>{t(`about.journey.${id}.title`)}</h3>
            <p className={styles.text}>{t(`about.journey.${id}.text`)}</p>
          </li>
        );
      })}
    </ol>
  );
}
