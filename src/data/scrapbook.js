import { SiCss, SiGit, SiGithub, SiHtml5, SiJavascript, SiPython } from 'react-icons/si';
import { SiLaravel, SiPhp, SiReact, SiTailwindcss } from 'react-icons/si';
import { PiDatabase } from 'react-icons/pi';
import { projects } from './projects';

// Conteúdo do protótipo "About Me · Japanese Digital Scrapbook".
// Textos entre colchetes são espaços reservados para a Amanda preencher:
// nada de datas, níveis ou experiências inventadas.

export const intro = {
  label: 'Sobre mim',
  labelJp: '私について',
  headline: { before: 'Criando interfaces', middle: 'que fazem', accent: 'sentido' },
  accentJp: '意味',
  text: [
    'Sou desenvolvedora front-end e vejo o ',
    { strong: 'design' },
    ' e o ',
    { strong: 'código' },
    ' como aliados para criar experiências intuitivas, acessíveis e criativas.',
  ],
  hint: 'vamos explorar?',
  signature: 'Amanda',
  photoNote: 'essa sou eu',
};

// Projetos relacionados saem de data/projects.js: só aparece o que é real.
function relatedProjects(tech) {
  return projects.filter((p) => p.techs.includes(tech)).map((p) => p.title);
}

export const skills = [
  {
    id: 'html',
    name: 'HTML',
    Icon: SiHtml5,
    text: 'Estrutura semântica e acessível: a base de tudo que vai para a tela.',
  },
  {
    id: 'css',
    name: 'CSS',
    Icon: SiCss,
    text: 'Layout, tipografia e movimento. É onde o design ganha forma no navegador.',
  },
  {
    id: 'js',
    name: 'JavaScript',
    Icon: SiJavascript,
    text: 'Interação e comportamento: o que faz a interface responder a quem usa.',
  },
  {
    id: 'python',
    name: 'Python',
    Icon: SiPython,
    text: 'Lógica, automações e scripts para resolver problemas do dia a dia.',
  },
  {
    id: 'sql',
    name: 'SQL',
    Icon: PiDatabase,
    text: 'Consultar e organizar dados com clareza.',
  },
  {
    id: 'git',
    name: 'Git',
    Icon: SiGit,
    text: 'Versionar cada passo e experimentar sem medo de perder nada.',
  },
  {
    id: 'github',
    name: 'GitHub',
    Icon: SiGithub,
    text: 'Onde os projetos vivem, são revisados e compartilhados.',
  },
].map((skill) => ({ ...skill, projects: relatedProjects(skill.name) }));

export const journey = [
  {
    id: 'marketing',
    when: '[período]',
    title: 'Marketing digital',
    text: 'Onde aprendi a pensar em público, mensagem e jornada antes de qualquer tela.',
    note: 'o olhar estratégico veio daqui',
  },
  {
    id: 'transition',
    when: '[período]',
    title: 'A transição',
    text: 'O código entrou como ferramenta e acabou virando caminho.',
    note: 'primeiro “hello world”',
  },
  {
    id: 'learning',
    when: '[período]',
    title: 'Aprendizados e projetos',
    text: 'Estudos, projetos pessoais e [adicionar experiências e projetos].',
    note: 'cada projeto, um problema novo',
  },
  {
    id: 'next',
    when: 'próximo capítulo',
    title: 'Próximos objetivos',
    text: '[Escreva aqui o próximo objetivo que quer alcançar.]',
    note: 'continua…',
  },
];

export const process = [
  { id: 'understand', title: 'Entender o problema', note: 'pra quem? por quê?' },
  { id: 'research', title: 'Pesquisar e explorar possibilidades', note: 'referências e rascunhos' },
  { id: 'plan', title: 'Planejar a solução', note: 'estrutura antes do código' },
  { id: 'build', title: 'Desenvolver', note: 'componente por componente' },
  { id: 'test', title: 'Testar e melhorar', note: 'e volta pro começo se precisar' },
];

export const studying = [
  { id: 'react', name: 'React', Icon: SiReact, text: 'Componentes, estado e hooks.' },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    Icon: SiTailwindcss,
    text: 'Utilitários e consistência visual.',
  },
  { id: 'php', name: 'PHP', Icon: SiPhp, text: 'A base do back-end na web.' },
  { id: 'laravel', name: 'Laravel', Icon: SiLaravel, text: 'Rotas, MVC e APIs.' },
];

export const exploring = ['[adicionar tema]', '[adicionar tema]', '[adicionar tema]'];

// As quatro pastas. `illustration` aponta para o desenho em FolderArt.
export const folders = [
  {
    id: 'skills',
    short: 'Skills',
    number: '01',
    title: 'Minhas Skills',
    jp: 'スキル',
    description: 'Tecnologias e ferramentas que utilizo.',
    cta: 'Explorar',
    illustration: 'laptop',
  },
  {
    id: 'journey',
    short: 'Trajetória',
    number: '02',
    title: 'Minha Trajetória',
    jp: '歩み',
    description: 'Experiências, aprendizados e próximos capítulos.',
    cta: 'Ver mais',
    illustration: 'torii',
  },
  {
    id: 'process',
    short: 'Processo',
    number: '03',
    title: 'Meu Processo',
    jp: '過程',
    description: 'Como penso, planejo e transformo ideias em projetos.',
    cta: 'Conhecer',
    illustration: 'notebook',
  },
  {
    id: 'studying',
    short: 'Estudando',
    number: '04',
    title: 'Atualmente Estudando',
    jp: '勉強中',
    description: 'Meus estudos e tecnologias que estou explorando.',
    cta: 'Descobrir',
    illustration: 'books',
  },
];

export const navItems = [
  { id: 'about', number: '01', label: 'Sobre', href: '#sobre' },
  { id: 'projects', number: '02', label: 'Projetos', href: '/#projects' },
  { id: 'contact', number: '03', label: 'Contato', href: '/#contact' },
];
