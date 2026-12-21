import Demo from './Demo';
import TypeDemo from './TypeDemo';
import EnsoDemo from './EnsoDemo';
import InkDemo from './InkDemo';
import FlipDemo from './FlipDemo';
import MorphDemo from './MorphDemo';
import MagnetDemo from './MagnetDemo';
import ScrollDemo from './ScrollDemo';
import GrainDemo from './GrainDemo';
import { REDUCED } from './gsapLab';
import s from './lab.module.css';

// Laboratório de motion: oito técnicas isoladas, fora do site. Tudo aqui usa
// só o GSAP que o projeto já tem (com plugins que vêm no mesmo pacote) e CSS.
export default function MotionLab() {
  return (
    <main className={s.lab}>
      <header className={s.intro}>
        <p className="eyebrow">Laboratório de motion · 実験</p>
        <h1 className="section-heading">
          Tinta e <em>papel</em>
        </h1>
        <p>
          Oito técnicas isoladas para avaliar antes de qualquer mudança no site. Nenhuma biblioteca
          nova: GSAP já instalado e CSS nativo.
          {REDUCED ? ' Movimento reduzido ativo: cada demonstração mostra o estado final.' : ''}
        </p>
        <p className={s.intro__links}>
          <a href="/">Site atual</a>
          <a href="/poc/direcao-c.html">Direção C</a>
          <a href={REDUCED ? '?' : '?reduced=1'}>{REDUCED ? 'Com movimento' : 'Menos movimento'}</a>
        </p>
      </header>

      <Demo
        n="01"
        jp="文字"
        title="Título que entra por máscara"
        technique="SplitText (linhas com máscara, letras, kana)"
        where="Hero, títulos de seção, capítulo"
        cost="Baixo: transform e opacity. A variação “tinta” usa blur e custa mais."
      >
        {() => <TypeDemo />}
      </Demo>

      <Demo
        n="02"
        jp="円相"
        title="Ensō desenhado e carimbo"
        technique="DrawSVG em três passadas, filtro de pincel seco, hanko"
        where="Tela de entrada, marcador de capítulo, estado de carregamento"
        cost="Baixo a médio: traço pequeno com filtro SVG"
      >
        {() => <EnsoDemo />}
      </Demo>

      <Demo
        n="03"
        jp="滲み"
        title="Imagem revelada pela tinta"
        technique="clip-path circular comparado a máscara SVG com ruído"
        where="Retrato do Sobre, capas de projeto"
        cost="Círculo: baixo. Tinta: alto, só em áreas pequenas e uma vez"
      >
        {() => <InkDemo />}
      </Demo>

      <Demo
        n="04"
        jp="移動"
        title="O cartão vira o detalhe"
        technique="Flip (elemento compartilhado)"
        where="Projetos e marcas, na abertura do modal"
        cost="Baixo: transform. Pede cuidado com foco e teclado"
      >
        {() => <FlipDemo />}
      </Demo>

      <Demo
        n="05"
        jp="変形"
        title="Gota, sol, pétala"
        technique="MorphSVG"
        where="Transição de capítulo, disco do Hero, detalhe do Contato"
        cost="Médio: redesenha o caminho a cada quadro; manter pequeno"
      >
        {() => <MorphDemo />}
      </Demo>

      <Demo
        n="06"
        jp="判子"
        title="Botão magnético com carimbo"
        technique="gsap.quickTo no ponteiro, resposta de pressão no toque"
        where="CTAs do Hero e do Contato"
        cost="Baixo: transform"
      >
        {() => <MagnetDemo />}
      </Demo>

      <Demo
        n="07"
        jp="巻物"
        title="Scroll só com CSS"
        technique="animation-timeline: scroll() e view()"
        where="Indicador de leitura na Navbar, entradas simples de texto"
        cost="Muito baixo: roda fora da thread principal"
      >
        {() => <ScrollDemo />}
      </Demo>

      <Demo
        n="08"
        jp="和紙"
        title="Grão de papel"
        technique="Ruído SVG estático, camada deslocada em steps()"
        where="Fundo das seções de papel"
        cost="Parado: desprezível. Vivo: baixo, mas é um loop contínuo"
      >
        {() => <GrainDemo />}
      </Demo>
    </main>
  );
}
