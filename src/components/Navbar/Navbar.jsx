import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { TbArrowRight, TbArrowUpRight } from 'react-icons/tb';
import { useTranslation } from 'react-i18next';
import { gsap } from '../../lib/gsap';
import { indexEntries } from '../../data/sections';
import { contactLinks } from '../../data/profile';
import { prefersReducedMotion } from '../../utils/motion';
import { useScrollLock } from '../../hooks/useScrollLock';
import SakuraBranch from '../Decorative/SakuraBranch';
import LanguageSwitcher from './LanguageSwitcher';
import { RxMoon, RxSun } from 'react-icons/rx';
import { useTheme } from '../../hooks/useTheme';
import styles from './Navbar.module.css';

// Atraso entre fechar o menu e rolar até a seção escolhida.
const MENU_SCROLL_DELAY = 350;

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Qual entrada do índice corresponde ao que está no meio da tela agora.
function currentEntry() {
  const mid = window.innerHeight / 2;
  const hit = ['about', 'projects', 'contact'].find((id) => {
    const rect = document.getElementById(id)?.getBoundingClientRect();
    return rect && rect.top <= mid && rect.bottom >= mid;
  });
  if (hit !== 'projects') return hit ?? null;
  return document.querySelector('#projects [data-tab][data-state="active"]')?.dataset.tab ?? 'dev';
}

// Sobre e Contato rolam até a seção; Dev e Marketing passam pelo hash, que a
// seção de Projetos escuta para escolher a aba.
function goTo(href) {
  const target = document.getElementById(href.slice(1));
  if (target) {
    target.scrollIntoView({ behavior: 'smooth' });
  } else if (window.location.hash === href) {
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  } else {
    window.location.hash = href;
  }
}

// Rótulo do menu letra por letra: no hover cada letra gira para cima e a cópia
// vermelha entra por baixo, da esquerda para a direita.
function RollText({ text }) {
  return (
    <>
      <span className="visually-hidden">{text}</span>
      <span className={styles.roll} aria-hidden="true">
        {[...text].map((char, i) => {
          const c = char === ' ' ? '\u00A0' : char;
          return (
            <span key={i} className={styles.roll__char} style={{ '--i': i }}>
              <span className={styles.roll__top}>{c}</span>
              <span className={styles.roll__bottom}>{c}</span>
            </span>
          );
        })}
      </span>
    </>
  );
}

