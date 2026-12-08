import { process } from '../../../data/scrapbook';
import styles from './panels.module.css';

function StepArrow() {
  return (
    <svg className={styles.step__arrow} viewBox="0 0 60 30" aria-hidden="true" focusable="false">
      <path d="M2 18 C 18 4 38 4 52 14 M44 6 L 54 15 L 42 20" />
    </svg>
  );
}

export default function ProcessPanel() {
  return (
    <div className={styles.panel}>
      <p className={styles.lead}>Do problema ao projeto, um passo de cada vez.</p>
      <ol className={styles.process}>
        {process.map(({ id, title, note }, i) => (
          <li key={id} className={styles.step} style={{ '--i': i }}>
            <span className={styles.step__num} aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className={styles.step__title}>{title}</h3>
            <p className={`${styles.hand} ${styles.step__note}`}>{note}</p>
            {i < process.length - 1 ? <StepArrow /> : null}
          </li>
        ))}
      </ol>
      <p className={`${styles.hand} ${styles.loop}`}>
        <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
          <path d="M32 20 A 12 12 0 1 1 26 9.6 M 27 3 L 27 11 L 19 11" />
        </svg>
        e o ciclo recomeça a cada projeto
      </p>
    </div>
  );
}
