import { skills } from '../../../data/scrapbook';
import styles from './panels.module.css';

export default function SkillsPanel() {
  return (
    <div className={styles.panel}>
      <p className={styles.lead}>
        O que uso para tirar ideias do papel. Cada ficha guarda para que serve a ferramenta e onde
        ela já apareceu.
      </p>
      <ul className={styles.skills}>
        {skills.map(({ id, name, Icon, text, projects }, i) => (
          <li key={id} className={styles.skill} style={{ '--i': i }}>
            <span className={styles.skill__head}>
              <Icon className={styles.skill__icon} aria-hidden="true" />
              <h3 className={styles.skill__name}>{name}</h3>
            </span>
            <p className={styles.skill__text}>{text}</p>
            <p className={styles.skill__projects}>
              <span className={styles.hand}>usado em:</span>{' '}
              {projects.length ? (
                projects.map((title) => (
                  <span key={title} className={styles.chip}>
                    {title}
                  </span>
                ))
              ) : (
                <span className={styles.slot}>[relacionar projeto]</span>
              )}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
