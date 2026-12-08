import { exploring, studying } from '../../../data/scrapbook';
import styles from './panels.module.css';

export default function StudyingPanel() {
  return (
    <div className={styles.panel}>
      <p className={styles.lead}>Minha mesa de estudos agora: o que está aberto e anotado.</p>
      <div className={styles.board}>
        <ul className={styles.pins}>
          {studying.map(({ id, name, Icon, text }, i) => (
            <li key={id} className={styles.pin} style={{ '--i': i }}>
              <span className={styles.pin__head} aria-hidden="true" />
              <Icon className={styles.pin__icon} aria-hidden="true" />
              <h3 className={styles.pin__name}>{name}</h3>
              <p className={styles.pin__text}>{text}</p>
            </li>
          ))}
        </ul>
        <div className={styles.notepad}>
          <h3 className={`${styles.hand} ${styles.notepad__title}`}>
            outros assuntos em exploração
          </h3>
          <ul className={styles.notepad__list}>
            {exploring.map((item, i) => (
              // Itens podem se repetir enquanto forem espaços reservados.
              // eslint-disable-next-line react/no-array-index-key
              <li key={i} className={styles.slot}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
