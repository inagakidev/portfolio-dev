import hero from '../../components/Hero/Hero.module.css';

// O hero do site esconde o status "Disponível para trabalho" abaixo de
// 860px e a apresentação abaixo de 1100px (achado U3 do diagnóstico). Aqui
// os dois voltam no celular: o status sempre, a apresentação em telas altas
// o bastante, limitada a três linhas. É uma regra por cima do módulo do
// Hero, sem alterá-lo.
const css = `
@media (max-width: 860px) {
  .${hero.meta} { display: flex; justify-content: center; font-size: 0.68rem; }
  .${hero.action} { align-items: center; }
}
@media (max-width: 860px) and (min-height: 780px) {
  .${hero.intro} {
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
    max-width: 34ch;
    margin-inline: auto;
    font-size: 0.92rem;
    line-height: 1.55;
    text-align: center;
  }
}
`;

export default function HeroMobileCopy() {
  return <style>{css}</style>;
}
