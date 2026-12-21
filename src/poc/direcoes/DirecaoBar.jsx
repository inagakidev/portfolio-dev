import { isReducedMotion } from '../motion/env';
import s from './DirecaoBar.module.css';

const LINKS = [
  { id: 'a', short: 'A', label: 'Refino', href: '/poc/direcao-a.html' },
  { id: 'b', short: 'B', label: 'Cinema', href: '/poc/motion.html' },
  { id: 'c', short: 'C', label: 'Híbrida', href: '/poc/direcao-c.html' },
  { id: 'site', short: 'Site', label: 'atual', href: '/' },
];

// Barra só dos protótipos: troca entre as três direções e o site atual,
// recomeça a entrada e liga o movimento reduzido. `?bar=0` esconde a barra
// (prints e vídeos).
export default function DirecaoBar({ current }) {
  const reduced = isReducedMotion();
  const params = new URLSearchParams(window.location.search);
  const forced = params.get('reduced') === '1';
  if (params.get('bar') === '0') return null;

  const restart = () => {
    window.scrollTo(0, 0);
    window.location.reload();
  };

  return (
    <nav className={s.bar} aria-label="Direções do protótipo">
      {LINKS.map((link) => (
        <a
          key={link.id}
          className={s.btn}
          href={link.href}
          aria-current={link.id === current ? 'page' : undefined}
        >
          {link.short}
          <span className={s.long}> · {link.label}</span>
        </a>
      ))}
      <span className={`${s.sep} ${s.long}`} aria-hidden="true" />
      <button type="button" className={`${s.btn} ${s.long}`} onClick={restart}>
        Rever entrada
      </button>
      <a className={`${s.btn} ${s.long}`} href={forced ? '?' : '?reduced=1'}>
        Menos movimento: {reduced ? 'on' : 'off'}
      </a>
    </nav>
  );
}
