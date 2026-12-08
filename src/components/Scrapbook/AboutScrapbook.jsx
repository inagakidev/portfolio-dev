import { useCallback, useRef, useState } from 'react';
import { SiGithub, SiInstagram } from 'react-icons/si';
import { FaLinkedinIn } from 'react-icons/fa';
import { RxEnvelopeClosed } from 'react-icons/rx';
import { folders, intro } from '../../data/scrapbook';
import { profile } from '../../data/profile';
import { prefersReducedMotion } from '../../utils/motion';
import { usePointerParallax } from '../../hooks/usePointerParallax';
import Folder from './Folder';
import FolderWindow from './FolderWindow';
import Polaroid from './Polaroid';
import SakuraBranch from '../Decorative/SakuraBranch';
import {
  BrushStroke,
  BrushUnderline,
  CatSticker,
  Fuji,
  HandArrow,
  InkBlob,
  Lasso,
  Spark3,
  Sparkle,
  SparkleOutline,
  SwirlLine,
} from './Doodles';
import styles from './AboutScrapbook.module.css';

// Tempo da animação de abertura da pasta antes da janela aparecer.
const FOLDER_OPEN_MS = 260;

const socials = [
  { id: 'github', label: 'GitHub', href: profile.socials.github, Icon: SiGithub },
  { id: 'linkedin', label: 'LinkedIn', href: profile.socials.linkedin, Icon: FaLinkedinIn },
  {
    id: 'email',
    label: 'E-mail',
    href: `mailto:${profile.socials.email}`,
    Icon: RxEnvelopeClosed,
  },
  { id: 'instagram', label: 'Instagram', href: profile.socials.instagram, Icon: SiInstagram },
];

// Distância do centro de um elemento até o centro da tela: a janela nasce
// e volta para a pasta de onde saiu.
function offsetFromCenter(el) {
  if (!el) return { x: 0, y: 0 };
  const r = el.getBoundingClientRect();
  return {
    x: Math.round(r.left + r.width / 2 - window.innerWidth / 2),
    y: Math.round(r.top + r.height / 2 - window.innerHeight / 2),
  };
}

function Headline() {
  const { before, middle, accent } = intro.headline;
  return (
    <h1 className={styles.headline} data-enter style={{ '--d': 1 }}>
      <span className={styles.headline__line}>{before}</span>
      <span className={styles.headline__line}>
        {middle}{' '}
        <span className={styles.accent}>
          {accent}
          <BrushUnderline className={styles.accent__brush} />
        </span>
        .
        <span className={styles.hanko} lang="ja" aria-hidden="true">
          {intro.accentJp}
        </span>
      </span>
    </h1>
  );
}

function IntroText() {
  return (
    <p className={styles.text} data-enter style={{ '--d': 2 }}>
      {intro.text.map((part, i) =>
        typeof part === 'string' ? (
          part
        ) : (
          // eslint-disable-next-line react/no-array-index-key
          <strong key={i}>{part.strong}</strong>
        ),
      )}
    </p>
  );
}

