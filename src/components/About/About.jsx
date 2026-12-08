import { useCallback, useRef, useState } from 'react';
import { useTranslation, Trans } from 'react-i18next';
import { profile } from '../../data/profile';
import { aboutFolders } from '../../data/about';
import { initAboutAnimations } from '../../animations/sectionAnimations';
import { useAnimation } from '../../hooks/useAnimation';
import { prefersReducedMotion } from '../../utils/motion';
import ResponsiveImage from '../ui/ResponsiveImage';
import SectionHead from '../ui/SectionHead';
import SakuraBranch from '../Decorative/SakuraBranch';
import AboutFolder from './AboutFolder';
import AboutWindow from './AboutWindow';
import styles from './About.module.css';

// Tempo da capa da pasta abrindo antes de a janela aparecer.
const FOLDER_OPEN_MS = 260;

// Centro do elemento em relação ao centro da tela: a janela sai da pasta
// clicada e volta para ela ao fechar.
function offsetFromCenter(el) {
  if (!el) return { x: 0, y: 0 };
  const r = el.getBoundingClientRect();
  return {
    x: Math.round(r.left + r.width / 2 - window.innerWidth / 2),
    y: Math.round(r.top + r.height / 2 - window.innerHeight / 2),
  };
}

function Portrait() {
  const { t } = useTranslation();

  return (
    <div className={styles.board}>
      <p className={`${styles.hand} ${styles.me}`} aria-hidden="true">
        {t('about.me')}
      </p>
      <svg className={styles.arrow} viewBox="0 0 64 56" aria-hidden="true">
        <path d="M6 6 C 18 28, 36 42, 56 46 M44 36 L56 46 L42 52" />
      </svg>

      <figure className={styles.polaroid} data-anim="pin">
        <span className={styles.tape} aria-hidden="true" />
        <span className={`${styles.tape} ${styles['tape--corner']}`} aria-hidden="true" />
        <div className={styles.polaroid__photo}>
          <ResponsiveImage
            image={profile.portrait}
            alt={t('about.portraitAlt')}
            className={styles.polaroid__img}
            sizes="(max-width: 720px) 70vw, 320px"
          />
        </div>
        <figcaption className={styles.hand}>
          {t('about.caption')}
          <svg className={styles.heart} viewBox="0 0 24 22" aria-hidden="true">
            <path d="M12 20 C 4 14 1.5 9.5 3 6 C 4.6 2.4 9.6 2.2 12 6.4 C 14.4 2.2 19.4 2.4 21 6 C 22.5 9.5 20 14 12 20 Z" />
          </svg>
        </figcaption>
      </figure>

      <SakuraBranch className={styles.sakura} />

      <span className={styles.hanko} aria-hidden="true" data-anim="pin">
        <span className="jp" lang="ja">
          愛
        </span>
      </span>
    </div>
  );
}

export default function About() {
  const { t } = useTranslation();
  const ref = useRef(null);
  useAnimation(ref, initAboutAnimations);

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(aboutFolders[0].id);
  const [opening, setOpening] = useState(null);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const folderRefs = useRef({});

  const openFolder = useCallback((id, el) => {
    setActive(id);
    setOrigin(offsetFromCenter(el));
    if (prefersReducedMotion()) {
      setOpen(true);
      return;
    }
    setOpening(id);
    window.setTimeout(() => {
      setOpening(null);
      setOpen(true);
    }, FOLDER_OPEN_MS);
  }, []);

  const changeFolder = useCallback((id) => {
    setActive(id);
    setOrigin(offsetFromCenter(folderRefs.current[id]));
  }, []);

  const close = useCallback(() => {
    setOrigin(offsetFromCenter(folderRefs.current[active]));
    setOpen(false);
  }, [active]);

  return (
    <section ref={ref} id="about" className={`section ${styles.about}`}>
      <div className="section__inner">
        <div className={styles.top}>
          <div className={styles.text}>
            <SectionHead id="about" />

            <h2 className={`section-heading ${styles.heading}`}>
              <span data-anim="heading">
                <Trans i18nKey="about.h1a" components={{ em: <em /> }} />
              </span>
              <span data-anim="heading">
                <Trans i18nKey="about.h1b" components={{ em: <em /> }} />
              </span>
            </h2>

            <p className={styles.para} data-anim="para">
              <Trans i18nKey="about.intro" components={{ b: <strong /> }} />
            </p>
          </div>

          <Portrait />
        </div>

        <div className={styles.explore}>
          <p className={`${styles.hand} ${styles.hint}`} aria-hidden="true">
            {t('about.hint')}
            <svg viewBox="0 0 80 64">
              <path d="M4 10 C 30 2 62 12 64 50 M52 40 L64 54 L74 40" />
            </svg>
          </p>
          <ul className={styles.folders} aria-label={t('about.foldersAria')}>
            {aboutFolders.map((folder, i) => (
              <li key={folder.id} data-anim="folder">
                <AboutFolder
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
      </div>

      <AboutWindow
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
