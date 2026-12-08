import {
  SiCss,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiLaravel,
  SiPhp,
  SiPython,
  SiReact,
  SiTailwindcss,
} from 'react-icons/si';
import { TbSql } from 'react-icons/tb';
import { profile } from '../../data/profile';

// Todo o texto do protótipo fica aqui, separado da apresentação.
// Itens entre colchetes são espaços reservados para a Amanda preencher.

export const intro = {
  title: 'Sobre mim',
  headlineStart: 'Criando interfaces que fazem',
  headlineAccent: 'sentido',
  // As palavras em `strong` aparecem em destaque roxo.
  text: [
    'Sou desenvolvedora front-end e vejo o ',
    { strong: 'design' },
    ' e o ',
    { strong: 'código' },
    ' como aliados para criar experiências intuitivas, acessíveis e criativas.',
  ],
  note: 'essa sou eu!',
  signature: 'Amanda',
  explore: 'vamos explorar?',
};

export const nav = [
  { href: '#sobre', label: 'Sobre', current: true },
  { href: '#projetos', label: 'Projetos' },
  { href: '#contato', label: 'Contato' },
];

// Mesmos links do site; o e-mail vem de data/profile.
export const socials = [
  { id: 'github', label: 'GitHub', href: profile.socials.github },
  { id: 'linkedin', label: 'LinkedIn', href: profile.socials.linkedin },
  { id: 'email', label: 'E-mail', href: `mailto:${profile.socials.email}` },
  { id: 'instagram', label: 'Instagram', href: profile.socials.instagram },
];

export const skills = [
  {
    id: 'html',
    name: 'HTML',
    icon: SiHtml5,
    text: 'Estrutura semântica, a base de tudo que é acessível.',
  },
  {
    id: 'css',
    name: 'CSS',
    icon: SiCss,
    text: 'Layout, tipografia e animação: onde o design ganha forma.',
  },
  {
    id: 'js',
    name: 'JavaScript',
    icon: SiJavascript,
    text: 'Interação e comportamento da interface.',
  },
  {
    id: 'python',
    name: 'Python',
    icon: SiPython,
    text: 'Scripts, automações e lógica fora do navegador.',
  },
  { id: 'sql', name: 'SQL', icon: TbSql, text: 'Consultar e organizar dados.' },
  { id: 'git', name: 'Git', icon: SiGit, text: 'Histórico do código e trabalho em etapas.' },
  { id: 'github', name: 'GitHub', icon: SiGithub, text: 'Repositórios, revisão e publicação.' },
];

export const journey = [
  {
    id: 'marketing',
    title: 'Marketing digital',
    text: 'Onde aprendi a pensar em público, mensagem e conversão.',
    when: '[período]',
  },
  {
    id: 'virada',
    title: 'A virada para o código',
    text: 'Do interesse por design ao desenvolvimento front-end.',
    when: '[período]',
  },
  {
    id: 'projetos',
    title: 'Aprendizados e projetos',
    text: 'Estudos, projetos pessoais e as primeiras entregas.',
    when: '[período]',
  },
  {
    id: 'proximos',
    title: 'Próximos capítulos',
    text: '[Seus próximos objetivos aqui]',
    when: 'em breve',
  },
];

export const process = [
  { id: 'entender', title: 'Entender o problema', note: 'pra quem? por quê?' },
  { id: 'pesquisar', title: 'Pesquisar e explorar', note: 'referências e rabiscos' },
  { id: 'planejar', title: 'Planejar a solução', note: 'estrutura antes do pixel' },
  { id: 'desenvolver', title: 'Desenvolver', note: 'código limpo e acessível' },
  { id: 'testar', title: 'Testar e melhorar', note: 'ouvir, ajustar, repetir' },
];

export const studying = [
  { id: 'react', name: 'React', icon: SiReact, text: 'Componentes e estado.' },
  { id: 'tailwind', name: 'Tailwind CSS', icon: SiTailwindcss, text: 'Estilo direto no markup.' },
  { id: 'php', name: 'PHP', icon: SiPhp, text: 'Lado do servidor.' },
  { id: 'laravel', name: 'Laravel', icon: SiLaravel, text: 'Aplicações completas em PHP.' },
];

export const studyingMore = ['[outro assunto]', '[outro assunto]'];

export const folders = [
  {
    id: 'skills',
    number: '01',
    title: 'Minhas Skills',
    short: 'Skills',
    text: 'Tecnologias e ferramentas que utilizo.',
    cta: 'Explorar',
    art: 'laptop',
  },
  {
    id: 'trajetoria',
    number: '02',
    title: 'Minha Trajetória',
    short: 'Trajetória',
    text: 'Experiências, aprendizados e próximos capítulos.',
    cta: 'Ver mais',
    art: 'torii',
  },
  {
    id: 'processo',
    number: '03',
    title: 'Meu Processo',
    short: 'Processo',
    text: 'Como penso, planejo e transformo ideias em projetos.',
    cta: 'Conhecer',
    art: 'notebook',
  },
  {
    id: 'estudando',
    number: '04',
    title: 'Atualmente Estudando',
    short: 'Estudos',
    text: 'Meus estudos e tecnologias que estou explorando.',
    cta: 'Descobrir',
    art: 'books',
  },
];
