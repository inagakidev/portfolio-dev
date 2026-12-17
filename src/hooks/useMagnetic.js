import { useEffect } from 'react';
import { gsap } from '../lib/gsap';

// Botão magnético: dentro de um raio em volta do botão, ele anda parte do
// caminho até o cursor e o conteúdo ([data-magnetic-inner]) anda um pouco
// mais, o que dá profundidade. Ao sair, volta com uma mola.
// Só com mouse e sem preferência por menos movimento.
const QUERY = '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';

export function useMagnetic(
  containerRef,
  { pull = 0.2, inner = 0.12, radius = 1.4, max = 12 } = {},
) {
  useEffect(() => {
    const media = window.matchMedia(QUERY);
    const root = containerRef.current;
    if (!media.matches || !root) return undefined;

    const items = [...root.querySelectorAll('[data-magnetic]')].map((el) => ({
      el,
      inner: el.querySelector('[data-magnetic-inner]'),
      active: false,
    }));
    if (!items.length) return undefined;

    let frame = 0;
    const onMove = (event) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        for (const item of items) {
          const rect = item.el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = event.clientX - cx;
          const dy = event.clientY - cy;
          const reach = (Math.max(rect.width, rect.height) / 2) * radius;
          if (Math.hypot(dx, dy) < reach) {
            item.active = true;
            gsap.to(item.el, { x: dx * pull, y: dy * pull, duration: 0.5, ease: 'power3.out' });
            if (item.inner) {
              gsap.to(item.inner, {
                x: dx * inner,
                y: dy * inner,
                duration: 0.5,
                ease: 'power3.out',
              });
            }
          } else if (item.active) {
            item.active = false;
            const back = { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.45)' };
            gsap.to(item.el, back);
            if (item.inner) gsap.to(item.inner, back);
          }
        }
      });
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      for (const item of items)
        gsap.set([item.el, item.inner].filter(Boolean), { clearProps: 'transform' });
    };
  }, [containerRef, pull, inner, radius, max]);
}
