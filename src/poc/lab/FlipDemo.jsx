import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { projectImages } from '../../data/images';
import { gsap, Flip, SETTLE, REDUCED } from './gsapLab';
import s from './lab.module.css';

const ITEMS = [
  { id: 'mr-beagles', n: '01', title: 'Mr Beagles', kind: 'Landing page' },
  { id: 'sixt', n: '02', title: 'Sixt', kind: 'Site institucional' },
];

// O cartão vira o detalhe: a mesma imagem viaja da grade para o painel.
// Flip guarda a posição antes da troca de layout e anima a diferença só com
// transform. É o equivalente, dentro do GSAP, ao `layoutId` do Motion.
export default function FlipDemo() {
  const ref = useRef(null);
  const state = useRef(null);
  const [open, setOpen] = useState(null);

  const last = useRef(null);

  // O foco acompanha o elemento: vai para "Fechar" ao abrir e volta para o
  // cartão de origem ao fechar.
  useEffect(() => {
    if (open) {
      last.current = open;
      ref.current.querySelector('[data-close]')?.focus({ preventScroll: true });
    } else if (last.current) {
      ref.current.querySelector(`[data-card="${last.current}"]`)?.focus({ preventScroll: true });
    }
  }, [open]);

  const toggle = (id) => {
    if (!REDUCED) state.current = Flip.getState(ref.current.querySelectorAll('[data-flip-id]'));
    setOpen(id);
  };

  useLayoutEffect(() => {
    if (!state.current) return undefined;
    const ctx = gsap.context(() => {
      Flip.from(state.current, {
        duration: 0.8,
        ease: SETTLE,
        absolute: true,
        nested: true,
        targets: ref.current.querySelectorAll('[data-flip-id]'),
      });
      gsap.from('[data-detail] > *', {
        opacity: 0,
        y: 14,
        duration: 0.5,
        stagger: 0.06,
        delay: 0.25,
      });
    }, ref);
    state.current = null;
    return () => ctx.revert();
  }, [open]);

  const current = ITEMS.find((item) => item.id === open);

  return (
    <div ref={ref} className={s.flip}>
      {current ? (
        <div className={s.flip__open}>
          <img
            data-flip-id={current.id}
            className={s.flip__hero}
            src={projectImages[current.id].src}
            alt=""
          />
          <div className={s.flip__detail} data-detail>
            <span className="eyebrow">
              {current.n} · {current.kind}
            </span>
            <strong>{current.title}</strong>
            <p>O mesmo elemento da grade, agora em destaque. Nada some e reaparece.</p>
            <button type="button" className={s.replay} data-close onClick={() => toggle(null)}>
              Fechar
            </button>
          </div>
        </div>
      ) : (
        <div className={s.flip__grid}>
          {ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              data-card={item.id}
              className={s.flip__card}
              onClick={() => toggle(item.id)}
            >
              <img data-flip-id={item.id} src={projectImages[item.id].src} alt="" />
              <span className="eyebrow">
                {item.n} · {item.kind}
              </span>
              <strong>{item.title}</strong>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
