import FolderArt from './FolderArt';
import styles from './Folder.module.css';

// Uma pasta física: fundo com aba, folhas aparecendo e a capa na frente.
// É um <button>: abre a janela da pasta (ver AboutScrapbook).
export default function Folder({ folder, index, opening, onOpen, ref }) {
  const { id, number, title, jp, description, cta, illustration } = folder;
  const titleId = `folder-${id}-title`;

  return (
    <button
      ref={ref}
      type="button"
      className={styles.folder}
      style={{ '--i': index }}
      data-folder={id}
      data-opening={opening || undefined}
      aria-haspopup="dialog"
      aria-labelledby={titleId}
      aria-describedby={`folder-${id}-desc`}
      onClick={(event) => onOpen(id, event.currentTarget)}
    >
      <span className={styles.back} aria-hidden="true">
        <span className={styles.tab}>
          <span className={styles.tab__num}>{number}</span>
          <span lang="ja" className={styles.tab__jp}>
            {jp}
          </span>
        </span>
      </span>
      <span className={`${styles.paper} ${styles['paper--a']}`} aria-hidden="true" />
      <span className={`${styles.paper} ${styles['paper--b']}`} aria-hidden="true" />

      <span className={styles.front}>
        <span className={styles.chrome} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <FolderArt name={illustration} className={styles.art} />
        <span className={styles.body}>
          <span id={titleId} className={styles.title}>
            {title}
          </span>
          <span id={`folder-${id}-desc`} className={styles.desc}>
            {description}
          </span>
          <span className={styles.cta} aria-hidden="true">
            {cta}
            <svg viewBox="0 0 16 10">
              <path d="M1 5 H 14 M 10 1 L 14 5 L 10 9" />
            </svg>
          </span>
        </span>
      </span>
    </button>
  );
}
