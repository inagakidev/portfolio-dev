import styles from './PocBar.module.css';

// Barra só da POC: troca a composição do hero e leva ao site original
// para comparar lado a lado. Não existe no site em produção.
export default function PocBar({ variant }) {
  return (
    <nav className={styles.bar} aria-label="POC de refino">
      <span className={styles.label}>POC · refino</span>
      <span className={styles.group}>
        Hero
        <a href="?hero=a" aria-current={variant === 'a' ? 'page' : undefined}>
          A
        </a>
        <a href="?hero=b" aria-current={variant === 'b' ? 'page' : undefined}>
          B
        </a>
      </span>
      <a className={styles.original} href="/">
        Ver original ↗
      </a>
    </nav>
  );
}
