import { useTranslation } from 'react-i18next';
import { aboutJourney } from '../../../data/about';
import styles from './panels.module.css';

export default function JourneyPanel() {
  const { t } = useTranslation();

  return (
    <ol className={styles.timeline}>
      {aboutJourney.map((id, i) => (
        <li
          key={id}
          className={styles.stop}
          style={{ '--i': i }}
          data-next={id === 'next' || undefined}
        >
          <span className={styles.stop__dot} aria-hidden="true" />
          <span className={styles.num} aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
          <h3 className={styles.stop__title}>{t(`about.journey.${id}.title`)}</h3>
          <p className={styles.stop__text}>{t(`about.journey.${id}.text`)}</p>
        </li>
      ))}
    </ol>
  );
}
