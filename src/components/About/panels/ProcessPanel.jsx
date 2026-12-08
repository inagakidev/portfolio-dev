import { useTranslation } from 'react-i18next';
import { aboutProcess } from '../../../data/about';
import styles from './panels.module.css';

export default function ProcessPanel() {
  const { t } = useTranslation();

  return (
    <>
      <ol className={styles.process}>
        {aboutProcess.map((id, i) => (
          <li key={id} className={styles.step} style={{ '--i': i }}>
            <span className={styles.num} aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className={styles.step__title}>{t(`about.process.${id}`)}</h3>
            {i < aboutProcess.length - 1 ? (
              <svg className={styles.step__arrow} viewBox="0 0 60 30" aria-hidden="true">
                <path d="M2 18 C 18 4 38 4 52 14 M44 6 L 54 15 L 42 20" />
              </svg>
            ) : null}
          </li>
        ))}
      </ol>
      <p className={`${styles.hand} ${styles.loop}`}>
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M32 20 A 12 12 0 1 1 26 9.6 M 27 3 L 27 11 L 19 11" />
        </svg>
        {t('about.processNote')}
      </p>
    </>
  );
}
