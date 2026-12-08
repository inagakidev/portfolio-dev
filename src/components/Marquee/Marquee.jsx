import { useRef } from 'react';
import { TbFlower } from 'react-icons/tb';
import { stack } from '../../data/stack';
import { initMarqueeAnimation } from '../../animations/sectionAnimations';
import { useAnimation } from '../../hooks/useAnimation';
import styles from './Marquee.module.css';

const ITEMS = [...stack.marquee, ...stack.marquee];

function Group() {
  return (
    <div className={styles.group}>
      {ITEMS.map((item, i) => (
        <span key={i} className={styles.item}>
          {item}
          <TbFlower className={styles.flower} aria-hidden="true" />
        </span>
      ))}
    </div>
  );
}

// Faixa de tecnologias que corre com o scroll, entre o About e os Projetos.
export default function Marquee() {
  const ref = useRef(null);
  useAnimation(ref, initMarqueeAnimation);

  return (
    <div ref={ref} className={styles.marquee} aria-hidden="true">
      <div className={styles.track} data-anim="marquee">
        <Group />
        <Group />
      </div>
    </div>
  );
}
