import { useState } from 'react';
import { TbArrowRight } from 'react-icons/tb';
import * as Dialog from '@radix-ui/react-dialog';
import { useTranslation } from 'react-i18next';
import { visibleMarketingProjects } from '../../data/marketing';
import CarouselViewer from './CarouselViewer';
import IdentityBoard from './IdentityBoard';
import { TONES, useLocalize } from './localize';
import styles from './Marketing.module.css';

const IDENTITY_PREVIEW = ['logo', 'palette', 'typography', 'stationery', 'applications'];
const FAN = [
  [-250, 40, -14],
  [-125, 10, -7],
  [0, 0, 0],
  [125, 10, 7],
  [250, 40, 14],
];
const PREVIEW_TONES = ['red', 'paper', 'blush', 'ink', 'paper'];

function previewCards(project, t, l) {
  if (project.type === 'identity') {
    return IDENTITY_PREVIEW.map((key) => t(`projects.marketing.${key}`));
  }
  return project.slides.slice(0, 5).map((slide) => l(slide.title));
}

// Gaveta de pastas: cada pasta é um projeto; a ativa espalha o conteúdo em
// leque, e clicar abre o projeto num Dialog do Radix (carrossel ou manual).
export default function MarketingDrawer() {
  const { t } = useTranslation();
  const l = useLocalize();
  const projects = visibleMarketingProjects;
  const [active, setActive] = useState(0);
  const [openAt, setOpenAt] = useState(null);

  if (projects.length === 0) {
    return <p className={styles.empty}>{t('projects.marketing.empty')}</p>;
  }

  const project = projects[active];
  const cards = previewCards(project, t, l);
  const offset = Math.floor((FAN.length - cards.length) / 2);

  return (
    <div className={styles.drawer}>
      <p className={styles.drawer__intro}>{t('projects.marketing.intro')}</p>

      <Dialog.Root open={openAt !== null} onOpenChange={(open) => !open && setOpenAt(null)}>
        <div className={styles.fan} key={project.id}>
          {cards.map((title, i) => {
            const [x, y, r] = FAN[i + offset];
            const tone = TONES[PREVIEW_TONES[i]];
            return (
              <button
                key={i}
                type="button"
                className={`${styles.fan__card} ${project.type === 'identity' ? styles['fan__card--square'] : ''}`}
                style={{
                  '--x': `${x}px`,
                  '--y': `${y}px`,
                  '--r': `${r}deg`,
                  '--i': i,
                  zIndex: 10 - Math.abs(i + offset - 2),
                  background: tone.bg,
                  color: tone.fg,
                }}
                onClick={() => setOpenAt(project.type === 'identity' ? 0 : i)}
                aria-label={`${t('projects.marketing.openProject')}: ${l(project.title)} · ${title}`}
              >
                <span className={styles.fan__num}>
                  {String(i + 1).padStart(2, '0')} · {project.file}
                </span>
                <span className={styles.fan__title}>{title}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.caption}>
          <p className={styles.caption__title}>{l(project.title)}</p>
          <Dialog.Trigger asChild>
            <button type="button" className="btn btn--solid" onClick={() => setOpenAt(0)}>
              <span className="btn__fill" />
              {t('projects.marketing.openProject')}
              <TbArrowRight aria-hidden="true" />
            </button>
          </Dialog.Trigger>
        </div>

        <Dialog.Portal>
          <Dialog.Overlay className={styles.overlay} />
          <Dialog.Content className={styles.dialog}>
            <header className={styles.dialog__head}>
              <div>
                <p className={`eyebrow ${styles.dialog__eyebrow}`}>
                  <span className="jp" lang="ja">
                    {project.jp}
                  </span>
                  {project.file}
                </p>
                <Dialog.Title className={styles.dialog__title}>{l(project.title)}</Dialog.Title>
              </div>
              <Dialog.Close asChild>
                <button
                  type="button"
                  className={styles.dialog__close}
                  aria-label={t('projects.marketing.close')}
                >
                  ✕
                </button>
              </Dialog.Close>
            </header>
            <Dialog.Description className="visually-hidden">
              {l(project.summary)}
            </Dialog.Description>
            {project.type === 'identity' ? (
              <IdentityBoard project={project} />
            ) : (
              <CarouselViewer project={project} startAt={openAt ?? 0} />
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      <ul className={styles.folders} aria-label={t('projects.marketing.drawerAria')}>
        {projects.map((p, i) => {
          const tone = TONES[p.tone] ?? TONES.red;
          return (
            <li key={p.id}>
              <button
                type="button"
                className={styles.folder}
                aria-pressed={i === active}
                aria-label={`${p.file} · ${l(p.title)}`}
                onClick={() => setActive(i)}
                style={{ '--front': tone.bg, '--fg': tone.fg }}
              >
                <span className={styles.folder__tab} aria-hidden="true" />
                <span className={styles.folder__back} aria-hidden="true" />
                <span className={styles.folder__paper} aria-hidden="true" />
                <span className={styles.folder__front}>
                  <span className="jp" lang="ja">
                    {p.jp}
                  </span>
                  <span className={styles.folder__file}>{p.file}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
