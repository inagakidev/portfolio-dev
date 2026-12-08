import ResponsiveImage from '../ui/ResponsiveImage';
import { Heart } from './Doodles';
import styles from './Polaroid.module.css';

// Foto em moldura polaroid com fitas adesivas. Sem `image`, mostra um espaço
// reservado: basta passar outra imagem para trocar a fotografia.
export default function Polaroid({ image, alt, signature, className = '' }) {
  return (
    <figure className={`${styles.polaroid} ${className}`}>
      <span className={`${styles.tape} ${styles['tape--left']}`} aria-hidden="true" />
      <span className={`${styles.tape} ${styles['tape--right']}`} aria-hidden="true" />
      <div className={styles.photo}>
        {image ? (
          <ResponsiveImage
            image={image}
            alt={alt}
            className={styles.img}
            loading="eager"
            sizes="(max-width: 700px) 72vw, 340px"
          />
        ) : (
          <div className={styles.placeholder} role="img" aria-label={alt}>
            <span>sua foto aqui</span>
          </div>
        )}
      </div>
      <figcaption className={styles.caption}>
        {signature}
        <Heart className={styles.heart} />
      </figcaption>
    </figure>
  );
}
