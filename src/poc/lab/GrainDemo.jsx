import { useState } from 'react';
import s from './lab.module.css';

// Grão de papel: um ruído SVG gerado uma vez, repetido como fundo, e uma
// camada que salta de posição em passos (steps), como grão de filme. O
// filtro não é recalculado; só o transform muda.
const NOISE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

export default function GrainDemo() {
  const [mode, setMode] = useState('still');
  return (
    <>
      <div className={s.tabs} role="group" aria-label="Variação">
        {[
          ['off', 'Sem grão'],
          ['still', 'Grão parado'],
          ['live', 'Grão vivo'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            className={s.tab}
            aria-pressed={mode === id}
            onClick={() => setMode(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={s.grain}>
        <div className={s.grain__card}>
          <span className="eyebrow">Papel · 和紙</span>
          <strong className="section-heading">
            Vamos <em>conversar</em>?
          </strong>
        </div>
        {mode !== 'off' && (
          <span
            className={`${s.grain__layer} ${mode === 'live' ? s['grain__layer--live'] : ''}`}
            style={{ backgroundImage: NOISE }}
            aria-hidden="true"
          />
        )}
      </div>
    </>
  );
}
