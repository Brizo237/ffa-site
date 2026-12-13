const env = (import.meta as any).env || {};
// Production: the API is served from the same address as the site. Dev: separate port.
const BASE: string = env.VITE_API_URL ?? (env.DEV ? 'http://localhost:4000' : '');
export async function api<T = any>(path: string, opts: RequestInit = {}): Promise<T> {
  const r = await fetch(BASE + '/api' + path, { credentials: 'include', headers: { 'Content-Type': 'application/json' }, ...opts });
  let d: any = {};
  try { d = await r.json(); } catch { /* empty body */ }
  if (!r.ok) throw new Error(d.error || 'Request failed');
  return d;
}
export const post = (p: string, body?: unknown) => api(p, { method: 'POST', body: JSON.stringify(body ?? {}) });
export const patch = (p: string, body?: unknown) => api(p, { method: 'PATCH', body: JSON.stringify(body ?? {}) });
export const fmt = (d: string) => new Date(d).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
export const LEVELS: [string, string][] = [['OL', 'GCE Ordinary Level'], ['AL', 'GCE Advanced Level'], ['TVEE_INTERMEDIATE', 'TVEE Intermediate'], ['TVEE_ADVANCED', 'TVEE Advanced'], ['ACADEMY', 'Academy courses']];

/** Indicative GCE grade from a percentage. Official boundaries vary by subject and year. */
export function gceGrade(level: string, pct: number): { grade: string; pass: boolean } {
  if (level === 'AL') { const g = pct >= 80 ? 'A' : pct >= 70 ? 'B' : pct >= 60 ? 'C' : pct >= 50 ? 'D' : pct >= 40 ? 'E' : 'F'; return { grade: g, pass: g !== 'F' }; }
  const g = pct >= 75 ? 'A' : pct >= 65 ? 'B' : pct >= 45 ? 'C' : 'U';
  return { grade: g, pass: g !== 'U' };
}
export const put = (p: string, body?: unknown) => api(p, { method: 'PUT', body: JSON.stringify(body ?? {}) });
export const del = (p: string) => api(p, { method: 'DELETE' });
