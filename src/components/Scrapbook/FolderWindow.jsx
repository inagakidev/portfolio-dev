import * as Dialog from '@radix-ui/react-dialog';
import * as Tabs from '@radix-ui/react-tabs';
import { folders } from '../../data/scrapbook';
import SkillsPanel from './panels/SkillsPanel';
import JourneyPanel from './panels/JourneyPanel';
import ProcessPanel from './panels/ProcessPanel';
import StudyingPanel from './panels/StudyingPanel';
import styles from './FolderWindow.module.css';

const PANELS = {
  skills: SkillsPanel,
  journey: JourneyPanel,
  process: ProcessPanel,
  studying: StudyingPanel,
};

// Janela de "desktop" que abre a partir da pasta clicada. As abas no topo
// trocam de pasta sem fechar a janela; fechar devolve o foco à pasta ativa.
export default function FolderWindow({ open, active, origin, onChange, onClose, onCloseFocus }) {
  const folder = folders.find(({ id }) => id === active) ?? folders[0];

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className={`scrapbook ${styles.overlay}`} />
        <Dialog.Content
          className={`scrapbook ${styles.window}`}
          style={{ '--from-x': `${origin.x}px`, '--from-y': `${origin.y}px` }}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            onCloseFocus();
          }}
          aria-describedby={undefined}
        >
          <Tabs.Root value={folder.id} onValueChange={onChange} className={styles.tabsRoot}>
            <header className={styles.bar}>
              <Dialog.Title className={styles.title}>
                <span className={styles.title__num}>{folder.number}</span>
                {folder.title}
                <span lang="ja" className={styles.title__jp} aria-hidden="true">
                  {folder.jp}
                </span>
              </Dialog.Title>
              <Dialog.Close className={styles.close}>
                <span className={styles.close__label}>Fechar</span>
                <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                  <path d="M3 3 L 13 13 M 13 3 L 3 13" />
                </svg>
              </Dialog.Close>
            </header>

            <Tabs.List className={styles.tabs} aria-label="Pastas">
              {folders.map(({ id, number, short }) => (
                <Tabs.Trigger key={id} value={id} className={styles.tab}>
                  <span className={styles.tab__num}>{number}</span>
                  {short}
                </Tabs.Trigger>
              ))}
            </Tabs.List>

            <div className={styles.sheet}>
              {folders.map(({ id }) => {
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
