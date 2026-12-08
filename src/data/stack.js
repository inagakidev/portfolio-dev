import {
  SiCss,
  SiFigma,
  SiGit,
  SiGithub,
  SiGoogleanalytics,
  SiGsap,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiReact,
  SiTypescript,
  SiVite,
} from 'react-icons/si';
import CanvaIcon from '../components/icons/CanvaIcon';

// Ferramentas mostradas no About, agrupadas. `color` é a cor da marca,
// usada só no hover (o estado normal é a cor da tinta).
export const stack = {
  groups: [
    {
      id: 'front',
      tools: [
        { name: 'React', Icon: SiReact, color: '#61DAFB' },
        { name: 'Next.js', Icon: SiNextdotjs, color: '#000000' },
        { name: 'JavaScript', Icon: SiJavascript, color: '#E8C900' },
        { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6' },
        { name: 'HTML5', Icon: SiHtml5, color: '#E34F26' },
        { name: 'CSS', Icon: SiCss, color: '#663399' },
        { name: 'GSAP', Icon: SiGsap, color: '#0AE448' },
      ],
    },
    { id: 'back', tools: [{ name: 'Node.js', Icon: SiNodedotjs, color: '#5FA04E' }] },
    {
      id: 'flow',
      tools: [
        { name: 'Git', Icon: SiGit, color: '#F03C2E' },
        { name: 'GitHub', Icon: SiGithub, color: '#181717' },
        { name: 'Vite', Icon: SiVite, color: '#9135FF' },
      ],
    },
    {
      id: 'design',
      tools: [
        { name: 'Figma', Icon: SiFigma, color: '#F24E1E' },
        { name: 'Canva', Icon: CanvaIcon, color: '#00C4CC' },
        { name: 'Google Analytics', Icon: SiGoogleanalytics, color: '#E37400' },
      ],
    },
  ],
};
