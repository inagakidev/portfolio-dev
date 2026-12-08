// Ilustrações e rabiscos do scrapbook. Todos são decorativos (aria-hidden)
// e pintados com as variáveis do tema (--sb-*), então trocam de cor sozinhos.

const svgProps = { 'aria-hidden': true, focusable: 'false' };

export function Sparkle({ className, style }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} {...svgProps}>
      <path
        d="M12 0 C 12.9 7.6 16.4 11.1 24 12 C 16.4 12.9 12.9 16.4 12 24 C 11.1 16.4 7.6 12.9 0 12 C 7.6 11.1 11.1 7.6 12 0 Z"
        fill="currentColor"
      />
    </svg>
  );
}

// Brilho de quatro pontas só com contorno, para variar o ritmo.
export function SparkleOutline({ className, style }) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} {...svgProps}>
      <path
        d="M12 1.5 C 12.8 8 16 11.2 22.5 12 C 16 12.8 12.8 16 12 22.5 C 11.2 16 8 12.8 1.5 12 C 8 11.2 11.2 8 12 1.5 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Sublinhado de pincel sob a palavra em destaque; o traço se desenha ao carregar.
export function BrushUnderline({ className }) {
  return (
    <svg viewBox="0 0 320 34" preserveAspectRatio="none" className={className} {...svgProps}>
      <path
        d="M4 22 C 60 12 150 8 316 14"
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
        strokeLinecap="round"
        pathLength="1"
        data-draw
      />
      <path
        d="M40 30 C 120 21 210 20 290 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        opacity="0.55"
        pathLength="1"
        data-draw
      />
    </svg>
  );
}

// Laço feito à mão em volta do rótulo "Sobre mim".
export function Lasso({ className }) {
  return (
    <svg viewBox="0 0 260 90" preserveAspectRatio="none" className={className} {...svgProps}>
      <path
        d="M196 14 C 150 2 60 8 24 34 C -4 56 30 82 110 80 C 190 78 254 58 250 32 C 247 14 200 6 150 10"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        pathLength="1"
        data-draw
      />
    </svg>
  );
}

export function HandArrow({ className }) {
  return (
    <svg viewBox="0 0 80 64" className={className} {...svgProps}>
      <path
        d="M4 10 C 30 2 62 12 64 50 M52 40 L64 54 L74 40"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Heart({ className }) {
  return (
    <svg viewBox="0 0 24 22" className={className} {...svgProps}>
      <path
        d="M12 20 C 4 14 1.5 9.5 3 6 C 4.6 2.4 9.6 2.2 12 6.4 C 14.4 2.2 19.4 2.4 21 6 C 22.5 9.5 20 14 12 20 Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Mancha de tinta irregular atrás da fotografia.
export function InkBlob({ className, ...rest }) {
  return (
    <svg viewBox="0 0 200 200" className={className} {...svgProps} {...rest}>
      <path
        d="M104 6 C 148 4 192 34 196 86 C 200 136 170 190 112 194 C 58 198 12 166 6 112 C 0 60 46 8 104 6 Z"
        fill="currentColor"
      />
    </svg>
  );
}

// Pincelada larga e seca, usada como faixa de colagem.
export function BrushStroke({ className, ...rest }) {
  return (
    <svg
      viewBox="0 0 400 120"
      preserveAspectRatio="none"
      className={className}
      {...svgProps}
      {...rest}
    >
      <path
        d="M6 70 C 60 30 140 18 220 22 C 300 26 360 14 396 6 L 392 40 C 340 56 300 64 230 70 C 150 76 80 92 14 116 Z"
        fill="currentColor"
      />
      <path
        d="M40 96 C 120 70 200 66 300 58"
        fill="none"
        stroke="var(--sb-paper)"
        strokeWidth="1.4"
        opacity="0.35"
      />
      <path
        d="M30 84 C 110 54 210 48 360 32"
        fill="none"
        stroke="var(--sb-paper)"
        strokeWidth="1"
        opacity="0.25"
      />
    </svg>
  );
}

// Monte Fuji em linha, no canto inferior. No escuro ganha uma lua.
export function Fuji({ className }) {
  return (
    <svg viewBox="0 0 300 120" className={className} {...svgProps}>
      <circle cx="270" cy="56" r="11" fill="currentColor" opacity="0.5" data-moon />
      <path
        d="M0 120 L 98 44 C 106 38 120 36 128 42 L 150 56 L 168 44 C 176 38 188 40 196 46 L 300 120 Z"
        fill="currentColor"
        opacity="0.38"
      />
      <path
        d="M98 44 C 106 38 120 36 128 42 L 150 56 L 168 44 C 176 38 188 40 196 46 L 176 58 L 164 52 L 150 64 L 132 52 L 116 60 Z"
        fill="var(--sb-paper)"
        opacity="0.9"
      />
      <path
        d="M-10 120 L 60 78 L 110 120 Z M 200 120 L 250 90 L 310 120 Z"
        fill="currentColor"
        opacity="0.22"
      />
    </svg>
  );
}

// Gatinho espiando atrás da polaroid: traço simples, sem cara de mascote.
export function CatSticker({ className }) {
  return (
    <svg viewBox="0 0 90 70" className={className} {...svgProps}>
      <path
        d="M10 70 L 10 30 L 6 8 L 26 20 C 36 16 54 16 64 20 L 84 8 L 80 30 L 80 70 Z"
        fill="var(--sb-card)"
        stroke="var(--sb-ink)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path d="M12 14 L 22 22 M 78 14 L 68 22" stroke="var(--sb-lav)" strokeWidth="4" />
      <path
        d="M30 38 C 32 34 36 34 38 38 M 52 38 C 54 34 58 34 60 38"
        fill="none"
        stroke="var(--sb-ink)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d="M41 46 C 43 49 47 49 49 46"
        fill="none"
        stroke="var(--sb-ink)"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <ellipse cx="26" cy="46" rx="4" ry="2.4" fill="var(--sb-accent-2)" opacity="0.45" />
      <ellipse cx="64" cy="46" rx="4" ry="2.4" fill="var(--sb-accent-2)" opacity="0.45" />
      <path
        d="M2 44 L 18 46 M 2 52 L 18 50 M 88 44 L 72 46 M 88 52 L 72 50"
        stroke="var(--sb-ink)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function SwirlLine({ className }) {
  return (
    <svg viewBox="0 0 300 160" preserveAspectRatio="none" className={className} {...svgProps}>
      <path
        d="M4 120 C 60 150 150 150 210 110 C 260 76 240 20 190 30 C 150 38 160 96 220 110 C 260 120 290 100 296 80"
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// Sinais de "atenção" desenhados à mão, sobre a primeira pasta.
export function Spark3({ className }) {
  return (
    <svg viewBox="0 0 40 24" className={className} {...svgProps}>
      <path
        d="M6 22 L 2 12 M 20 20 L 20 4 M 34 22 L 38 12"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}
