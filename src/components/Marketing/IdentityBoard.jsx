import { useTranslation } from 'react-i18next';
import { useLocalize } from './localize';
import styles from './Marketing.module.css';

// Manual de marca: logo e emblema, paleta com nomes, tipografia e o manual
// completo numa moldura com rolagem própria.
export default function IdentityBoard({ piece, brand }) {
  const { t } = useTranslation();
  const l = useLocalize();
  const id = piece.identity;

  return (
    <div className={styles.board}>
      <section className={`${styles.board__cell} ${styles['board__cell--mark']}`}>
        <h4 className="eyebrow">01 · {t('projects.marketing.logo')}</h4>
        <img className={styles.board__logo} src={id.logo} alt={brand.title} />
      </section>

      <section className={`${styles.board__cell} ${styles['board__cell--mark']}`}>
        <h4 className="eyebrow">02 · {t('projects.marketing.emblem')}</h4>
        <img className={styles.board__emblem} src={id.emblem} alt="" />
      </section>

      <section className={`${styles.board__cell} ${styles['board__cell--wide']}`}>
        <h4 className="eyebrow">03 · {t('projects.marketing.palette')}</h4>
        <ul className={styles.palette}>
          {id.palette.map(({ name, hex }) => (
            <li key={hex}>
              <span className={styles.palette__chip} style={{ background: hex }} />
              <span className={styles.palette__name}>{name}</span>
              <span className={styles.palette__hex}>{hex}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${styles.board__cell} ${styles['board__cell--wide']}`}>
        <h4 className="eyebrow">04 · {t('projects.marketing.typography')}</h4>
        <ul className={styles.fonts}>
          {id.fonts.map((font) => (
            <li key={font.name}>
              <span className={styles.fonts__name}>{font.name}</span>
              <span className={styles.fonts__use}>{l(font.use)}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${styles.board__cell} ${styles['board__cell--wide']}`}>
        <h4 className="eyebrow">05 · {t('projects.marketing.manual')}</h4>
        <p className={styles.board__hint}>{t('projects.marketing.manualHint')}</p>
        <div className={styles.manual} role="region" aria-label={t('projects.marketing.manual')}>
          <img src={id.manual} alt={l(piece.title)} loading="lazy" decoding="async" />
        </div>
      </section>
    </div>
  );
}
