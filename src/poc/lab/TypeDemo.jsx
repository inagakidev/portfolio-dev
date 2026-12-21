import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, SplitText, SETTLE, REDUCED } from './gsapLab';
import s from './lab.module.css';

const MODES = [
  { id: 'lines', label: 'Linhas por máscara' },
  { id: 'chars', label: 'Letra a letra' },
  { id: 'ink', label: 'Tinta assentando' },
];

// Três jeitos de o mesmo título entrar. O SplitText quebra o texto em linhas
// e letras e cria a máscara de cada linha; leitores de tela continuam lendo
// a frase inteira (ele aplica aria-label no elemento e esconde os pedaços).
function Title({ mode }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    if (REDUCED) return undefined;
    const el = ref.current;
    const ctx = gsap.context(() => {
      const split = SplitText.create(el.querySelector('h3'), {
        type: 'lines,chars',
        mask: 'lines',
      });
      const kana = SplitText.create(el.querySelector('[data-kana]'), { type: 'chars' });
      if (mode === 'lines') {
        gsap.from(split.lines, { yPercent: 110, duration: 1.1, stagger: 0.12, ease: SETTLE });
      } else if (mode === 'chars') {
        gsap.from(split.chars, {
          yPercent: 110,
          rotate: 6,
          duration: 0.9,
          stagger: 0.028,
          ease: SETTLE,
        });
      } else {
        // a tinta molhada: cada letra chega borrada e mais larga, e seca
        gsap.from(split.chars, {
          opacity: 0,
          filter: 'blur(10px)',
          scale: 1.25,
          duration: 0.9,
          stagger: { each: 0.03, from: 'start' },
          ease: 'power2.out',
        });
      }
      gsap.from(kana.chars, { opacity: 0, y: 8, duration: 0.5, stagger: 0.05, delay: 0.7 });
      gsap.from(el.querySelector('p'), { opacity: 0, y: 16, duration: 0.7, delay: 0.9 });
    }, el);
    return () => ctx.revert();
  }, [mode]);

  return (
    <div ref={ref} className={s.type}>
      <h3 className="section-heading">
        Criando interfaces que fazem <em>sentido</em>.
      </h3>
      <span className={`jp ${s.type__kana}`} lang="ja" data-kana aria-hidden="true">
        アマンダ・イナガキ
      </span>
      <p>
        Sou desenvolvedora front-end e vejo o design e o código como aliados para criar experiências
        intuitivas, acessíveis e criativas.
      </p>
    </div>
  );
}

export default function TypeDemo() {
  const [mode, setMode] = useState('lines');
  return (
    <>
      <div className={s.tabs} role="group" aria-label="Variação">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            className={s.tab}
            aria-pressed={mode === m.id}
            onClick={() => setMode(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>
      <Title key={mode} mode={mode} />
    </>
  );
}
