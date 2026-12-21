import { useEffect } from 'react';
import { ScrollTrigger } from '../../lib/gsap';

// Recalcula as posições do scroll quando as fontes chegam e quando a altura
// da página assenta (card do GitHub, imagens lazy).
export function useStableRefresh() {
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    const main = document.getElementById('main');
    let timer = 0;
    let last = main.offsetHeight;
    const ro = new ResizeObserver(() => {
      if (Math.abs(main.offsetHeight - last) < 2) return;
      last = main.offsetHeight;
      clearTimeout(timer);
      timer = setTimeout(refresh, 200);
    });
    ro.observe(main);
    return () => {
      clearTimeout(timer);
      ro.disconnect();
      window.removeEventListener('load', refresh);
    };
  }, []);
}
