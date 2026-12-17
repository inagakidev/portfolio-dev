import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { sections } from '../../data/sections';
import { contactLinks } from '../../data/profile';
import { useScrollLock } from '../../hooks/useScrollLock';
import { useTheme } from '../../hooks/useTheme';
import LanguageSwitcher from './LanguageSwitcher';
import styles from './Navbar.module.css';

// Seção que ocupa o meio da tela agora (para marcar o item da navegação).
function useCurrentSection() {
  const [current, setCurrent] = useState(null);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setCurrent(entry.target.id);
          else if (entry.target.id === targets[0]?.id && entry.boundingClientRect.top > 0) {
            setCurrent(null);
          }
        });
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return current;
}

function ThemeToggle() {
  const { t } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const dark = theme === 'dark';

  // Um círculo: vazio de dia, cheio à noite.
  return (
    <button
      type="button"
      className={styles.theme}
      onClick={toggleTheme}
      aria-pressed={dark}
      aria-label={t('common.darkTheme')}
      title={t('common.darkTheme')}
    >
      <span className={styles.theme__disc} data-dark={dark || undefined} aria-hidden="true" />
    </button>
  );
}

export default function Navbar() {
  const { t } = useTranslation();
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const current = useCurrentSection();
  const menuRef = useRef(null);
  const toggleRef = useRef(null);

  useScrollLock(open);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Menu aberto: Esc fecha, o foco entra no primeiro link e volta ao botão.
  useEffect(() => {
    if (!open) return undefined;
    const toggle = toggleRef.current;
    menuRef.current?.querySelector('a')?.focus();
    const onKey = (event) => event.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      toggle?.focus();
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={styles.nav} data-solid={solid || undefined} data-open={open || undefined}>
      <div className={`wrap ${styles.bar}`}>
        <a href="#top" className={styles.mark} onClick={close}>
          <span className={styles.mark__dot} aria-hidden="true" />
          Amanda Inagaki
        </a>

        <nav className={styles.links} aria-label={t('nav.navigation')}>
          <ol>
            {sections.map(({ id, number }) => (
              <li key={id}>
                <a href={`#${id}`} aria-current={current === id ? 'true' : undefined}>
                  <span className={styles.num}>{number}</span>
                  {t(`nav.${id}`)}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className={styles.tools}>
          <LanguageSwitcher />
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            className={styles.menuBtn}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? t('common.menuClose') : t('common.menu')}
          </button>
        </div>
      </div>

      <div
        ref={menuRef}
        id="site-menu"
        className={styles.menu}
        hidden={!open}
        role="dialog"
        aria-modal="true"
        aria-label={t('nav.index')}
      >
        <ol className={styles.menu__list}>
          {sections.map(({ id, number, jp }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={close}>
                <span className={styles.num}>{number}</span>
                <span className={styles.menu__label}>{t(`nav.${id}`)}</span>
                <span className="label jp" lang="ja" aria-hidden="true">
                  {jp}
                </span>
              </a>
            </li>
          ))}
        </ol>
        <ul className={styles.menu__socials} aria-label={t('nav.socials')}>
          {contactLinks.map((link) => (
            <li key={link.id}>
              <a
                href={link.href}
                target={link.id === 'email' ? undefined : '_blank'}
                rel="noreferrer"
                className="label label--ink"
              >
                {t(`contact.${link.id}`)}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
