// Fonte única das seções navegáveis: a ordem define a numeração exibida no
// cabeçalho de cada seção e no menu overlay.
export const sections = [
  { id: 'about', jp: '私' },
  { id: 'projects', jp: '作品' },
  { id: 'contact', jp: '連絡' },
].map((section, i) => ({ ...section, number: String(i + 1).padStart(2, '0') }));

export const sectionsById = Object.fromEntries(sections.map((section) => [section.id, section]));

// Etiquetas da pasta do índice (reveal do hero). Desenvolvimento e Marketing
// abrem a aba certa de Projetos pelo hash (#projects-dev, #projects-marketing).
export const indexEntries = [
  { id: 'about', href: '#about', labelKey: 'nav.about', jp: '私' },
  { id: 'dev', href: '#projects-dev', labelKey: 'index.dev', jp: '開発' },
  {
    id: 'marketing',
    href: '#projects-marketing',
    labelKey: 'index.marketing',
    jp: 'マーケティング',
  },
  { id: 'contact', href: '#contact', labelKey: 'nav.contact', jp: '連絡' },
].map((entry, i) => ({ ...entry, number: String(i + 1).padStart(2, '0') }));
