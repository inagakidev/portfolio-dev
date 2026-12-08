import { useRef, useState } from 'react';
import {
  TbBrandGithub,
  TbBrandInstagram,
  TbBrandLinkedin,
  TbMail,
  TbMoon,
  TbSun,
} from 'react-icons/tb';
import ResponsiveImage from '../../components/ui/ResponsiveImage';
import SakuraBranch from '../../components/Decorative/SakuraBranch';
import { portraitImage } from '../../data/images';
import { useTheme } from '../../hooks/useTheme';
import { folders, intro, nav, socials } from './content';
import {
  BrushUnderline,
  HandArrow,
  Heart,
  Mountains,
  PeekCat,
  ScribbleRing,
  Sparkle,
  Tape,
} from './parts/Decor';
import Folder from './parts/Folder';
import FolderWindow from './parts/FolderWindow';
import styles from './ScrapbookAbout.module.css';

const SOCIAL_ICONS = {
  github: TbBrandGithub,
  linkedin: TbBrandLinkedin,
  email: TbMail,
  instagram: TbBrandInstagram,
};

// Inclinação de cada pasta: parecem largadas na mesa, não alinhadas.
const TILTS = ['-2.5deg', '1.5deg', '-1deg', '2deg'];

export default function ScrapbookAbout({ photo = portraitImage }) {
  const { theme, toggleTheme } = useTheme();
  const [win, setWin] = useState({ open: false, id: null, origin: { x: 0, y: 0 } });
  // Pasta que abriu a janela: o foco volta para ela ao fechar.
  const openerRef = useRef(null);

  const openFolder = (id, el) => {
    openerRef.current = el;
    const rect = el.getBoundingClientRect();
    setWin({
      open: true,
      id,
      origin: {
        x: rect.left + rect.width / 2 - window.innerWidth / 2,
        y: rect.top + rect.height / 2 - window.innerHeight / 2,
      },
    });
  };

  return (
    <div className={styles.page}>
      <header className={styles.nav}>
        <a className={styles.brand} href="#sobre" aria-label="Amanda Inagaki, início">
          <img src="/logo.svg" alt="" width="44" height="44" />
        </a>
        <nav aria-label="Principal">
          <ul className={styles.links}>
            {nav.map(({ href, label, current }, i) => (
              <li key={href}>
                <a href={href} className={styles.link} aria-current={current ? 'page' : undefined}>
                  <span className={styles.link__num}>{String(i + 1).padStart(2, '0')}.</span>{' '}
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <button
          type="button"
          className={styles.theme}
          aria-label="Tema escuro"
          aria-pressed={theme === 'dark'}
          onClick={toggleTheme}
        >
          <span className={styles.theme__knob} aria-hidden="true" />
          <TbSun className={styles.theme__sun} aria-hidden="true" />
          <TbMoon className={styles.theme__moon} aria-hidden="true" />
        </button>
      </header>

      <main id="sobre" className={styles.about} aria-labelledby="sobre-titulo">
        <div className={styles.intro}>
          <div className={styles.title}>
            <ScribbleRing className={styles.title__ring} />
            <Sparkle className={styles.title__spark} />
            <h1 id="sobre-titulo" className={styles.title__text}>
              {intro.title}
            </h1>
          </div>

          <p className={styles.headline}>
            {intro.headlineStart}{' '}
            <span className={styles.accent}>
              {intro.headlineAccent}
              <BrushUnderline className={styles.accent__brush} />
            </span>
            .
          </p>

          <p className={styles.text}>
            <HandArrow variant="right" className={styles.text__arrow} />
            <span>
              {intro.text.map((part, i) =>
                typeof part === 'string' ? part : <strong key={i}>{part.strong}</strong>,
              )}
            </span>
          </p>
        </div>

        {/* Colagem: papel rasgado, tinta, xadrez, sakura e a polaroid por cima. */}
        <div className={styles.collage}>
          <span className={styles.paper} aria-hidden="true" />
          <span className={styles.paper2} aria-hidden="true" />
          <span className={styles.ink} aria-hidden="true" />
          <span className={styles.checker} aria-hidden="true" />
          <SakuraBranch className={styles.branch} />
          <Sparkle className={`${styles.spark} ${styles['spark--a']}`} />
          <Sparkle className={`${styles.spark} ${styles['spark--b']}`} />
          <Sparkle className={`${styles.spark} ${styles['spark--c']}`} />

          <figure className={styles.polaroid}>
            <Tape className={`${styles.tape} ${styles['tape--l']}`} />
            <Tape className={`${styles.tape} ${styles['tape--r']}`} />
            <div className={styles.photo}>
              <ResponsiveImage
                image={photo}
                alt="Amanda Inagaki de kimono, sobre fundo vermelho"
                sizes="(max-width: 720px) 70vw, 340px"
                loading="eager"
              />
            </div>
            <figcaption className={styles.signature}>
              {intro.signature} <Heart className={styles.signature__heart} />
            </figcaption>
          </figure>

          <span className={styles.tag} lang="ja" title="Sobre mim, em japonês">
            私について
          </span>
          <PeekCat className={styles.cat} />
          <p className={styles.note} aria-hidden="true">
            {intro.note}
            <HandArrow variant="right" className={styles.note__arrow} />
          </p>
        </div>

        <section className={styles.explore} aria-label="Pastas">
          <Mountains className={styles.mountains} />
          <p className={styles.explore__hint} aria-hidden="true">
            {intro.explore}
            <HandArrow variant="down" className={styles.explore__arrow} />
          </p>
          <span className={styles.swoosh} aria-hidden="true" />
          <ul className={styles.folders}>
            {folders.map((folder, i) => (
              <li key={folder.id}>
                <Folder
                  folder={folder}
                  open={win.open && win.id === folder.id}
                  onOpen={openFolder}
                  style={{ '--tilt': TILTS[i] }}
                />
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className={styles.foot}>
        <p className={styles.foot__label}>
          Desenvolvedora front-end <span aria-hidden="true">•</span> Portfólio{' '}
          {new Date().getFullYear()}
        </p>
        <span className={styles.foot__line} aria-hidden="true" />
        <ul className={styles.socials}>
          {socials.map(({ id, label, href }) => {
            const Icon = SOCIAL_ICONS[id];
            const external = !href.startsWith('mailto:');
            return (
              <li key={id}>
                <a
                  href={href}
                  aria-label={label}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                >
                  <Icon aria-hidden="true" />
                </a>
              </li>
            );
          })}
        </ul>
      </footer>

      <FolderWindow
        open={win.open}
        activeId={win.id}
        origin={win.origin}
        onChange={(id) => setWin((w) => ({ ...w, id }))}
        onClose={() => setWin((w) => ({ ...w, open: false }))}
        returnFocusRef={openerRef}
      />
    </div>
  );
}
