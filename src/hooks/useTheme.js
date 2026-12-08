import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  applyTheme,
  getCurrentTheme,
  getStoredTheme,
  storeTheme,
  watchSystemTheme,
} from '../theme/theme';
import { prefersReducedMotion } from '../utils/motion';

const REVEAL_MS = 700;

// Raio que cobre a tela inteira a partir do ponto (x, y).
function coverRadius(x, y) {
  return Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
}

export function useTheme() {
  const [theme, setTheme] = useState(() =>
    typeof document === 'undefined' ? 'light' : getCurrentTheme(),
  );

  // Sem escolha salva, o site acompanha o sistema (inclusive se mudar com a página aberta).
  useEffect(
    () =>
      watchSystemTheme((next) => {
        if (getStoredTheme()) return;
        applyTheme(next);
        setTheme(next);
      }),
    [],
  );

  const toggleTheme = useCallback(
    (event) => {
      const next = theme === 'dark' ? 'light' : 'dark';
      const commit = () => {
        applyTheme(next);
        flushSync(() => setTheme(next));
      };
      storeTheme(next);

      if (!document.startViewTransition || prefersReducedMotion()) {
        commit();
        return;
      }

      // O tema novo nasce num círculo a partir do botão, como a abertura da hero.
      const rect = event?.currentTarget?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 40;
      const y = rect ? rect.top + rect.height / 2 : 40;
      const transition = document.startViewTransition(commit);

      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${coverRadius(x, y)}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: REVEAL_MS,
              easing: 'cubic-bezier(0.77, 0, 0.18, 1)',
              pseudoElement: '::view-transition-new(root)',
            },
          );
        })
        .catch(() => {});
    },
    [theme],
  );

  return { theme, toggleTheme };
}
