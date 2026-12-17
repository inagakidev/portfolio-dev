import { useEffect } from 'react';
import { ScrollTrigger } from '../../lib/gsap';
import Navbar from '../../components/Navbar/Navbar';
import HeroCine from './HeroCine';
import SelectedWork from './SelectedWork';
import Statement from './Statement';
import ContactRise from './ContactRise';
import Toolbar from './Toolbar';

// Ordem pensada como uma sequência: o disco do hero abre o portfólio, a
// galeria sobe por cima dele como uma folha, o texto se escreve com a
// leitura e o sol nasce no contato, fechando o círculo.
export default function MotionPoc() {
  useEffect(() => {
    // Medidas de galeria e disco dependem das fontes e imagens carregadas.
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    return () => window.removeEventListener('load', refresh);
  }, []);

  return (
    <>
      <Navbar theme="ink" />
      <main>
        <HeroCine />
        <SelectedWork />
        <Statement />
        <ContactRise />
      </main>
      <Toolbar />
    </>
  );
}
