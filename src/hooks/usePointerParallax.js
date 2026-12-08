import { useEffect } from 'react';
import { prefersReducedMotion } from '../utils/motion';

// Profundidade leve na colagem: elementos com data-depth seguem o ponteiro
// alguns pixels. Só com mouse e sem prefers-reduced-motion.
export function usePointerParallax(ref) {
  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion() || !window.matchMedia('(pointer: fine)').matches) {
      return undefined;
    }
    const layers = [...root.querySelectorAll('[data-depth]')];
    let frame = 0;

    const onMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const x = event.clientX / window.innerWidth - 0.5;
        const y = event.clientY / window.innerHeight - 0.5;
        layers.forEach((el) => {
          const depth = Number(el.dataset.depth) || 0;
          el.style.translate = `${(x * depth).toFixed(2)}px ${(y * depth).toFixed(2)}px`;
        });
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      layers.forEach((el) => {
        el.style.translate = '';
      });
    };
  }, [ref]);
}
