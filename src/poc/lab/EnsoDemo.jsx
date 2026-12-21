import { useLayoutEffect, useRef } from 'react';
import { gsap, BRUSH, HANKO, REDUCED } from './gsapLab';
import s from './lab.module.css';

// O ensō como traço vetorial: três passadas do pincel, cada uma mais fina,
// desenhadas pelo DrawSVG. O filtro de ruído desfaz a borda, como pincel
// seco. No fim, o carimbo (hanko) bate. Serve de marca de capítulo ou de
// carregamento, sem depender da imagem do hero.
const ARC = 'M 268 96 A 140 140 0 1 1 214 68';

export default function EnsoDemo() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (REDUCED) return undefined;
    const el = ref.current;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.fromTo(
        '[data-pass="1"]',
        { drawSVG: '0% 0%' },
        { drawSVG: '0% 100%', duration: 1.5, ease: BRUSH },
      )
        .fromTo(
          '[data-pass="2"]',
          { drawSVG: '0% 0%' },
          { drawSVG: '0% 82%', duration: 1.3, ease: BRUSH },
          0.08,
        )
        .fromTo(
          '[data-pass="3"]',
          { drawSVG: '6% 6%' },
          { drawSVG: '6% 64%', duration: 1.1, ease: BRUSH },
          0.14,
        )
        .from(
          '[data-hanko]',
          { scale: 1.9, opacity: 0, rotate: -14, duration: 0.45, ease: HANKO },
          '-=0.25',
        )
        .from('[data-label] > *', { opacity: 0, y: 10, duration: 0.5, stagger: 0.08 }, '-=0.1');
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={s.enso}>
      <svg viewBox="0 0 400 400" className={s.enso__svg} aria-hidden="true">
        <defs>
          <filter id="lab-dry" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.035 0.6" numOctaves="2" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="9" />
          </filter>
        </defs>
        <g fill="none" strokeLinecap="round" filter="url(#lab-dry)" stroke="var(--c-ink)">
          <path data-pass="1" d={ARC} strokeWidth="26" />
          <path data-pass="2" d={ARC} strokeWidth="14" opacity="0.55" transform="translate(3 -2)" />
          <path data-pass="3" d={ARC} strokeWidth="5" opacity="0.4" transform="translate(-9 6)" />
        </g>
      </svg>
      <span className={s.hanko} data-hanko aria-hidden="true">
        稲
      </span>
      <div className={s.enso__label} data-label>
        <span className="eyebrow">Capítulo 02</span>
        <strong>Projetos</strong>
      </div>
    </div>
  );
}
