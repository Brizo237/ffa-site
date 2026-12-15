export type Theme = 'light' | 'dark';
// Some phone browsers (private mode, in-app browsers) block storage. Never let that stop the site from opening.
export function safeGet(k: string): string | null { try { return localStorage.getItem(k); } catch { return null; } }
export function safeSet(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* ignore */ } }
export function getTheme(): Theme {
  const t = safeGet('ffa_theme');
  return t === 'dark' || t === 'light' ? t : 'light';
}
export function applyTheme(t: Theme) {
  document.documentElement.setAttribute('data-theme', t);
  const m = document.querySelector('meta[name="theme-color"]'); if (m) m.setAttribute('content', t === 'dark' ? '#080d1a' : '#e9f1fc');
}
export function setTheme(t: Theme) { safeSet('ffa_theme', t); applyTheme(t); }
