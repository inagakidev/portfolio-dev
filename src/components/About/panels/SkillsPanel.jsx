import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { aboutSkills } from '../../../data/about';
import styles from './SkillsPanel.module.css';

// Rotação e deslocamento de cada adesivo: espalhados como numa cartela.
const SCATTER = [
  [-6, 0],
  [4, 14],
  [-3, -6],
  [7, 10],
  [-5, 8],
  [3, -4],
  [-8, 12],
];

function Sticker({ skill, index, flipped, onToggle }) {
  const { t } = useTranslation();
  const { id, name, Icon } = skill;
  const [rotate, shift] = SCATTER[index % SCATTER.length];

  return (
    <li
      className={styles.slot}
      style={{ '--i': index, '--r': `${rotate}deg`, '--shift': `${shift}px` }}
    >
      <button
        type="button"
        className={styles.sticker}
        aria-label={name}
        aria-describedby={`skill-${id}-desc`}
        aria-pressed={flipped}
        data-flipped={flipped || undefined}
        onClick={() => onToggle(id)}
      >
        <span className={styles.inner}>
          <span className={`${styles.face} ${styles.front}`}>
            <Icon className={styles.icon} aria-hidden="true" />
            <span className={styles.name}>{name}</span>
          </span>
          <span className={`${styles.face} ${styles.back}`}>
            <span className={styles.back__name} aria-hidden="true">
              {name}
            </span>
            <span id={`skill-${id}-desc`} className={styles.desc}>
              {t(`about.skills.${id}`)}
            </span>
          </span>
        </span>
      </button>
    </li>
  );
}

export default function SkillsPanel() {
  const { t } = useTranslation();
  const [flipped, setFlipped] = useState(null);
  const toggle = (id) => setFlipped((current) => (current === id ? null : id));
  const ribbon = aboutSkills.map(({ name }) => name);

  return (
    <div className={styles.wrap}>
      <p className={styles.hint} aria-hidden="true">
        {t('about.skillsHint')}
        <svg viewBox="0 0 80 64">
          <path d="M4 10 C 30 2 62 12 64 50 M52 40 L64 54 L74 40" />
        </svg>
      </p>

      <ul className={styles.sheet}>
        {aboutSkills.map((skill, i) => (
          <Sticker
            key={skill.id}
            skill={skill}
            index={i}
            flipped={flipped === skill.id}
            onToggle={toggle}
          />
        ))}
      </ul>

      {/* Faixa com os nomes correndo, como fita de papel colada no painel. */}
      <div className={styles.ribbon} aria-hidden="true">
        <div className={styles.ribbon__track}>
          {[0, 1].map((copy) => (
            <span key={copy} className={styles.ribbon__group}>
              {ribbon.map((name) => (
                <span key={name} className={styles.ribbon__item}>
                  {name}
                  <span className={`jp ${styles.ribbon__mark}`} lang="ja">
                    技
                  </span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