export default function AboutScrapbook() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(folders[0].id);
  const [opening, setOpening] = useState(null);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const folderRefs = useRef({});
  const stageRef = useRef(null);
  usePointerParallax(stageRef);

  const openFolder = useCallback((id, el) => {
    setActive(id);
    setOrigin(offsetFromCenter(el));
    if (prefersReducedMotion()) {
      setOpen(true);
      return;
    }
    // A capa abre primeiro; a janela sai de dentro dela logo depois.
    setOpening(id);
    window.setTimeout(() => {
      setOpening(null);
      setOpen(true);
    }, FOLDER_OPEN_MS);
  }, []);

  // Trocar de aba dentro da janela também muda para onde ela volta ao fechar.
  const changeFolder = useCallback((id) => {
    setActive(id);
    setOrigin(offsetFromCenter(folderRefs.current[id]));
  }, []);

  const close = useCallback(() => {
    setOrigin(offsetFromCenter(folderRefs.current[active]));
    setOpen(false);
  }, [active]);

  return (
    <section className={`scrapbook ${styles.about}`} id="sobre" aria-labelledby="sobre-label">
      <div className={styles.stage} ref={stageRef}>
        {/* Camada de colagem: só decoração, nunca recebe foco nem é lida. */}
        <div className={styles.decor} aria-hidden="true">
          <Fuji className={styles.fuji} />
          <span className={`${styles.checker} ${styles['checker--left']}`} />
          <SwirlLine className={styles.swirl} />
          <Sparkle className={`${styles.spark} ${styles['spark--a']}`} />
          <SparkleOutline className={`${styles.spark} ${styles['spark--b']}`} />
          <Sparkle className={`${styles.spark} ${styles['spark--c']}`} />
        </div>

        <div className={styles.intro}>
          <p className={styles.label} id="sobre-label" data-enter style={{ '--d': 0 }}>
            <Sparkle className={styles.label__spark} />
            <span className={styles.label__text}>{intro.label}</span>
            <Lasso className={styles.label__lasso} />
          </p>
          <Headline />
          <div className={styles.textRow}>
            <svg className={styles.textArrow} viewBox="0 0 40 16" aria-hidden="true">
              <path d="M2 8 H 36 M 28 2 L 36 8 L 28 14" />
            </svg>
            <IntroText />
          </div>
        </div>

        <div className={styles.photo} data-enter style={{ '--d': 1.5 }}>
          <div className={styles.collage} aria-hidden="true">
            <InkBlob className={styles.blob} data-depth="6" />
            <span className={styles.paperLav} data-depth="10" />
            <BrushStroke className={styles.brush} data-depth="14" />
            <span className={`${styles.checker} ${styles['checker--right']}`} data-depth="8" />
            <Sparkle className={`${styles.spark} ${styles['spark--d']}`} />
            <SparkleOutline className={`${styles.spark} ${styles['spark--e']}`} />
          </div>
          <div className={styles.polaroidWrap} data-depth="-6">
            <Polaroid
              image={profile.portrait}
              alt="Retrato de Amanda Inagaki"
              signature={intro.signature}
              className={styles.polaroid}
            />
            <span className={styles.tag} lang="ja" aria-hidden="true">
              {intro.labelJp}
            </span>
            <CatSticker className={styles.cat} />
            <SakuraBranch className={styles.sakura} />
            <p className={styles.photoNote} aria-hidden="true">
              {intro.photoNote}
              <HandArrow className={styles.photoNote__arrow} />
            </p>
          </div>
        </div>

        <div className={styles.explore}>
          <p className={styles.hint} aria-hidden="true">
            {intro.hint}
            <HandArrow className={styles.hint__arrow} />
          </p>
          <Spark3 className={styles.attention} />
          <ul className={styles.folders} aria-label="Pastas sobre mim">
            {folders.map((folder, i) => (
              <li key={folder.id} className={styles.folders__item}>
                <Folder
                  folder={folder}
                  index={i}
                  opening={opening === folder.id}
                  onOpen={openFolder}
                  ref={(el) => {
                    folderRefs.current[folder.id] = el;
                  }}
                />
              </li>
            ))}
          </ul>
        </div>

        <footer className={styles.footer}>
          <p className={styles.footer__role}>
            Desenvolvedora front-end <span aria-hidden="true">•</span> Portfólio {profile.year}
          </p>
          <span className={styles.footer__line} aria-hidden="true" />
          <ul className={styles.socials}>
            {socials.map(({ id, label, href, Icon }) => (
              <li key={id}>
                <a
                  className={styles.social}
                  href={href}
                  aria-label={label}
                  {...(id === 'email' ? {} : { target: '_blank', rel: 'noreferrer' })}
                >
                  <Icon aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </div>

      <FolderWindow
        open={open}
        active={active}
        origin={origin}
        onChange={changeFolder}
        onClose={close}
        onCloseFocus={() => folderRefs.current[active]?.focus({ preventScroll: true })}
      />
    </section>
  );
}
