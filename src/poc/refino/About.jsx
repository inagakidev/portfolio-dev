import { useCallback, useRef, useState } from 'react';
import { useTranslation, Trans } from 'react-i18next';
import { aboutFolders } from '../../data/about';
import { initAboutAnimations } from '../../animations/sectionAnimations';
import { useAnimation } from '../../hooks/useAnimation';
import { prefersReducedMotion } from '../../utils/motion';
import SectionHead from '../../components/ui/SectionHead';
import AboutCollage from './AboutCollage';
import AboutFolder from './AboutFolder';
import AboutWindow from '../../components/About/AboutWindow';
import GithubContributions from '../../components/About/GithubContributions';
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

          <AboutCollage />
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

        <GithubContributions />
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
