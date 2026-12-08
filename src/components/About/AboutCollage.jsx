import { useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { profile } from '../../data/profile';
import { collageImages } from '../../data/images';
import { usePointerParallax } from '../../hooks/usePointerParallax';
import ResponsiveImage from '../ui/ResponsiveImage';
import styles from './AboutCollage.module.css';

// Camada da colagem. `depth` (px) é o quanto ela segue o ponteiro e o scroll:
// positivo fica atrás da foto, negativo vem para a frente.
function Layer({ depth, className, children }) {
  return (
    <div className={`${styles.layer} ${className}`} data-depth={depth} aria-hidden="true">
      {children}
    </div>
  );
}

function Art({ image, className }) {
  return (
    <img
      src={image.src}
      width={image.width}
      height={image.height}
      alt=""
      loading="lazy"
      decoding="async"
      className={className}
    />
  );
}

// Retrato em polaroid sobre uma mesa de colagem. Todas as peças compartilham
// a mesma luz (sombras para baixo e à direita) e se movem em profundidades
// diferentes, então a foto parece encaixada no cenário, e não solta.
export default function AboutCollage() {
  const { t } = useTranslation();
  const ref = useRef(null);
  usePointerParallax(ref);

  return (
    <div ref={ref} className={styles.collage}>
      {/* fundo */}
      <Layer depth={4} className={styles.sun}>
        <span className={styles.sun__disc} />
      </Layer>
      <Layer depth={7} className={styles.tree}>
        <Art image={collageImages.sakuraTorii} className={styles.tree__img} />
      </Layer>
      <Layer depth={10} className={styles.sheet}>
        <span className={styles.sheet__paper} />
      </Layer>
      <Layer depth={12} className={styles.fan}>
        <Art image={collageImages.sensu} className={styles.fan__img} />
      </Layer>

      {/* a foto */}
      <div className={styles.photo} data-depth="0">
        <figure className={styles.polaroid} data-anim="pin">
          <span className={`${styles.tape} ${styles['tape--top']}`} aria-hidden="true" />
          <span className={`${styles.tape} ${styles['tape--corner']}`} aria-hidden="true" />
          <div className={styles.polaroid__photo}>
            <ResponsiveImage
              image={profile.portrait}
              alt={t('about.portraitAlt')}
              className={styles.polaroid__img}
              sizes="(max-width: 720px) 62vw, 300px"
            />
          </div>
          <figcaption className={styles.caption}>
            {t('about.caption')}
            <svg className={styles.heart} viewBox="0 0 24 22" aria-hidden="true">
              <path d="M12 20 C 4 14 1.5 9.5 3 6 C 4.6 2.4 9.6 2.2 12 6.4 C 14.4 2.2 19.4 2.4 21 6 C 22.5 9.5 20 14 12 20 Z" />
            </svg>
          </figcaption>
          <span className={styles.tag} lang="ja" aria-hidden="true">
            私について
          </span>
        </figure>
      </div>

      {/* frente */}
      <Layer depth={-10} className={styles.maneki}>
        <Art image={collageImages.maneki} className={styles.maneki__img} />
      </Layer>
      <Layer depth={-14} className={styles.kitsune}>
        <Art image={collageImages.kitsune} className={styles.kitsune__img} />
      </Layer>

      <p className={styles.me} aria-hidden="true">
        {t('about.me')}
        <svg viewBox="0 0 64 56">
          <path d="M6 6 C 18 28, 36 42, 56 46 M44 36 L56 46 L42 52" />
        </svg>
      </p>
    </div>
  );
}
