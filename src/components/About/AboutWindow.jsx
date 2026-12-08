import * as Dialog from '@radix-ui/react-dialog';
import * as Tabs from '@radix-ui/react-tabs';
import { useTranslation } from 'react-i18next';
import { aboutFolders } from '../../data/about';
import SkillsPanel from './panels/SkillsPanel';
import JourneyPanel from './panels/JourneyPanel';
import ProcessPanel from './panels/ProcessPanel';
import StudyingPanel from './panels/StudyingPanel';
import styles from './AboutWindow.module.css';

const PANELS = {
  skills: SkillsPanel,
  journey: JourneyPanel,
  process: ProcessPanel,
  studying: StudyingPanel,
};

// Janela das pastas. As abas trocam de pasta sem fechar; fechar devolve
// o foco à pasta ativa. --from-x/--from-y: de onde a janela nasce.
export default function AboutWindow({ open, active, origin, onChange, onClose, onCloseFocus }) {
  const { t } = useTranslation();
  const folder = aboutFolders.find(({ id }) => id === active) ?? aboutFolders[0];

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content
          className={styles.window}
          style={{ '--from-x': `${origin.x}px`, '--from-y': `${origin.y}px` }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            onCloseFocus();
          }}
          aria-describedby={undefined}
        >
          <Tabs.Root value={folder.id} onValueChange={onChange} className={styles.root}>
            <header className={styles.head}>
              <div>
                <p className={styles.eyebrow}>
                  {t('about.folderLabel', { number: folder.number })}
                </p>
                <Dialog.Title className={styles.title}>
                  {t(`about.folders.${folder.id}.title`)}
                </Dialog.Title>
              </div>
              <Dialog.Close className={styles.close} aria-label={t('about.close')}>
                <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                  <path d="M3 3 L 13 13 M 13 3 L 3 13" />
                </svg>
              </Dialog.Close>
            </header>

            <Tabs.List className={styles.tabs} aria-label={t('about.foldersAria')}>
              {aboutFolders.map(({ id, kanji }) => (
                <Tabs.Trigger key={id} value={id} className={styles.tab}>
                  <span className="jp" lang="ja" aria-hidden="true">
                    {kanji}
                  </span>
                  {t(`about.folders.${id}.short`)}
                </Tabs.Trigger>
              ))}
            </Tabs.List>

            <div className={styles.panel}>
              {aboutFolders.map(({ id }) => {
                const Panel = PANELS[id];
                return (
                  <Tabs.Content key={id} value={id} className={styles.content}>
                    <Panel />
                  </Tabs.Content>
                );
              })}
            </div>
          </Tabs.Root>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
