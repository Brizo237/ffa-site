import type { ReactNode } from 'react';

export function Stat({ icon, label, value, hint, tone = 'accent' }: { icon: ReactNode; label: string; value: ReactNode; hint?: string; tone?: 'accent' | 'gold' | 'green' | 'pink' }) {
  const c = { accent: 'text-accent2 bg-accent/15', gold: 'text-gold bg-gold/15', green: 'text-good bg-good/15', pink: 'text-pink bg-pink/15' }[tone];
  return (<div className="panel p-4 flex items-center gap-3.5"><span className={'w-11 h-11 rounded-xl grid place-items-center ' + c}>{icon}</span>
    <div><p className="muted text-xs font-semibold">{label}</p><p className="display text-2xl font-bold leading-tight">{value ?? '–'}</p>{hint && <p className="muted text-[11px]">{hint}</p>}</div></div>);
}

export function BarChart({ data, unit = '' }: { data: { label: string; value: number }[]; unit?: string }) {
  const max = Math.max(1, ...data.map((d) => d.value));
  return (<div className="flex items-end gap-2.5 h-40" role="img" aria-label="Bar chart">{data.map((d, i) => (
    <div key={i} className="flex-1 flex flex-col items-center justify-end h-full gap-1.5">
      <span className="text-[11px] font-bold muted">{d.value ? d.value + unit : ''}</span>
      <div className="w-full rounded-t-lg" style={{ height: Math.max(4, (d.value / max) * 100) + '%', background: d.value ? 'linear-gradient(180deg,rgb(var(--accent2)),rgb(var(--accent)))' : 'rgb(var(--line))' }} />
      <span className="text-[11px] muted">{d.label}</span></div>))}</div>);
}

export function MiniCalendar({ studied }: { studied: string[] }) {
  const now = new Date(), y = now.getFullYear(), m = now.getMonth();
  const first = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
  const set = new Set(studied), pad = (n: number) => String(n).padStart(2, '0');
  const cells: (number | null)[] = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  return (<div><p className="font-bold text-sm mb-3">{now.toLocaleString([], { month: 'long', year: 'numeric' })}</p>
    <div className="grid grid-cols-7 gap-1 text-center text-[11px]">{['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <span key={i} className="muted font-bold">{d}</span>)}
      {cells.map((d, i) => { if (!d) return <span key={i} />; const key = `${y}-${pad(m + 1)}-${pad(d)}`, done = set.has(key), today = d === now.getDate();
        return <span key={i} className={'h-8 grid place-items-center rounded-lg text-xs font-semibold ' + (done ? 'bg-accent text-white' : 'text-mute') + (today ? ' ring-2 ring-gold' : '')}>{d}</span>; })}</div>
    <p className="muted text-[11px] mt-3"><span className="inline-block w-2.5 h-2.5 rounded bg-accent mr-1.5 align-middle" />Days you studied</p></div>);
}

export function Empty({ children }: { children: ReactNode }) { return <p className="muted text-sm py-3">{children}</p>; }

export function PageTitle({ title, sub }: { title: string; sub?: string }) {
  return (<div className="mb-5"><h1 className="text-2xl md:text-3xl font-bold">{title}</h1>{sub && <p className="muted mt-1 text-sm">{sub}</p>}</div>);
}
