import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollTrigger } from '../../lib/gsap';
import IntroScreen from '../../components/IntroScreen/IntroScreen';
import Navbar from '../../components/Navbar/Navbar';
import CustomCursor from '../../components/CustomCursor/CustomCursor';
import ScrollProgress from '../../components/ScrollProgress/ScrollProgress';
import { useNavState } from '../../hooks/useNavState';
import HeroCine from './HeroCine';
import AboutPoc from './AboutPoc';
import SelectedWork from './SelectedWork';
import ContactRise from './ContactRise';
import DirecaoBar from '../direcoes/DirecaoBar';
import { isReducedMotion } from './env';

// O site inteiro, na mesma ordem do App: abertura, navbar, hero, sobre,
// projetos e contato. As peças globais (abertura, cursor, barra de
// progresso, navbar) são as do site; as seções trocam só o movimento.
//
// A sequência fecha um círculo: o disco do hero abre o portfólio, o Sobre
// sobe por cima dele como uma folha, a galeria recua de tela cheia para um
// trilho e o sol nasce no contato.
export default function MotionPoc() {
  const { t } = useTranslation();
  const nav = useNavState();
  // A regra da navbar do site troca de cor quando o #contact chega a 60%
  // da tela; aqui o vermelho só cobre depois que o sol cresce, então quem
  // avisa é o contato.
  const [contactCovered, setContactCovered] = useState(false);

  useEffect(() => {
    // Medidas de galeria, hero e sol dependem das fontes e imagens.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    // Seções que mudam de altura depois (card do GitHub carregando ou
    // falhando, imagens lazy) deixariam as posições velhas: o sol do
    // contato não chegaria a cobrir. Recalcula quando a altura assenta.
    const main = document.getElementById('main');
    let timer = 0;
    let last = main.offsetHeight;
    const ro = new ResizeObserver(() => {
      if (Math.abs(main.offsetHeight - last) < 2) return;
      last = main.offsetHeight;
      clearTimeout(timer);
      timer = setTimeout(refresh, 200);
    });
    ro.observe(main);
    return () => {
      clearTimeout(timer);
      ro.disconnect();
      window.removeEventListener('load', refresh);
    };
  }, []);

  // No hero o "paper" do useNavState sempre vem com a navbar escondida
  // (disco cobrindo); com ela visível, o "paper" seria da regra do #contact.
  // Sem movimento não há sol: vale a regra do site como está.
  const heroTheme = nav.hidden ? nav.theme : 'ink';
  const theme = isReducedMotion() ? nav.theme : contactCovered ? 'paper' : heroTheme;

  return (
    <>
      <IntroScreen />
      <a className="skip-link" href="#main">
        {t('common.skipToContent')}
      </a>
      <ScrollProgress />
      <CustomCursor />
      <Navbar theme={theme} hidden={nav.hidden} solid={nav.solid && !contactCovered} />
      <main id="main">
        <HeroCine onNavUpdate={nav.onHeroProgress} onNavLeave={nav.onHeroLeave} />
        <AboutPoc />
        <SelectedWork />
        <ContactRise onCovered={setContactCovered} />
      </main>
      <DirecaoBar current="b" />
    </>
  );
}
