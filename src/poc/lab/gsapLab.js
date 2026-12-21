import { gsap } from '../../lib/gsap';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { Flip } from 'gsap/Flip';
import { isReducedMotion } from '../motion/env';

// Plugins que já vêm no pacote `gsap` instalado (licença padrão, sem custo).
// Ficam registrados só aqui: o site continua carregando apenas o núcleo e o
// ScrollTrigger.
gsap.registerPlugin(SplitText, DrawSVGPlugin, MorphSVGPlugin, Flip);

export { gsap, SplitText, Flip };

// A curva do pincel: encosta devagar, corre e solta.
export const BRUSH = 'power2.inOut';
export const SETTLE = 'expo.out';
export const HANKO = 'back.out(1.8)';

// Com movimento reduzido cada demonstração mostra só o estado final.
export const REDUCED = isReducedMotion();
