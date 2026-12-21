import { useEffect, useRef, useState } from 'react';
import s from './lab.module.css';

// Moldura de cada demonstração: só monta o conteúdo quando entra na tela e
// remonta ao clicar em "Repetir". `children` é uma função que recebe o
// número da execução.
export default function Demo({ n, title, jp, technique, where, cost, deps = 'Nenhuma', children }) {
  const ref = useRef(null);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRun((value) => value || 1);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={s.demo} id={`demo-${n}`}>
      <header className={s.demo__head}>
        <p className={s.demo__n}>
          {n}
          <span className="jp" lang="ja" aria-hidden="true">
            {jp}
          </span>
        </p>
        <h2 className={s.demo__title}>{title}</h2>
        <button type="button" className={s.replay} onClick={() => setRun((value) => value + 1)}>
          Repetir
        </button>
      </header>
      <div className={s.stage}>{run ? <div key={run}>{children(run)}</div> : null}</div>
      <dl className={s.facts}>
        <div>
          <dt>Técnica</dt>
          <dd>{technique}</dd>
        </div>
        <div>
          <dt>Onde entraria</dt>
          <dd>{where}</dd>
        </div>
        <div>
          <dt>Custo</dt>
          <dd>{cost}</dd>
        </div>
        <div>
          <dt>Dependência nova</dt>
          <dd>{deps}</dd>
        </div>
      </dl>
    </section>
  );
}
