import {
  SiClaude,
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
import { PiDatabase } from 'react-icons/pi';

// Estrutura das pastas do About. Os textos ficam no i18n (about.*);
// aqui só ids, ordem, ícones, o kanji e o desenho (FolderArt) de cada pasta.
export const aboutFolders = [
  { id: 'skills', kanji: '技', illustration: 'laptop' },
  { id: 'journey', kanji: '道', illustration: 'torii' },
  { id: 'process', kanji: '工', illustration: 'notebook' },
  { id: 'studying', kanji: '学', illustration: 'books' },
].map((folder, i) => ({ ...folder, number: String(i + 1).padStart(2, '0') }));

export const aboutSkills = [
  { id: 'html', name: 'HTML', Icon: SiHtml5 },
  { id: 'css', name: 'CSS', Icon: SiCss },
  { id: 'js', name: 'JavaScript', Icon: SiJavascript },
  { id: 'python', name: 'Python', Icon: SiPython },
  { id: 'sql', name: 'SQL', Icon: PiDatabase },
  { id: 'git', name: 'Git', Icon: SiGit },
  { id: 'github', name: 'GitHub', Icon: SiGithub },
  { id: 'php', name: 'PHP', Icon: SiPhp },
  { id: 'laravel', name: 'Laravel', Icon: SiLaravel },
  { id: 'claude', name: 'Claude', Icon: SiClaude },
];

export const aboutJourney = ['marketing', 'transition', 'learning', 'next'];

export const aboutProcess = ['understand', 'research', 'plan', 'build', 'test'];

export const aboutStudying = [
  { id: 'react', name: 'React', Icon: SiReact },
  { id: 'tailwind', name: 'Tailwind CSS', Icon: SiTailwindcss },
  { id: 'php', name: 'PHP', Icon: SiPhp },
  { id: 'laravel', name: 'Laravel', Icon: SiLaravel },
];

// Etapa em que a Amanda está agora: as anteriores contam como feitas.
export const aboutJourneyNow = 'learning';
