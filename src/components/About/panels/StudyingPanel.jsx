import { useTranslation } from 'react-i18next';
import { aboutStudying } from '../../../data/about';
import styles from './panels.module.css';

export default function StudyingPanel() {
  const { t } = useTranslation();

  return (
    <>
      <ul className={styles.pins}>
        {aboutStudying.map(({ id, Icon }, i) => (
          <li key={id} className={styles.pin} style={{ '--i': i }}>
            <span className={styles.pin__head} aria-hidden="true" />
            <Icon className={styles.pin__icon} aria-hidden="true" />
            <h3 className={styles.pin__name}>{t(`about.studying.${id}.name`)}</h3>
            <p className={styles.pin__text}>{t(`about.studying.${id}.text`)}</p>
          </li>
        ))}
      </ul>
      <p className={`${styles.hand} ${styles.more}`}>{t('about.studyingMore')}</p>
    </>
  );
}
