// Tema claro/escuro. O script inline do index.html aplica o tema antes da
// primeira pintura (sem "piscar"); daqui em diante quem manda é o useTheme.
export const THEMES = ['light', 'dark'];
export const THEME_STORAGE_KEY = 'theme';
export const THEME_COLORS = { light: '#ffffff', dark: '#0e0b0b' };

const DARK_QUERY = '(prefers-color-scheme: dark)';

export function isTheme(value) {
  return THEMES.includes(value);
}

export function getStoredTheme() {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}

export function getSystemTheme() {
  return window.matchMedia?.(DARK_QUERY).matches ? 'dark' : 'light';
}

export function getCurrentTheme() {
  const value = document.documentElement.dataset.theme;
  return isTheme(value) ? value : getStoredTheme() || getSystemTheme();
}

export function applyTheme(theme) {
  const root = document.documentElement;
  root.dataset.theme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[theme]);
}

export function storeTheme(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // modo privado sem storage: o tema vale só nesta visita
  }
}

export function watchSystemTheme(onChange) {
  const media = window.matchMedia?.(DARK_QUERY);
  if (!media) return () => {};
  const listener = (event) => onChange(event.matches ? 'dark' : 'light');
  media.addEventListener('change', listener);
  return () => media.removeEventListener('change', listener);
}
