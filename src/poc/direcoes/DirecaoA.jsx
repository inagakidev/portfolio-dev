import { useTranslation } from 'react-i18next';
import IntroScreen from '../../components/IntroScreen/IntroScreen';
import Navbar from '../../components/Navbar/Navbar';
import Hero from '../../components/Hero/Hero';
import About from '../../components/About/About';
import Contact from '../../components/Contact/Contact';
import CustomCursor from '../../components/CustomCursor/CustomCursor';
import ScrollProgress from '../../components/ScrollProgress/ScrollProgress';
import { useNavState } from '../../hooks/useNavState';
import WorkShowcase from './WorkShowcase';
import HeroMobileCopy from './HeroMobileCopy';
import DirecaoBar from './DirecaoBar';
import { useStableRefresh } from './useStableRefresh';

// Direção A, refinamento. O site como está (abertura, hero, capítulo, Sobre
// e Contato são os componentes originais, na mesma ordem), com três trocas:
// - o capítulo vermelho vira o índice do portfólio;
// - o hero do celular volta a mostrar apresentação e status;
// - Projetos mostra as duas frentes de uma vez, com as marcas lado a lado.
export default function DirecaoA() {
  const { t } = useTranslation();
  const nav = useNavState();
  useStableRefresh();

  return (
    <>
      <HeroMobileCopy />
      <IntroScreen />
      <a className="skip-link" href="#main">
        {t('common.skipToContent')}
      </a>
      <ScrollProgress />
      <CustomCursor />
      <Navbar theme={nav.theme} hidden={nav.hidden} solid={nav.solid} />
      <main id="main">
        <Hero onNavUpdate={nav.onHeroProgress} onNavLeave={nav.onHeroLeave} />
        <About />
        <WorkShowcase sheet={false} />
        <Contact />
      </main>
      <DirecaoBar current="a" />
    </>
  );
}
