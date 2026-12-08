import { useTranslation } from 'react-i18next';
import styles from './AboutFolder.module.css';

// Pasta de papel: aba com o kanji, uma folha que aparece e a capa rosada.
// É um botão que abre a janela da pasta (ver About e AboutWindow).
export default function AboutFolder({ folder, index, opening, onOpen, ref }) {
  const { t } = useTranslation();
  const { id, number, kanji } = folder;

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
      <span className={styles.tab} aria-hidden="true">
        <span className={styles.tab__kanji} lang="ja">
          {kanji}
        </span>
        {number}
      </span>
      <span className={styles.sheet} aria-hidden="true" />
      <span className={styles.cover}>
        <span id={`about-folder-${id}-title`} className={styles.title}>
          {t(`about.folders.${id}.title`)}
        </span>
        <span id={`about-folder-${id}`} className={styles.desc}>
          {t(`about.folders.${id}.desc`)}
        </span>
        <span className={styles.open} aria-hidden="true">
          {t('about.open')}
          <span className={styles.plus} />
        </span>
        <span className={styles.watermark} lang="ja" aria-hidden="true">
          {kanji}
        </span>
      </span>
    </button>
  );
}
