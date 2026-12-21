import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { useTranslation, Trans } from 'react-i18next';
import { gsap } from '../../lib/gsap';
import { aboutFolders } from '../../data/about';
import { initAboutAnimations } from '../../animations/sectionAnimations';
import { useAnimation } from '../../hooks/useAnimation';
import SectionHead from '../../components/ui/SectionHead';
import AboutCollage from '../../components/About/AboutCollage';
import AboutFolder from '../../components/About/AboutFolder';
import AboutWindow from '../../components/About/AboutWindow';
import GithubContributions from '../../components/About/GithubContributions';
import styles from '../../components/About/About.module.css';
import s from './AboutPoc.module.css';
import { toWords } from './words';
import { isReducedMotion } from './env';
import { DUR, EASE } from './tokens';

// O About do site, com as mesmas peças (colagem, pastas, janela, GitHub) e
// as animações dele (pins, profundidade, pastas). A POC troca três coisas:
// - a seção sobe por cima do capítulo vermelho como uma folha de papel com
//   a borda de cima curva, que se aplaina ao encostar no topo;
// - o título entra pela máscara da linha, como o nome no hero;
// - o parágrafo se escreve com a leitura, palavra por palavra.

const FOLDER_OPEN_MS = 260;

function offsetFromCenter(el) {
  if (!el) return { x: 0, y: 0 };
  const r = el.getBoundingClientRect();
  return {
    x: Math.round(r.left + r.width / 2 - window.innerWidth / 2),
    y: Math.round(r.top + r.height / 2 - window.innerHeight / 2),
  };
}

// `sheet` e `scrubText` desligam a folha e o parágrafo escrito pelo scroll:
// a direção C usa o About depois dos projetos, sem capítulo atrás dele.
export default function AboutPoc({ sheet = true, scrubText = true }) {
  const { t } = useTranslation();
  const ref = useRef(null);
  const sheetRef = useRef(null);
  const reduced = isReducedMotion();
  // Pins, profundidade da colagem e pastas: as animações originais. Sem
  // data-anim no título e no parágrafo, elas não tocam no que a POC anima.
  useAnimation(ref, initAboutAnimations);

  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(aboutFolders[0].id);
  const [opening, setOpening] = useState(null);
  const [origin, setOrigin] = useState({ x: 0, y: 0 });
  const folderRefs = useRef({});

  const openFolder = useCallback(
    (id, el) => {
      setActive(id);
      setOrigin(offsetFromCenter(el));
      if (reduced) {
        setOpen(true);
        return;
      }
      setOpening(id);
      window.setTimeout(() => {
        setOpening(null);
        setOpen(true);
      }, FOLDER_OPEN_MS);
    },
    [reduced],
  );

  const changeFolder = useCallback((id) => {
    setActive(id);
    setOrigin(offsetFromCenter(folderRefs.current[id]));
  }, []);

  const close = useCallback(() => {
    setOrigin(offsetFromCenter(folderRefs.current[active]));
    setOpen(false);
  }, [active]);

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const section = ref.current;
    const q = gsap.utils.selector(section);
    const ctx = gsap.context(() => {
      const sheetEl = sheetRef.current;
      if (sheet)
        gsap.fromTo(
          sheetEl,
          { '--curve': '18vh' },
          {
            '--curve': '0vh',
            ease: 'none',
            scrollTrigger: { trigger: sheetEl, start: 'top bottom', end: 'top top', scrub: true },
          },
        );
      gsap.fromTo(
        q('[data-line]'),
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: DUR.reveal,
          stagger: 0.1,
          ease: EASE.settle,
          scrollTrigger: { trigger: q('[data-line]')[0], start: 'top 85%' },
        },
      );
      if (scrubText)
        gsap.fromTo(
          q('[data-word]'),
          { '--fill': 0 },
          {
            '--fill': 1,
            ease: 'none',
            stagger: 0.12,
            scrollTrigger: {
              trigger: q('[data-statement]')[0],
              start: 'top 82%',
              end: 'bottom 52%',
              scrub: 0.5,
            },
          },
        );
      else
        gsap.fromTo(
          q('[data-statement]'),
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: DUR.ui,
            ease: EASE.settle,
            scrollTrigger: { trigger: q('[data-statement]')[0], start: 'top 85%' },
          },
        );
    }, section);
    return () => ctx.revert();
  }, [reduced, sheet, scrubText]);

  const words = toWords(t('about.intro'));

  return (
    <div
      ref={sheetRef}
      className={sheet ? s.sheet : undefined}
      data-reduced={reduced ? '' : undefined}
    >
      <section ref={ref} id="about" className={`section ${styles.about}`}>
        <div className="section__inner">
          <div className={styles.top}>
            <div className={styles.text}>
              <SectionHead id="about" />

              <h2 className={`section-heading ${styles.heading}`}>
                <span className={s.line}>
                  <span data-line>
                    <Trans i18nKey="about.h1a" components={{ em: <em /> }} />
                  </span>
                </span>
                <span className={s.line}>
                  <span data-line>
                    <Trans i18nKey="about.h1b" components={{ em: <em /> }} />
                  </span>
                </span>
              </h2>

              <p className={styles.para} data-statement>
                {words.map(({ word, strong }, i) => (
                  <span key={i} className={scrubText ? s.word : undefined} data-word>
                    {strong ? <strong>{word}</strong> : word}{' '}
                  </span>
                ))}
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
    </div>
  );
}