export default function Navbar({ theme = 'ink', hidden = false, solid = false }) {
  const { t } = useTranslation();
  const { theme: colorTheme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const [current, setCurrent] = useState(null);
  const wasOpenRef = useRef(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const overlayRef = useRef(null);
  const panelRef = useRef(null);
  const branchRef = useRef(null);
  const timelineRef = useRef(null);
  const branchSwayRef = useRef(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const toggleMenu = () => {
    if (!menuOpen) setCurrent(currentEntry());
    setMenuOpen(!menuOpen);
  };

  useScrollLock(menuOpen);

  // Estado inicial fora da tela: as camadas e o painel esperam à direita.
  useLayoutEffect(() => {
    const overlay = overlayRef.current;
    gsap.set(overlay.querySelectorAll('[data-menu-layer]'), { x: 0, xPercent: 101 });
    gsap.set(overlay.querySelector('[data-menu-backdrop]'), { opacity: 0 });
  }, []);

  useEffect(() => {
    const overlay = overlayRef.current;
    const layers = overlay.querySelectorAll('[data-menu-layer]');
    const backdrop = overlay.querySelector('[data-menu-backdrop]');
    const labels = overlay.querySelectorAll('[data-menu-label]');
    const fades = overlay.querySelectorAll('[data-menu-fade]');
    const reduced = prefersReducedMotion();

    timelineRef.current?.kill();
    branchSwayRef.current?.kill();
    branchSwayRef.current = null;

    if (menuOpen) {
      gsap.set(overlay, { visibility: 'visible' });

      if (reduced) {
        gsap.set(layers, { xPercent: 0 });
        gsap.set(backdrop, { opacity: 1 });
        gsap.set(labels, { yPercent: 0, rotate: 0 });
        gsap.set(fades, { opacity: 1, y: 0 });
      } else {
        // Camadas entram uma atrás da outra (rosa, vermelho, painel) e os
        // itens sobem em sequência, girando de leve até assentar.
        const tl = gsap.timeline();
        tl.to(backdrop, { opacity: 1, duration: 0.5, ease: 'power2.out' }, 0)
          .to(layers, { xPercent: 0, duration: 0.65, stagger: 0.09, ease: 'power4.out' }, 0)
          .fromTo(
            labels,
            { yPercent: 140, rotate: 8 },
            { yPercent: 0, rotate: 0, duration: 1, stagger: 0.08, ease: 'power4.out' },
            0.3,
          )
          .fromTo(
            fades,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power2.out' },
            0.5,
          );

        const branch = branchRef.current;
        if (branch) {
          const group = branch.querySelector('[data-branch-group]');
          const lines = branch.querySelectorAll('[data-branch-path]');
          const blossoms = branch.querySelectorAll('[data-branch-blossom]');
          lines.forEach((path) => {
            const length = path.getTotalLength();
            gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
          });
          gsap.set(blossoms, { scale: 0, transformOrigin: 'center' });
          tl.to(
            lines,
            { strokeDashoffset: 0, duration: 1, stagger: 0.15, ease: 'power2.inOut' },
            0.5,
          )
            .to(
              blossoms,
              {
                scale: (_i, target) => parseFloat(target.dataset.scale) || 1,
                duration: 0.55,
                stagger: 0.06,
                ease: 'back.out(2.4)',
              },
              '-=0.5',
            )
            .add(() => {
              branchSwayRef.current = gsap.to(group, {
                rotate: 1.6,
                transformOrigin: '12% 96%',
                duration: 3.4,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
              });
            });
        }
        timelineRef.current = tl;
      }

      panelRef.current?.querySelector('a')?.focus({ preventScroll: true });
    } else if (wasOpenRef.current) {
      const hide = () => gsap.set(overlay, { visibility: 'hidden' });
      if (reduced) {
        gsap.set(layers, { xPercent: 101 });
        gsap.set(backdrop, { opacity: 0 });
        hide();
      } else {
        // Saída na ordem inversa: o painel sai primeiro, as camadas atrás.
        timelineRef.current = gsap
          .timeline({ onComplete: hide })
          .to(fades, { opacity: 0, duration: 0.2 }, 0)
          .to(
            [...layers].reverse(),
            { xPercent: 101, duration: 0.45, stagger: 0.07, ease: 'power3.in' },
            0,
          )
          .to(backdrop, { opacity: 0, duration: 0.4 }, 0.2);
      }
      // Devolve o foco ao botão só quando o menu estava aberto, não na montagem.
      toggleRef.current?.focus({ preventScroll: true });
    }

    wasOpenRef.current = menuOpen;
  }, [menuOpen]);

  useEffect(
    () => () => {
      timelineRef.current?.kill();
      branchSwayRef.current?.kill();
    },
    [],
  );

  // Esc fecha; Tab fica preso entre o cabeçalho e o painel enquanto aberto.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        closeMenu();
        return;
      }
      if (e.key !== 'Tab') return;
      const items = [headerRef.current, panelRef.current]
        .flatMap((root) => [...(root?.querySelectorAll(FOCUSABLE) ?? [])])
        .filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen, closeMenu]);

  const navigate = (href) => (e) => {
    e.preventDefault();
    closeMenu();
    setTimeout(() => goTo(href), MENU_SCROLL_DELAY);
  };

  const paperTheme = !menuOpen && theme === 'paper';
  const headerClass = [
    styles.nav,
    paperTheme && styles['nav--paper'],
    hidden && !menuOpen && styles['nav--hidden'],
    solid && !paperTheme && !menuOpen && styles['nav--solid'],
    menuOpen && styles['nav--open'],
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <>
      <header ref={headerRef} className={headerClass}>
        <a
          className={styles.brand}
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            closeMenu();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <img className={styles.brand__logo} src="/logo.svg" alt="" width="38" height="38" />
          <span className={styles.brand__name}>
            AMANDA <em>INAGAKI</em>
          </span>
        </a>

        <div className={styles.nav__right}>
          <div className={styles.nav__lang}>
            <LanguageSwitcher />
          </div>

          <button
            className={styles.themeToggle}
            type="button"
            aria-label={t('common.darkTheme')}
            aria-pressed={colorTheme === 'dark'}
            title={t('common.darkTheme')}
            onClick={toggleTheme}
          >
            <RxMoon className={styles.themeToggle__moon} aria-hidden="true" />
            <RxSun className={styles.themeToggle__sun} aria-hidden="true" />
          </button>

          <button
            ref={toggleRef}
            className={styles.toggle}
            type="button"
            aria-label={menuOpen ? t('common.menuClose') : t('common.menuOpen')}
            aria-expanded={menuOpen}
            aria-controls="nav-overlay"
            onClick={toggleMenu}
          >
            <span className={styles.toggle__text} aria-hidden="true">
              <span className={styles.toggle__roll}>
                <span>{t('common.menu')}</span>
                <span>{t('nav.close')}</span>
              </span>
            </span>
            <span className={styles.toggle__icon} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div
        id="nav-overlay"
        ref={overlayRef}
        className={styles.overlay}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        {/* Clicar fora do painel fecha; pelo teclado o caminho é Esc ou o botão. */}
        <button
          type="button"
          className={styles.backdrop}
          data-menu-backdrop
          tabIndex={-1}
          aria-hidden="true"
          onClick={closeMenu}
        />
        <div className={`${styles.layer} ${styles['layer--soft']}`} data-menu-layer />
        <div className={`${styles.layer} ${styles['layer--red']}`} data-menu-layer />

        <aside ref={panelRef} className={styles.panel} data-menu-layer>
          <SakuraBranch ref={branchRef} className={styles.panel__sakura} />

          <p className={styles.panel__eyebrow} data-menu-fade>
            <span className="jp" lang="ja">
              目次
            </span>
            {t('nav.index')}
          </p>

          <nav aria-label={t('common.menu')}>
            <ul className={styles.list}>
              {indexEntries.map(({ id, href, labelKey, jp, number }) => (
                <li key={id} className={styles.item}>
                  <a
                    className={styles.link}
                    href={href}
                    aria-current={current === id ? 'location' : undefined}
                    onClick={navigate(href)}
                  >
                    <span className={styles.link__label} data-menu-label>
                      <RollText text={t(labelKey)} />
                    </span>
                    <span className={styles.link__num} data-menu-fade>
                      {number}
                    </span>
                    {current === id ? (
                      <span className={styles.link__here} data-menu-fade>
                        {t('nav.here')}
                      </span>
                    ) : null}
                    <span className={`jp ${styles.link__jp}`} lang="ja" data-menu-fade>
                      {jp}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.foot} data-menu-fade>
            <p className={styles.foot__title}>{t('nav.socials')}</p>
            <ul className={styles.socials}>
              {contactLinks
                .filter(({ id }) => id !== 'email')
                .map(({ id, href }) => (
                  <li key={id}>
                    <a href={href} target="_blank" rel="noreferrer">
                      {t(`contact.${id}`)} <TbArrowUpRight aria-hidden="true" />
                    </a>
                  </li>
                ))}
            </ul>
            <div className={styles.foot__row}>
              <LanguageSwitcher />
              <a className={styles.cta} href="#contact" onClick={navigate('#contact')}>
                {t('hero.contact')} <TbArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}
