import { useTranslation } from 'react-i18next';

// Os projetos de marketing guardam os textos por idioma no próprio dado
// ({ pt, en, ja }); este hook devolve a função que escolhe o idioma atual.
export function useLocalize() {
  const { i18n } = useTranslation();
  const lang = (i18n.resolvedLanguage || 'pt').slice(0, 2);
  return (value) =>
    value && typeof value === 'object' ? (value[lang] ?? value.pt ?? value.en) : value;
}

export const TONES = {
  red: { bg: 'var(--c-red)', fg: 'var(--c-paper)' },
  paper: { bg: 'var(--c-paper)', fg: 'var(--c-ink)' },
  blush: { bg: 'var(--c-blush)', fg: 'var(--c-ink)' },
  ink: { bg: 'var(--c-ink)', fg: 'var(--c-paper)' },
};
