// Fonte única das seções: a ordem define a numeração do cabeçalho de cada
// seção e da navegação. O hero é a 01, por isso a lista começa em 02.
export const sections = [
  { id: 'about', jp: '私' },
  { id: 'stack', jp: '技' },
  { id: 'projects', jp: '作品' },
  { id: 'contact', jp: '連絡' },
].map((section, i) => ({ ...section, number: String(i + 2).padStart(2, '0') }));

export const sectionsById = Object.fromEntries(sections.map((section) => [section.id, section]));
