import { isReducedMotion } from './env';
import s from './Toolbar.module.css';

// Barra só da POC: recomeçar a entrada, alternar movimento reduzido e abrir
// o site atual para comparar. Fica fora da composição, num canto.
export default function Toolbar() {
  const reduced = isReducedMotion();
  const forced = new URLSearchParams(window.location.search).get('reduced') === '1';

  const restart = () => {
    window.scrollTo(0, 0);
    window.location.reload();
  };

  return (
    <nav className={s.bar} aria-label="Controles da POC">
      <span className={s.tag}>POC · Motion</span>
      <button type="button" className={s.btn} onClick={restart}>
        Rever entrada
      </button>
      <a className={s.btn} href={forced ? '?' : '?reduced=1'}>
        Movimento reduzido: {reduced ? 'on' : 'off'}
      </a>
      <a className={s.btn} href="/">
        Ver original
      </a>
    </nav>
  );
}
