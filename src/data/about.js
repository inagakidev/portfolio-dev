// Estrutura do About e da Stack. Os textos ficam no i18n (about.*, stack.*).

export const aboutJourney = ['marketing', 'transition', 'learning', 'next'];

// Etapa em que a Amanda está agora: as anteriores contam como feitas.
export const aboutJourneyNow = 'learning';

export const aboutProcess = ['understand', 'research', 'plan', 'build', 'test'];

// Tecnologias reais, agrupadas pelo papel no projeto. React, GSAP e
// ScrollTrigger vêm dos projetos (data/projects.js); Figma, das peças de
// marketing (data/marketing.js).
export const stackGroups = [
  { id: 'web', items: ['HTML', 'CSS', 'JavaScript'] },
  { id: 'interface', items: ['React', 'GSAP', 'ScrollTrigger'] },
  { id: 'backend', items: ['PHP', 'Laravel', 'Python', 'SQL'] },
  { id: 'workflow', items: ['Git', 'GitHub', 'Figma', 'Claude'] },
];

export const aboutStudying = ['product', 'ux', 'agents', 'php'];
