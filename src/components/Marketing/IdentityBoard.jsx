import { useTranslation } from 'react-i18next';
import { useLocalize } from './localize';
import styles from './Marketing.module.css';

function Placeholder({ children }) {
  return <span className={styles.board__placeholder}>{children}</span>;
}

// Página de manual de marca: logo, paleta, tipografia, papelaria e aplicações.
// Cada bloco usa a imagem do dado quando existe e um espaço reservado quando não.
export default function IdentityBoard({ project }) {
  const { t } = useTranslation();
  const l = useLocalize();
  const id = project.identity ?? {};

  return (
    <div className={styles.identity}>
      <p className={styles.info__summary}>{l(project.summary)}</p>
      <div className={styles.board}>
        <section className={`${styles.board__cell} ${styles['board__cell--logo']}`}>
          <h4 className="eyebrow">01 · {t('projects.marketing.logo')}</h4>
          {id.logo ? (
            <img className={styles.board__logo} src={id.logo} alt={project.client} />
          ) : (
            <Placeholder>[logo]</Placeholder>
          )}
        </section>

        <section className={styles.board__cell}>
          <h4 className="eyebrow">02 · {t('projects.marketing.palette')}</h4>
          <ul className={styles.palette}>
            {(id.palette ?? []).map((hex) => (
              <li key={hex}>
                <span className={styles.palette__chip} style={{ background: hex }} />
                <span className={styles.palette__hex}>{hex}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={styles.board__cell}>
          <h4 className="eyebrow">03 · {t('projects.marketing.typography')}</h4>
          <p className={styles.type}>
            <span className={styles.type__aa} style={{ fontFamily: id.fonts?.displayCss }}>
              Aa
            </span>
            <span className={styles.type__names}>
              <span>{id.fonts?.display}</span>
              <span>{id.fonts?.text}</span>
            </span>
          </p>
        </section>

        <section className={`${styles.board__cell} ${styles['board__cell--blush']}`}>
          <h4 className="eyebrow">04 · {t('projects.marketing.stationery')}</h4>
          {id.stationery ? (
            <img className={styles.board__mock} src={id.stationery} alt="" />
          ) : (
            <div className={styles.cards} aria-hidden="true">
              <span className={styles.card} />
              <span className={styles.card} />
            </div>
          )}
        </section>

        <section className={styles.board__cell}>
          <h4 className="eyebrow">05 · {t('projects.marketing.applications')}</h4>
          {id.applications ? (
            <img className={styles.board__mock} src={id.applications} alt="" />
          ) : (
            <div className={styles.apps} aria-hidden="true">
              <span className={styles.apps__avatar} />
              <span className={styles.apps__post} />
              <span className={styles.apps__story} />
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
