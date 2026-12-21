import { useEffect, useRef } from 'react';
import { hasFinePointer } from '../motion/env';
import { gsap, HANKO, REDUCED } from './gsapLab';
import s from './lab.module.css';

// Botão magnético: com mouse, o botão cede alguns pixels na direção do
// ponteiro (quickTo reaproveita um tween por eixo). O toque e o teclado não
// dependem disso: ao pressionar, o carimbo "bate" em qualquer dispositivo.
function Magnet({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (REDUCED) return undefined;
    const press = () =>
      gsap.fromTo(el, { scale: 0.92 }, { scale: 1, duration: 0.5, ease: HANKO, overwrite: 'auto' });
    el.addEventListener('pointerdown', press);
    el.addEventListener('keydown', press);
    let move;
    let leave;
    if (hasFinePointer()) {
      const x = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' });
      const y = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' });
      move = (event) => {
        const box = el.getBoundingClientRect();
        x((event.clientX - (box.left + box.width / 2)) * 0.35);
        y((event.clientY - (box.top + box.height / 2)) * 0.35);
      };
      leave = () => {
        x(0);
        y(0);
      };
      el.parentElement.addEventListener('pointermove', move);
      el.parentElement.addEventListener('pointerleave', leave);
    }
    const zone = el.parentElement;
    return () => {
      el.removeEventListener('pointerdown', press);
      el.removeEventListener('keydown', press);
      if (move) {
        zone.removeEventListener('pointermove', move);
        zone.removeEventListener('pointerleave', leave);
      }
      gsap.killTweensOf(el);
    };
  }, []);

  return (
    <span className={s.magnet__zone}>
      <button ref={ref} type="button" className={s.magnet__btn}>
        {children}
      </button>
    </span>
  );
}

export default function MagnetDemo() {
  return (
    <div className={s.magnet}>
      <Magnet>Fale comigo</Magnet>
      <Magnet>Ver projetos</Magnet>
    </div>
  );
}
