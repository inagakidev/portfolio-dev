import { useTranslation } from 'react-i18next';
import FolderArt from './FolderArt';
import styles from './AboutFolder.module.css';

// Pasta de papel: fundo com aba, folhas aparecendo e a capa na frente,
// com "botões de janela" e um desenho. Abre a janela da pasta (AboutWindow).
export default function AboutFolder({ folder, index, opening, onOpen, ref }) {
  const { t } = useTranslation();
  const { id, number, kanji, illustration } = folder;

  return (
    <button
      ref={ref}
      type="button"
      className={styles.folder}
      style={{ '--i': index }}
      data-folder={id}
      data-opening={opening || undefined}
      aria-haspopup="dialog"
      aria-labelledby={`about-folder-${id}-title`}
      aria-describedby={`about-folder-${id}`}
      onClick={(event) => onOpen(id, event.currentTarget)}
    >
      <span className={styles.back} aria-hidden="true">
        <span className={styles.tab}>
          <span className={styles.tab__kanji} lang="ja">
            {kanji}
          </span>
          {number}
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
          <span id={`about-folder-${id}-title`} className={styles.title}>
            {t(`about.folders.${id}.title`)}
          </span>
          <span id={`about-folder-${id}`} className={styles.desc}>
            {t(`about.folders.${id}.desc`)}
          </span>
          <span className={styles.cta} aria-hidden="true">
            {t(`about.folders.${id}.cta`)}
            <svg viewBox="0 0 16 10">
              <path d="M1 5 H 14 M 10 1 L 14 5 L 10 9" />
            </svg>
          </span>
        </span>
      </span>
    </button>
  );
}
