import { useLayoutEffect, useRef } from 'react';
import { gsap, BRUSH, REDUCED } from './gsapLab';
import s from './lab.module.css';

// Uma forma só, três estados: gota de tinta, sol (círculo) e pétala.
// O MorphSVG casa os pontos dos caminhos e interpola o contorno.
const DROP =
  'M200 70 C236 128 292 176 292 242 C292 296 251 334 200 334 C149 334 108 296 108 242 C108 176 164 128 200 70 Z';
const SUN =
  'M200 80 C266 80 320 134 320 200 C320 266 266 320 200 320 C134 320 80 266 80 200 C80 134 134 80 200 80 Z';
const PETAL =
  'M200 66 C226 60 262 96 268 150 C276 222 244 300 200 338 C156 300 124 222 132 150 C138 96 174 60 200 92 Z';

const STEPS = [
  { d: SUN, label: '日 · sol' },
  { d: PETAL, label: '桜 · pétala' },
  { d: DROP, label: '墨 · gota' },
];

export default function MorphDemo() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (REDUCED) return undefined;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { duration: 1.1, ease: BRUSH } });
      const label = ref.current.querySelector('[data-label]');
      STEPS.forEach((step) => {
        tl.to('[data-shape]', { morphSVG: { shape: step.d, type: 'rotational' } }, '+=0.45')
          .to(label, { opacity: 0, duration: 0.2 }, '<')
          .call(() => (label.textContent = step.label), null, '<0.2')
          .to(label, { opacity: 1, duration: 0.3 }, '<');
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={s.morph}>
      <svg viewBox="0 0 400 400" aria-hidden="true">
        <path data-shape d={DROP} fill="var(--c-red-fill)" />
      </svg>
      <span className="jp" data-label>
        墨 · gota
      </span>
    </div>
  );
}
