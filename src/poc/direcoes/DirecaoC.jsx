import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ScrollTrigger } from '../../lib/gsap';
import IntroScreen from '../../components/IntroScreen/IntroScreen';
import Navbar from '../../components/Navbar/Navbar';
import Contact from '../../components/Contact/Contact';
import CustomCursor from '../../components/CustomCursor/CustomCursor';
import ScrollProgress from '../../components/ScrollProgress/ScrollProgress';
import { useNavState } from '../../hooks/useNavState';
import HeroCine from '../motion/HeroCine';
import AboutPoc from '../motion/AboutPoc';
import WorkShowcase from './WorkShowcase';
import Horizon from './Horizon';
import HeroMobileCopy from './HeroMobileCopy';
import DirecaoBar from './DirecaoBar';
import { useStableRefresh } from './useStableRefresh';

// Direção C, híbrida. A entrada e o disco do hero vêm da POC; o capítulo
// "Projetos selecionados" passa a abrir de fato os projetos, que sobem por
// cima dele. Sobre e Contato são os do site, com o sol nascendo entre eles.
// Ordem: Hero → Projetos → Sobre → Contato.
export default function DirecaoC() {
  const { t } = useTranslation();
  const nav = useNavState();
  useStableRefresh();

  // A regra de fundo da navbar do site olha o #about; aqui quem encosta
  // primeiro na navbar são os projetos.
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: '#projects',
      start: 'top 80px',
      onEnter: () => setSolid(true),
      onLeaveBack: () => setSolid(false),
    });
    return () => trigger.kill();
  }, []);

  return (
    <>
      <HeroMobileCopy />
      <IntroScreen />
      <a className="skip-link" href="#main">
        {t('common.skipToContent')}
      </a>
      <ScrollProgress />
      <CustomCursor />
      <Navbar theme={nav.theme} hidden={nav.hidden} solid={solid || nav.solid} />
      <main id="main">
        <HeroCine onNavUpdate={nav.onHeroProgress} onNavLeave={nav.onHeroLeave} />
        <WorkShowcase />
        <AboutPoc sheet={false} scrubText={false} />
        <Horizon />
        <Contact />
      </main>
      <DirecaoBar current="c" />
    </>
  );
}
