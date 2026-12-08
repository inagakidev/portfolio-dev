import { TbArrowRight } from 'react-icons/tb';
import FolderArt from './Art';
import styles from './Folder.module.css';

// Pasta de arquivo: aba atrás, uma folha que espia e a frente com
// cara de janela. O botão é a pasta inteira.
export default function Folder({ folder, open, onOpen, style }) {
  return (
    <button
      type="button"
      className={`${styles.folder} ${open ? styles['folder--open'] : ''}`}
      style={style}
      aria-haspopup="dialog"
      onClick={(event) => onOpen(folder.id, event.currentTarget)}
    >
      <span className={styles.back} aria-hidden="true" />
      <span className={styles.sheet} aria-hidden="true" />
      <span className={styles.front}>
        <span className={styles.chrome} aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <FolderArt name={folder.art} className={styles.art} />
        <span className={styles.body}>
          <span className={styles.num}>{folder.number}</span>
          <span className={styles.title}>{folder.title}</span>
          <span className={styles.text}>{folder.text}</span>
          <span className={styles.cta}>
            {folder.cta} <TbArrowRight aria-hidden="true" />
          </span>
        </span>
      </span>
    </button>
  );
}
