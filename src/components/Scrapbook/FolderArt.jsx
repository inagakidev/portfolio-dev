// Ilustrações das quatro pastas, em traço de caneta com preenchimento lavanda.
const stroke = {
  stroke: 'var(--sb-ink)',
  strokeWidth: 2,
  strokeLinejoin: 'round',
  strokeLinecap: 'round',
};

function Laptop() {
  return (
    <g {...stroke}>
      <path d="M22 16 L 86 10 L 92 62 L 28 68 Z" fill="var(--sb-lav-soft)" />
      <path d="M29 22 L 81 17 L 85 56 L 33 61 Z" fill="var(--sb-lav)" />
      <path
        d="M57 48 C 49 42 47 36 51 33 C 54 31 57 33 57 36 C 57 33 60 31 63 33 C 67 36 65 42 57 48 Z"
        fill="var(--sb-card)"
      />
      <path d="M28 68 L 92 62 L 110 78 L 42 86 Z" fill="var(--sb-lav-soft)" />
      <path d="M42 86 L 110 78 L 110 82 L 42 90 Z" fill="var(--sb-lav)" />
      <path d="M48 76 L 92 71 M 54 81 L 98 76" strokeWidth="1.4" opacity="0.55" />
    </g>
  );
}

function Torii() {
  return (
    <g {...stroke}>
      <path
        d="M14 92 C 10 84 18 78 26 82 C 28 74 40 72 44 80 C 50 76 58 80 56 88 Z"
        fill="var(--sb-card)"
        strokeWidth="1.6"
      />
      <path
        d="M66 92 C 64 84 72 80 78 84 C 82 76 94 76 96 84 C 104 82 110 88 106 94 Z"
        fill="var(--sb-card)"
        strokeWidth="1.6"
      />
      <path d="M33 36 L 39 36 L 41 88 L 31 88 Z" fill="var(--sb-red)" />
      <path d="M81 36 L 87 36 L 89 88 L 79 88 Z" fill="var(--sb-red)" />
      <path d="M22 50 L 98 50 L 98 56 L 22 56 Z" fill="var(--sb-red)" />
      <path d="M56 38 L 64 38 L 64 50 L 56 50 Z" fill="var(--sb-red)" />
      <path d="M18 32 L 102 32 L 100 38 L 20 38 Z" fill="var(--sb-red)" />
      <path d="M6 20 C 40 30 80 30 114 20 L 110 30 C 80 36 40 36 10 30 Z" fill="var(--sb-ink)" />
    </g>
  );
}

function Notebook() {
  return (
    <g {...stroke}>
      <g transform="rotate(-8 56 50)">
        <rect x="34" y="12" width="52" height="72" rx="4" fill="var(--sb-card)" />
        <rect x="28" y="10" width="52" height="72" rx="4" fill="var(--sb-lav)" />
        {[18, 28, 38, 48, 58, 68].map((y) => (
          <path key={y} d={`M24 ${y} C 20 ${y + 2} 22 ${y + 7} 31 ${y + 5}`} fill="none" />
        ))}
        <path
          d="M56 58 C 44 50 42 42 47 38 C 51 35 55 38 56 42 C 57 38 61 35 65 38 C 70 42 68 50 56 58 Z"
          fill="var(--sb-card)"
        />
      </g>
      <path d="M96 16 L 104 20 L 84 82 L 78 86 L 77 79 Z" fill="var(--sb-purple)" />
      <path d="M96 16 L 104 20 L 101 28 L 93 24 Z" fill="var(--sb-ink)" />
    </g>
  );
}

function Books() {
  return (
    <g {...stroke}>
      <rect x="14" y="66" width="88" height="18" rx="3" fill="var(--sb-purple)" />
      <path d="M20 72 L 96 72 M 20 78 L 96 78" stroke="var(--sb-card)" strokeWidth="1.4" />
      <rect x="22" y="50" width="76" height="16" rx="3" fill="var(--sb-lav)" />
      <rect x="18" y="35" width="78" height="15" rx="3" fill="var(--sb-card)" />
      <path d="M26 35 L 26 50 M 88 50 L 88 66" strokeWidth="1.4" />
      <path d="M70 50 L 70 60 L 74 56 L 78 60 L 78 50" fill="var(--sb-red)" />
      <path d="M36 24 L 60 14 L 84 24 L 60 34 Z" fill="var(--sb-ink)" />
      <path d="M46 28 L 46 34 C 52 38 68 38 74 34 L 74 28" fill="var(--sb-ink)" />
      <path d="M84 24 L 84 34" />
      <circle cx="84" cy="36" r="2" fill="var(--sb-lav)" />
    </g>
  );
}

const ART = { laptop: Laptop, torii: Torii, notebook: Notebook, books: Books };

export default function FolderArt({ name, className }) {
  const Art = ART[name];
  return (
    <svg viewBox="0 0 120 100" className={className} aria-hidden="true" focusable="false">
      {Art ? <Art /> : null}
    </svg>
  );
}
