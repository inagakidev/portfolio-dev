// Ilustrações em traço das pastas. Tinta + preenchimento lavanda, como
// adesivos desenhados à mão.
const ink = {
  stroke: 'var(--sb-ink)',
  strokeWidth: 2.4,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

function Laptop() {
  return (
    <>
      <path
        d="M22 70 32 18c1-4 4-6 8-6h52c4 0 6 3 5 7l-10 51Z"
        fill="var(--sb-lav-soft)"
        {...ink}
      />
      <path d="M30 64 38 22h50l-8 42Z" fill="var(--sb-paper-hi)" {...ink} />
      <path d="M8 80c-2 0-3-2-1-4l14-8h70l-8 9c-1 2-3 3-5 3Z" fill="var(--sb-lav)" {...ink} />
      <path
        d="M62 54c-8-5-12-9-12-13 0-3 2-6 5-6 2 0 4 1 5 3 2-2 4-3 6-3 3 0 5 3 4 6-1 4-4 8-8 13Z"
        fill="var(--sb-pink)"
        {...ink}
        strokeWidth="2"
      />
    </>
  );
}

function Torii() {
  return (
    <>
      <ellipse cx="56" cy="82" rx="46" ry="7" fill="var(--sb-lav-soft)" />
      <path d="M8 16c30 6 66 6 96 0l-3 10c-28 5-62 5-90 0Z" fill="var(--sb-red)" {...ink} />
      <path d="M18 36h76" {...ink} strokeWidth="5" stroke="var(--sb-red)" />
      <path d="M18 36h76" {...ink} fill="none" />
      <path d="M30 26v54M82 26v54" {...ink} strokeWidth="7" stroke="var(--sb-red)" />
      <path d="M26 80h10M78 80h10" {...ink} />
      <path d="M50 28v8h12v-8" {...ink} fill="none" />
    </>
  );
}

function Notebook() {
  return (
    <>
      <rect x="20" y="8" width="58" height="74" rx="6" fill="var(--sb-lav-soft)" {...ink} />
      <path d="M14 18h10M14 30h10M14 42h10M14 54h10M14 66h10" {...ink} />
      <path
        d="M49 56c-9-6-13-10-13-15 0-3 2-6 6-6 3 0 5 2 7 4 2-2 4-4 7-4 4 0 6 3 5 7-1 4-4 8-12 14Z"
        fill="var(--sb-pink)"
        {...ink}
        strokeWidth="2"
      />
      <path d="M92 14 100 20 80 74l-9 6 1-11Z" fill="var(--sb-lav)" {...ink} />
    </>
  );
}

function Books() {
  return (
    <>
      <rect x="10" y="62" width="84" height="16" rx="3" fill="var(--sb-lav-deep)" {...ink} />
      <rect x="16" y="46" width="74" height="16" rx="3" fill="var(--sb-lav)" {...ink} />
      <rect x="8" y="30" width="80" height="16" rx="3" fill="var(--sb-lav-soft)" {...ink} />
      <path d="M22 70h40M28 54h34M20 38h34" {...ink} strokeWidth="1.6" />
      <path d="M48 10 76 18 48 26 20 18Z" fill="var(--sb-ink)" {...ink} />
      <path d="M32 21v6c8 4 24 4 32 0v-6" {...ink} fill="none" />
      <path d="M74 18v10" {...ink} />
    </>
  );
}

const ARTS = { laptop: Laptop, torii: Torii, notebook: Notebook, books: Books };

export default function FolderArt({ name, className }) {
  const Art = ARTS[name];
  return (
    <svg viewBox="0 0 112 92" className={className} aria-hidden="true" focusable="false">
      <Art />
    </svg>
  );
}
