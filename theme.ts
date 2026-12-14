export type Theme = 'light' | 'dark';
export function getTheme(): Theme {
  const t = localStorage.getItem('ffa_theme');
  return t === 'dark' || t === 'light' ? t : 'light';
}
export function applyTheme(t: Theme) {
  document.documentElement.dataset.theme = t;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'dark' ? '#080d1a' : '#e9f1fc');
}
export function setTheme(t: Theme) { localStorage.setItem('ffa_theme', t); applyTheme(t); }
