import { journey } from '../../../data/scrapbook';
import styles from './panels.module.css';

export default function JourneyPanel() {
  return (
    <div className={styles.panel}>
      <p className={styles.lead}>Um caminho que começou longe do código e foi se encontrando.</p>
      <ol className={styles.timeline}>
        {journey.map(({ id, when, title, text, note }, i) => (
          <li
            key={id}
            className={styles.stop}
            style={{ '--i': i }}
            data-last={id === 'next' || undefined}
          >
            <span className={styles.stop__dot} aria-hidden="true" />
            <span className={styles.stop__when}>{when}</span>
            <h3 className={styles.stop__title}>{title}</h3>
            <p className={styles.stop__text}>{text}</p>
            <p className={`${styles.hand} ${styles.stop__note}`}>{note}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
