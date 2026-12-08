import { aboutSkills } from '../../../data/about';
import styles from './SkillsPanel.module.css';

export default function SkillsPanel() {
  return (
    <ul className={styles.grid}>
      {aboutSkills.map(({ id, name, Icon }, i) => (
        <li key={id} className={styles.skill} style={{ '--i': i }}>
          <span className={styles.badge} aria-hidden="true">
            <Icon className={styles.icon} />
          </span>
          <span className={styles.name}>{name}</span>
        </li>
      ))}
    </ul>
  );
}
