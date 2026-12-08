import { useTranslation } from 'react-i18next';
import { PiCode, PiFlask, PiMagnifyingGlass, PiPencilRuler, PiTarget } from 'react-icons/pi';
import { aboutProcess } from '../../../data/about';
import styles from './ProcessPanel.module.css';

const ICONS = {
  understand: PiTarget,
  research: PiMagnifyingGlass,
  plan: PiPencilRuler,
  build: PiCode,
  test: PiFlask,
};

export default function ProcessPanel() {
  const { t } = useTranslation();

  return (
    <div className={styles.cycle} style={{ '--steps': aboutProcess.length }}>
      <ol className={styles.process}>
        {aboutProcess.map((id, i) => {
          const Icon = ICONS[id];
          return (
            <li key={id} className={styles.step} style={{ '--i': i }}>
              <span className={styles.node} aria-hidden="true">
                {Icon && <Icon />}
              </span>
              <span className={styles.num} aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className={styles.title}>{t(`about.process.${id}`)}</h3>
            </li>
          );
        })}
      </ol>
      <span className={styles.loop} aria-hidden="true" />
      <p className={styles.note}>
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <path d="M32 20 A 12 12 0 1 1 26 9.6 M 27 3 L 27 11 L 19 11" />
        </svg>
        {t('about.processNote')}
      </p>
    </div>
  );
}
