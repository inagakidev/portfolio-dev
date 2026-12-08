import { useTranslation } from 'react-i18next';
import { aboutSkills } from '../../../data/about';
import styles from './SkillsPanel.module.css';

export default function SkillsPanel() {
  const { t } = useTranslation();

  return (
    <ul className={styles.list}>
      {aboutSkills.map(({ id, name, Icon }, i) => (
        <li key={id} className={styles.row} style={{ '--i': i }}>
          <span className={styles.num} aria-hidden="true">
            {String(i + 1).padStart(2, '0')}
          </span>
          <Icon className={styles.icon} aria-hidden="true" />
          <h3 className={styles.name}>{name}</h3>
          <p className={styles.desc}>{t(`about.skills.${id}`)}</p>
        </li>
      ))}
    </ul>
  );
}
