import s from './lab.module.css';

// Animação guiada pelo scroll só com CSS (`animation-timeline`), sem
// JavaScript. A caixa abaixo rola por dentro: o traço no topo marca o
// progresso e cada linha entra quando aparece. Onde o navegador não
// suporta, o conteúdo fica visível e parado (@supports).
const LINES = [
  'Formação em tecnologia e seis anos de marketing.',
  'Design e código tratados como um ofício só.',
  'Interfaces acessíveis, leves e com cuidado no detalhe.',
  'React, CSS moderno e animação com propósito.',
  'São Paulo, trabalhando para onde for preciso.',
  'Japonês, português e inglês no mesmo layout.',
];

export default function ScrollDemo() {
  return (
    <div className={s.sda}>
      {/* Área rolável precisa receber foco para rolar pelo teclado. */}
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <div className={s.sda__scroller} role="region" tabIndex={0} aria-label="Exemplo de rolagem">
        <span className={s.sda__bar} aria-hidden="true" />
        {LINES.map((line, i) => (
          <p key={line} className={s.sda__line}>
            <span className="eyebrow">{String(i + 1).padStart(2, '0')}</span>
            {line}
          </p>
        ))}
      </div>
      <p className={s.note}>Role dentro da caixa.</p>
    </div>
  );
}
