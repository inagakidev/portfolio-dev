import { useTranslation } from 'react-i18next';
import IntroScreen from '../../components/IntroScreen/IntroScreen';
import Navbar from '../../components/Navbar/Navbar';
import Contact from '../../components/Contact/Contact';
import CustomCursor from '../../components/CustomCursor/CustomCursor';
import ScrollProgress from '../../components/ScrollProgress/ScrollProgress';
import { useNavState } from '../../hooks/useNavState';
import Hero from './Hero';
import About from './About';
import Projects from './Projects';
import PocBar from './PocBar';

// ?hero=b mostra a segunda composição do hero; o padrão é a A.
function heroVariant() {
  return new URLSearchParams(window.location.search).get('hero') === 'b' ? 'b' : 'a';
}

export default function RefinoApp() {
  const { t } = useTranslation();
  const nav = useNavState();
  const variant = heroVariant();

  return (
    <>
      <IntroScreen />
      <a className="skip-link" href="#main">
        {t('common.skipToContent')}
      </a>
      <ScrollProgress />
      <CustomCursor />
      <Navbar theme={nav.theme} hidden={nav.hidden} solid={nav.solid} />
      <main id="main">
        <Hero variant={variant} onNavUpdate={nav.onHeroProgress} onNavLeave={nav.onHeroLeave} />
        <About />
        <Projects />
        <Contact />
      </main>
      <PocBar variant={variant} />
    </>
  );
}
