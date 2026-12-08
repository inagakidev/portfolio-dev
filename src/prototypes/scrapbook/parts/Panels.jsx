import { journey, process, skills, studying, studyingMore } from '../content';
import { HandArrow, Sparkle, Tape } from './Decor';
import styles from './Panels.module.css';

// Fichas de skill: o que é e um espaço para ligar aos projetos.
export function SkillsPanel() {
  return (
    <div className={styles.panel}>
      <p className={styles.lead}>
        Ferramentas do dia a dia. <span className={styles.hand}>sem barrinha de nível ;)</span>
      </p>
      <ul className={styles.skills}>
        {skills.map(({ id, name, icon: Icon, text }, i) => (
          <li key={id} className={styles.card} style={{ '--tilt': `${i % 2 ? 1.2 : -1}deg` }}>
            <Tape className={styles.card__tape} />
            <span className={styles.card__head}>
              <Icon className={styles.card__icon} aria-hidden="true" />
              <span className={styles.card__name}>{name}</span>
            </span>
            <span className={styles.card__text}>{text}</span>
            <span className={styles.card__slot}>projetos: [a relacionar]</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

// Linha do tempo desenhada à mão; datas ficam como espaço reservado.
export function JourneyPanel() {
  return (
    <div className={styles.panel}>
      <p className={styles.lead}>
        Do marketing ao código. <span className={styles.hand}>cada capítulo somou</span>
      </p>
      <ol className={styles.journey}>
        {journey.map(({ id, title, text, when }, i) => (
          <li key={id} className={styles.stop}>
            <span className={styles.stop__stamp} aria-hidden="true">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className={styles.stop__when}>{when}</span>
            <span className={styles.stop__title}>{title}</span>
            <span className={styles.stop__text}>{text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

// Fluxo em post-its ligados por setas desenhadas.
export function ProcessPanel() {
  return (
    <div className={styles.panel}>
      <p className={styles.lead}>
        Do problema à entrega. <span className={styles.hand}>e de volta, se precisar</span>
      </p>
      <ol className={styles.flow}>
        {process.map(({ id, title, note }, i) => (
          <li
            key={id}
            className={styles.note}
            style={{ '--tilt': `${[-2, 1.5, -1, 2, -1.5][i]}deg` }}
          >
            <span className={styles.note__num}>{i + 1}</span>
            <span className={styles.note__title}>{title}</span>
            <span className={styles.note__hand}>{note}</span>
            {i < process.length - 1 ? (
              <HandArrow variant="right" className={styles.note__arrow} />
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}

// Mural de estudos: notas presas com fita.
export function StudyPanel() {
  return (
    <div className={styles.panel}>
      <p className={styles.lead}>
        Na mesa agora. <span className={styles.hand}>aprendendo em público</span>
      </p>
      <ul className={styles.board}>
        {studying.map(({ id, name, icon: Icon, text }, i) => (
          <li key={id} className={styles.pin} style={{ '--tilt': `${[-3, 2, -1.5, 2.5][i]}deg` }}>
            <span className={styles.pin__dot} aria-hidden="true" />
            <Icon className={styles.pin__icon} aria-hidden="true" />
            <span className={styles.pin__name}>{name}</span>
            <span className={styles.pin__text}>{text}</span>
          </li>
        ))}
        <li className={`${styles.pin} ${styles['pin--list']}`} style={{ '--tilt': '-1deg' }}>
          <Tape className={styles.card__tape} />
          <span className={styles.pin__name}>Outros assuntos</span>
          <ul className={styles.pin__more}>
            {studyingMore.map((item, i) => (
              <li key={i}>
                <Sparkle className={styles.pin__spark} /> {item}
              </li>
            ))}
          </ul>
        </li>
      </ul>
    </div>
  );
}
