import { useEffect, useRef, useState } from 'react';
import styles from './MorphWord.module.css';

// Uma palavra que troca sozinha entre parênteses, como uma legenda viva.
// a: as letras passam por katakana antes de assentar (decodificação).
// b: a palavra rola na vertical, como um carimbo trocando de tipo.
// Sem movimento (prefers-reduced-motion) fica parada na primeira palavra.

const KATAKANA =
  'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン';
const HOLD = 2600;
const DECODE = 900;

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Só gira enquanto a palavra está na tela e a aba está visível.
function useTicker(ref, words, onTick, delay) {
  useEffect(() => {
    if (words.length < 2 || reduced()) return undefined;
    let timer = 0;
    let visible = true;
    let index = 0;
    const schedule = (wait) => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (visible && !document.hidden) {
          index = (index + 1) % words.length;
          onTick(index);
        }
        schedule(HOLD);
      }, wait);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(ref.current);
    schedule(delay);
    return () => {
      clearTimeout(timer);
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [words.join('|')]);
}

function Decode({ words, delay }) {
  const ref = useRef(null);
  const current = useRef(words[0]);

  useTicker(
    ref,
    words,
    (index) => {
      const from = current.current;
      const to = words[index];
      current.current = to;
      const el = ref.current;
      const start = performance.now();
      const longest = Math.max(from.length, to.length);
      const step = (now) => {
        const t = Math.min(1, (now - start) / DECODE);
        // o comprimento caminha do antigo para o novo
        const length = Math.round(from.length + (to.length - from.length) * Math.min(1, t * 1.6));
        const nodes = [];
        let settled = '';
        for (let i = 0; i < length; i += 1) {
          // embaralha tudo e assenta da esquerda para a direita
          const settle = 0.3 + (i / longest) * 0.65;
          if (t >= settle) {
            settled += to[i] ?? '';
            continue;
          }
          if (settled) nodes.push(settled);
          settled = '';
          // katakana reduzido: ocupa o espaço de uma letra, a linha não pula
          const kana = document.createElement('span');
          kana.className = styles.kana;
          kana.textContent = KATAKANA[Math.floor(Math.random() * KATAKANA.length)];
          nodes.push(kana);
        }
        if (settled) nodes.push(settled);
        el.replaceChildren(...nodes);
        if (t < 1) requestAnimationFrame(step);
        else el.textContent = to;
      };
      requestAnimationFrame(step);
    },
    delay,
  );

  return (
    <span ref={ref} className={styles.decode} aria-hidden="true">
      {words[0]}
    </span>
  );
}

function Roll({ words, delay }) {
  const ref = useRef(null);
  const [state, setState] = useState({ index: 0, prev: null });
  const [width, setWidth] = useState(null);
  const measure = useRef(null);

  useTicker(ref, words, (index) => setState((s) => ({ index, prev: s.index })), delay);

  // acompanha a largura da palavra atual (e da fonte quando ela termina de carregar)
  useEffect(() => {
    const el = measure.current;
    const ro = new ResizeObserver(() => setWidth(el.getBoundingClientRect().width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className={styles.roll}
      style={width ? { width: `calc(${width}px + 0.16em)` } : undefined}
      aria-hidden="true"
    >
      <span ref={measure} className={styles.measure}>
        {words[state.index]}
      </span>
      {state.prev !== null ? (
        <span key={`out-${state.prev}-${state.index}`} className={styles.out}>
          {words[state.prev]}
        </span>
      ) : null}
      <span key={`in-${state.index}`} className={state.prev !== null ? styles.in : styles.still}>
        {words[state.index]}
      </span>
    </span>
  );
}

export default function MorphWord({ words, variant = 'a', delay = 2400 }) {
  return (
    <span className={styles.wrap}>
      <span className={styles.paren}>(</span>
      {variant === 'b' ? (
        <Roll words={words} delay={delay} />
      ) : (
        <Decode words={words} delay={delay} />
      )}
      <span className={styles.paren}>)</span>
    </span>
  );
}
