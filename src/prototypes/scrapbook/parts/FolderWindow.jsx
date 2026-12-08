import * as Dialog from '@radix-ui/react-dialog';
import * as Tabs from '@radix-ui/react-tabs';
import { TbX } from 'react-icons/tb';
import { folders } from '../content';
import FolderArt from './Art';
import { JourneyPanel, ProcessPanel, SkillsPanel, StudyPanel } from './Panels';
import styles from './FolderWindow.module.css';

const PANELS = {
  skills: SkillsPanel,
  trajetoria: JourneyPanel,
  processo: ProcessPanel,
  estudando: StudyPanel,
};

// Janela que nasce da pasta clicada (origin = centro da pasta). As abas
// trocam de pasta sem fechar a janela; Esc ou "Fechar" voltam à composição.
// `activeId` continua preenchido enquanto a janela fecha, para a saída animar
// com o conteúdo ainda visível.
export default function FolderWindow({
  open,
  activeId,
  origin,
  onChange,
  onClose,
  returnFocusRef,
}) {
  const active = folders.find(({ id }) => id === activeId);

  return (
    <Dialog.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content
          className={styles.window}
          style={{ '--from-x': `${origin.x}px`, '--from-y': `${origin.y}px` }}
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            returnFocusRef?.current?.focus({ preventScroll: true });
          }}
        >
          {active ? (
            <Tabs.Root value={active.id} onValueChange={onChange} className={styles.tabs}>
              <header className={styles.bar}>
                <span className={styles.bar__dots} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
                <Dialog.Title className={styles.bar__title}>
                  <span className={styles.bar__num}>{active.number}</span> {active.title}
                </Dialog.Title>
                <Dialog.Close className={styles.close}>
                  Fechar <TbX aria-hidden="true" />
                </Dialog.Close>
              </header>

              <Tabs.List className={styles.list} aria-label="Pastas">
                {folders.map((folder) => (
                  <Tabs.Trigger key={folder.id} value={folder.id} className={styles.tab}>
                    <FolderArt name={folder.art} className={styles.tab__art} />
                    <span className={styles.tab__num}>{folder.number}</span>
                    <span className={styles.tab__label}>{folder.short}</span>
                  </Tabs.Trigger>
                ))}
              </Tabs.List>

              {folders.map((folder) => {
                const Panel = PANELS[folder.id];
                return (
                  <Tabs.Content key={folder.id} value={folder.id} className={styles.content}>
                    <Panel />
                  </Tabs.Content>
                );
              })}
            </Tabs.Root>
          ) : null}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
