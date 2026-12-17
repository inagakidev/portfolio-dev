import { useEffect, useRef, useState } from 'react';
import styles from './Odometer.module.css';

// Número que rola como um odômetro: cada dígito é uma coluna 0–9 que gira
// até o valor. As colunas da esquerda esperam um pouco mais, então o giro
// "ondula" da direita para a esquerda. Leitores de tela ouvem só o número.
export default function Odometer({ value, locale, className }) {
  const text = value.toLocaleString(locale);
  const [shown, setShown] = useState(() => text.replace(/\d/g, '0'));

  const ref = useRef(null);

  // começa em zero e rola até o valor quando aparece na tela
  useEffect(() => {
    const el = ref.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShown(text);
        io.disconnect();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [text]);

  const chars = [...shown];
  const digitsTotal = chars.filter((c) => /\d/.test(c)).length;
  let digitIndex = 0;

  return (
    <span ref={ref} className={`${styles.odometer} ${className ?? ''}`}>
      <span className="visually-hidden">{text}</span>
      <span className={styles.track} aria-hidden="true">
        {chars.map((char, i) => {
          if (!/\d/.test(char)) {
            return (
              <span key={`s${i}`} className={styles.sep}>
                {char}
              </span>
            );
          }
          const fromRight = digitsTotal - 1 - digitIndex;
          digitIndex += 1;
          return (
            <span key={`d${i}`} className={styles.digit}>
              {/* invisível: segura a largura e a linha de base */}
              <span className={styles.ghost}>0</span>
              <span
                className={styles.reel}
                style={{ '--d': Number(char), '--delay': `${fromRight * 110}ms` }}
              >
                {'0123456789'.split('').map((n) => (
                  <span key={n}>{n}</span>
                ))}
              </span>
            </span>
          );
        })}
      </span>
    </span>
  );
}
