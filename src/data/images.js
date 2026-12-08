import portraitFallback from '../assets/images/optimized/amanda-perfil-512.png';
import portraitWebp512 from '../assets/images/optimized/amanda-perfil-512.webp';
import portraitWebp1024 from '../assets/images/optimized/amanda-perfil-1024.webp';

import ensoWebp800 from '../assets/images/optimized/enso-sakura-800.webp';
import ensoWebp1600 from '../assets/images/optimized/enso-sakura-1600.webp';

import kitsuneWebp from '../assets/images/optimized/mascara-kitsune.webp';
import sakuraToriiWebp from '../assets/images/optimized/arvore-sakura-torii.webp';
import manekiWebp from '../assets/images/optimized/maneki-neko.webp';
import sensuWebp from '../assets/images/optimized/leque-sensu.webp';

import mrBeaglesFallback from '../assets/images/optimized/mr-beagles-1600.jpg';
import mrBeaglesAvif800 from '../assets/images/optimized/mr-beagles-800.avif';
import mrBeaglesAvif1600 from '../assets/images/optimized/mr-beagles-1600.avif';
import mrBeaglesWebp800 from '../assets/images/optimized/mr-beagles-800.webp';
import mrBeaglesWebp1600 from '../assets/images/optimized/mr-beagles-1600.webp';

import sixtFallback from '../assets/images/optimized/sixt-1600.jpg';
import sixtAvif800 from '../assets/images/optimized/sixt-800.avif';
import sixtAvif1600 from '../assets/images/optimized/sixt-1600.avif';
import sixtWebp800 from '../assets/images/optimized/sixt-800.webp';
import sixtWebp1600 from '../assets/images/optimized/sixt-1600.webp';

export const portraitImage = {
  src: portraitFallback,
  width: 512,
  height: 768,
  webp: `${portraitWebp512} 512w, ${portraitWebp1024} 1024w`,
};

// Árvore de sakura com o ensō (vetor da Amanda), exportada em WebP com fundo transparente.
// O anel interno tem centro em (63.71%, 56.60%) e raio de 28.66% da largura.
export const ensoImage = {
  src: ensoWebp800,
  width: 1600,
  height: 1574,
  webp: `${ensoWebp800} 800w, ${ensoWebp1600} 1600w`,
};

export const projectImages = {
  'mr-beagles': {
    src: mrBeaglesFallback,
    width: 1600,
    height: 764,
    avif: `${mrBeaglesAvif800} 800w, ${mrBeaglesAvif1600} 1600w`,
    webp: `${mrBeaglesWebp800} 800w, ${mrBeaglesWebp1600} 1600w`,
  },
  sixt: {
    src: sixtFallback,
    width: 1600,
    height: 761,
    avif: `${sixtAvif800} 800w, ${sixtAvif1600} 1600w`,
    webp: `${sixtWebp800} 800w, ${sixtWebp1600} 1600w`,
  },
};

// Ilustrações da colagem do About (vetores da Amanda em src/assets/images/
// original-svg, exportados em WebP transparente com 2x do tamanho exibido).
export const collageImages = {
  sakuraTorii: { src: sakuraToriiWebp, width: 760, height: 747 },
  sensu: { src: sensuWebp, width: 360, height: 652 },
  maneki: { src: manekiWebp, width: 400, height: 564 },
  kitsune: { src: kitsuneWebp, width: 400, height: 601 },
};
