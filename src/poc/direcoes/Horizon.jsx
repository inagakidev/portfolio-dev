import { useLayoutEffect, useRef } from 'react';
import { gsap } from '../../lib/gsap';
import { isReducedMotion } from '../motion/env';
import s from './Horizon.module.css';

// O sol nasce antes do contato: um disco vermelho cresce do rodapé da faixa
// até cobri-la, e o contato (vermelho) continua dali. Só `transform`, sem
// clip-path: o navegador compõe na GPU e não repinta a tela.
export default function Horizon() {
  const ref = useRef(null);
  const reduced = isReducedMotion();

  useLayoutEffect(() => {
    if (reduced) return undefined;
    const el = ref.current;
    const sun = el.querySelector('[data-sun]');
    const ctx = gsap.context(() => {
      const cover = () => {
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        // raio que alcança os cantos de cima a partir do centro da base
        return (Math.hypot(w / 2, h) * 2) / sun.offsetWidth + 0.05;
      };
      gsap.fromTo(
        sun,
        { scale: 0.35, yPercent: 60 },
        {
          scale: cover,
          yPercent: 50,
          ease: 'power1.in',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            end: 'bottom 55%',
            scrub: 0.4,
            invalidateOnRefresh: true,
          },
        },
      );
    }, el);
    return () => ctx.revert();
  }, [reduced]);

  if (reduced) return null;
  return (
    <div ref={ref} className={s.horizon} aria-hidden="true">
      <span className={s.sun} data-sun />
    </div>
  );
}
