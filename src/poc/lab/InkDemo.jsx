import { useLayoutEffect, useRef } from 'react';
import { portraitImage } from '../../data/images';
import { gsap, BRUSH, REDUCED } from './gsapLab';
import s from './lab.module.css';

// A mesma imagem revelada de dois jeitos, lado a lado.
// - Círculo: `clip-path: circle()`. Barato, borda perfeita.
// - Tinta: máscara SVG com manchas que crescem, deformadas por ruído. A
//   borda escorre como tinta no papel. Custa mais: o filtro é recalculado a
//   cada quadro, então só vale em áreas pequenas e animações curtas.
const BLOBS = [
  { cx: 150, cy: 250, r: 190, at: 0 },
  { cx: 90, cy: 120, r: 120, at: 0.15 },
  { cx: 230, cy: 380, r: 130, at: 0.22 },
  { cx: 250, cy: 90, r: 110, at: 0.3 },
  { cx: 60, cy: 400, r: 110, at: 0.36 },
];

export default function InkDemo() {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (REDUCED) return undefined;
    const el = ref.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-circle]',
        { clipPath: 'circle(0% at 50% 55%)' },
        { clipPath: 'circle(90% at 50% 55%)', duration: 1.5, ease: BRUSH },
      );
      BLOBS.forEach((blob, i) => {
        gsap.fromTo(
          `[data-blob="${i}"]`,
          { attr: { r: 0 } },
          { attr: { r: blob.r }, duration: 1.5, delay: blob.at, ease: 'power2.out' },
        );
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className={s.ink}>
      <figure>
        <div className={s.ink__frame} data-circle>
          <img src={portraitImage.src} alt="" />
        </div>
        <figcaption>Círculo · clip-path</figcaption>
      </figure>
      <figure>
        <svg viewBox="0 0 300 450" className={s.ink__frame} aria-hidden="true">
          <defs>
            <filter id="lab-bleed" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="7" />
              <feDisplacementMap in="SourceGraphic" scale="70" />
              <feGaussianBlur stdDeviation="3" />
            </filter>
            <mask id="lab-ink-mask">
              <g fill="#fff" filter="url(#lab-bleed)">
                {BLOBS.map((blob, i) => (
                  <circle
                    key={i}
                    data-blob={i}
                    cx={blob.cx}
                    cy={blob.cy}
                    r={REDUCED ? blob.r : 0}
                  />
                ))}
              </g>
            </mask>
          </defs>
          <rect width="300" height="450" fill="var(--c-rose)" mask="url(#lab-ink-mask)" />
          <image
            href={portraitImage.src}
            width="300"
            height="450"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#lab-ink-mask)"
          />
        </svg>
        <figcaption>Tinta · máscara SVG com ruído</figcaption>
      </figure>
    </div>
  );
}
