import { RxMoon, RxSun } from 'react-icons/rx';
import { navItems } from '../../data/scrapbook';
import { useTheme } from '../../hooks/useTheme';
import styles from './ScrapbookNav.module.css';

function Mark() {
  // Assinatura visual: monograma "AI" num carimbo com um brilho.
  return (
    <svg viewBox="0 0 48 48" className={styles.mark__svg} aria-hidden="true" focusable="false">
      <rect x="5" y="5" width="38" height="38" rx="4" transform="rotate(-4 24 24)" />
      <path d="M13 34 L 19 14 L 25 34 M 15.5 27 H 22.5 M 31 14 V 34" />
      <path
        className={styles.mark__spark}
        d="M38 2 C 38.4 5.6 40.4 7.6 44 8 C 40.4 8.4 38.4 10.4 38 14 C 37.6 10.4 35.6 8.4 32 8 C 35.6 7.6 37.6 5.6 38 2 Z"
      />
    </svg>
  );
}

export default function ScrapbookNav({ current = 'about' }) {
  const { theme, toggleTheme } = useTheme();
  const dark = theme === 'dark';

  return (
    <header className={styles.nav}>
      <a className={styles.mark} href="/" aria-label="Amanda Inagaki — início">
        <Mark />
      </a>

      <nav className={styles.menu} aria-label="Principal">
        <ul className={styles.links}>
          {navItems.map(({ id, number, label, href }) => (
            <li key={id}>
              <a
                className={styles.link}
                href={href}
                aria-current={id === current ? 'page' : undefined}
              >
                <span className={styles.link__num}>{number}.</span> {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        className={styles.theme}
        onClick={toggleTheme}
        aria-pressed={dark}
        aria-label="Tema escuro"
        data-dark={dark || undefined}
      >
        <span className={styles.theme__knob} aria-hidden="true" />
        <RxSun className={styles.theme__sun} aria-hidden="true" />
        <RxMoon className={styles.theme__moon} aria-hidden="true" />
      </button>
    </header>
  );
}
