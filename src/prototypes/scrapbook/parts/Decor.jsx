// Peças decorativas do scrapbook, todas em SVG e escondidas de leitores de tela.

const svgProps = { 'aria-hidden': true, focusable: 'false' };

// Brilho de quatro pontas.
export function Sparkle({ className, style }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} {...svgProps}>
      <path
        d="M12 1.5c.6 5.2 2.3 8 10.5 10.5C14.3 14.5 12.6 17.3 12 22.5 11.4 17.3 9.7 14.5 1.5 12 9.7 9.5 11.4 6.7 12 1.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

// Fita adesiva: um retângulo com as pontas rasgadas.
export function Tape({ className, style }) {
  return (
    <svg
      viewBox="0 0 120 34"
      preserveAspectRatio="none"
      className={className}
      style={style}
      {...svgProps}
    >
      <path
        d="M3 4 7 1l4 3 4-3 4 3 4-2 90 1 3 3-2 4 3 4-3 4 3 4-2 4 2 4-3 2-92-1-4 2-4-3-4 3-4-2-3 2-2-4 2-4-2-4 2-4-2-4 2-4Z"
        fill="currentColor"
      />
    </svg>
  );
}

// Elipse feita à mão, em duas voltas que não se fecham.
export function ScribbleRing({ className, style }) {
  return (
    <svg viewBox="0 0 320 120" className={className} style={style} fill="none" {...svgProps}>
      <path
        d="M58 96C14 86 6 58 40 36 86 6 214 4 278 22c40 12 40 42 6 62-44 26-156 30-218 16"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M36 104C66 116 210 118 270 96"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity=".6"
      />
    </svg>
  );
}

// Pincelada embaixo da palavra em destaque.
export function BrushUnderline({ className, style }) {
  return (
    <svg
      viewBox="0 0 300 30"
      preserveAspectRatio="none"
      className={className}
      style={style}
      fill="none"
      {...svgProps}
    >
      <path
        d="M4 18C70 8 170 6 296 12"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M30 26c80-8 170-9 250-6"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        opacity=".55"
      />
    </svg>
  );
}

// Seta desenhada à mão. `variant` muda a curva.
export function HandArrow({ className, style, variant = 'down' }) {
  const d =
    variant === 'down'
      ? 'M6 8C40 2 70 14 74 44c1 10-2 22-6 32'
      : variant === 'right'
        ? 'M4 22C30 10 58 8 92 18'
        : 'M8 30C24 10 52 4 76 14';
  const head =
    variant === 'down'
      ? 'M56 66l12 12 10-15'
      : variant === 'right'
        ? 'M80 8l13 10-13 9'
        : 'M64 4l13 10-15 6';
  return (
    <svg viewBox="0 0 100 86" className={className} style={style} fill="none" {...svgProps}>
      <path d={d} stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d={head}
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Heart({ className, style }) {
  return (
    <svg viewBox="0 0 24 22" className={className} style={style} fill="none" {...svgProps}>
      <path
        d="M12 20C5 15 2 11.5 2 7.4 2 4.4 4.3 2 7.2 2c2 0 3.6 1.1 4.8 2.9C13.2 3.1 14.8 2 16.8 2 19.7 2 22 4.4 22 7.4c0 4.1-3 7.6-10 12.6Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Monte Fuji em aquarela lavanda, com a neve no topo.
export function Mountains({ className, style }) {
  return (
    <svg viewBox="0 0 420 160" className={className} style={style} {...svgProps}>
      <path
        d="M0 160 92 70c14-14 26-14 40 0l58 52 40-30c10-8 20-8 30 0l90 68Z"
        fill="var(--sb-lav)"
      />
      <path d="M92 70c14-14 26-14 40 0l-8 10-10-6-10 9-8-7-12 6Z" fill="var(--sb-snow)" />
      <path d="M0 160 150 104 260 160Z" fill="var(--sb-lav-deep)" opacity=".45" />
    </svg>
  );
}

// Gatinho espiando da borda da foto, em traço.
export function PeekCat({ className, style }) {
  return (
    <svg viewBox="0 0 120 96" className={className} style={style} {...svgProps}>
      <path
        d="M14 96V42L8 10l28 18c8-3 16-4 24-4s16 1 24 4l28-18-6 32v54Z"
        fill="var(--sb-sticker)"
        stroke="var(--sb-ink)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M20 22l10 10M100 22 90 32"
        stroke="var(--sb-pink)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path
        d="M40 58c2-4 8-4 10 0M70 58c2-4 8-4 10 0"
        stroke="var(--sb-ink)"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M54 68c2 3 4 3 6 0 2 3 4 3 6 0"
        stroke="var(--sb-ink)"
        strokeWidth="2.5"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="34" cy="68" r="5" fill="var(--sb-pink)" opacity=".7" />
      <circle cx="86" cy="68" r="5" fill="var(--sb-pink)" opacity=".7" />
      <path
        d="M44 34l4 6M60 30v7M76 34l-4 6"
        stroke="var(--sb-ink)"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
