import { useTranslation } from 'react-i18next';
import { aboutSkills } from '../../../data/about';
import styles from './panels.module.css';

export default function SkillsPanel() {
  const { t } = useTranslation();

  return (
    <ul className={styles.skills}>
      {aboutSkills.map(({ id, name, Icon, projects }, i) => (
        <li key={id} className={styles.skill} style={{ '--i': i }}>
          <Icon className={styles.skill__icon} aria-hidden="true" />
          <div>
            <h3 className={styles.skill__name}>{name}</h3>
            <p className={styles.skill__text}>{t(`about.skills.${id}`)}</p>
            {projects.length ? (
              <p className={styles.skill__used}>
                <span className={styles.hand}>{t('about.usedIn')}</span> {projects.join(', ')}
              </p>
            ) : null}
          </div>
        </li>
      ))}
    </ul>
  );
}
