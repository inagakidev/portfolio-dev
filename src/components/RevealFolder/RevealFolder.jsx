import * as Collapsible from '@radix-ui/react-collapsible';
import { useTranslation } from 'react-i18next';
import { indexEntries } from '../../data/sections';
import styles from './RevealFolder.module.css';

// Índice em forma de pasta. O Radix cuida do botão acessível (aria-expanded,
// teclado); a animação é CSS puro em cima de [data-state]. As etiquetas ficam
// sempre montadas (forceMount) para poderem animar na saída, e `inert` as tira
// do Tab enquanto a pasta está fechada.
export default function RevealFolder({ open, onOpenChange }) {
  const { t } = useTranslation();

  return (
    <Collapsible.Root open={open} onOpenChange={onOpenChange} className={styles.root}>
      <div className={styles.copy}>
        <p className={styles.intro} data-reveal-el>
          {t('reveal.intro')}
        </p>
        <p className={`eyebrow ${styles.hint}`} data-reveal-el aria-hidden="true">
          {open ? t('reveal.hintClose') : t('reveal.hintOpen')}
        </p>
      </div>

      <div className={styles.stage} data-reveal-el>
        <span className={styles.tab} aria-hidden="true" />
        <span className={styles.back} aria-hidden="true" />
        <span className={styles.sheet} aria-hidden="true" />

        <Collapsible.Content forceMount className={styles.papers} inert={!open}>
          <nav aria-label={t('reveal.indexAria')}>
            <ul className={styles.list}>
              {indexEntries.map(({ id, href, labelKey, jp, number }, i) => (
                <li key={id} className={styles.paper} data-entry={id} style={{ '--i': i }}>
                  <a href={href} className={styles.paper__link}>
                    <span className={styles.paper__num}>{number}</span>
                    <span className={styles.paper__label}>{t(labelKey)}</span>
                    <span className={`jp ${styles.paper__jp}`} lang="ja">
                      {jp}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Collapsible.Content>

        <Collapsible.Trigger
          className={styles.front}
          aria-label={open ? t('reveal.close') : t('reveal.open')}
        >
          <span className={`jp ${styles.front__jp}`} lang="ja" aria-hidden="true">
            作品
          </span>
          <span className={styles.front__text}>
            <span className={styles.front__title}>{t('reveal.folder')}</span>
            <span className={`eyebrow ${styles.front__count}`}>{t('reveal.folderCount')}</span>
          </span>
        </Collapsible.Trigger>
      </div>
    </Collapsible.Root>
  );
}
