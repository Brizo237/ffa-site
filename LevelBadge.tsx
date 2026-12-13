import { useId } from 'react';

export const MAX_LEVEL = 25;
export const xpFor = (lv: number) => 60 * (lv - 1) ** 2;
export const TIERS = [
  { name: 'Rookie', range: '1-5', from: '#9fb4cc', to: '#4f6580', text: '#0b1220' },
  { name: 'Rising', range: '6-10', from: '#6ee7a0', to: '#0f9d58', text: '#04210f' },
  { name: 'Elite', range: '11-15', from: '#6aa8ff', to: '#8b3dff', text: '#ffffff' },
  { name: 'Master', range: '16-20', from: '#ffe08a', to: '#e08a00', text: '#3a2200' },
  { name: 'Legend', range: '21-25', from: '#7df3ff', to: '#f06bff', text: '#1a0a2e' },
];
export const tierIndex = (level: number) => Math.min(4, Math.max(0, Math.floor((level - 1) / 5)));

/** TikTok-style level badge. Each group of 5 levels has its own colour and shape; 21-25 is a diamond. */
export function LevelBadge({ level, size = 40, title }: { level: number; size?: number; title?: string }) {
  const lv = Math.min(MAX_LEVEL, Math.max(1, level || 1));
  const t = TIERS[tierIndex(lv)], ti = tierIndex(lv);
  const id = useId().replace(/:/g, '');
  const fs = lv >= 10 ? 22 : 26;
  const y = ti === 4 ? 36 : ti === 3 ? 41 : 38;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" role="img" aria-label={title || `Level ${lv}, ${t.name} tier`} style={{ flexShrink: 0, filter: ti >= 3 ? `drop-shadow(0 0 ${ti === 4 ? 7 : 5}px ${t.to}99)` : undefined }}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={t.from} /><stop offset="1" stopColor={t.to} /></linearGradient>
      </defs>
      {ti === 0 && <><circle cx="32" cy="32" r="26" fill={`url(#${id})`} /><circle cx="32" cy="32" r="21" fill="none" stroke="#ffffff" strokeOpacity=".35" strokeWidth="2" /></>}
      {ti === 1 && <><polygon points="32,5 56,18 56,46 32,59 8,46 8,18" fill={`url(#${id})`} /><polygon points="32,11 51,21 51,43 32,53 13,43 13,21" fill="none" stroke="#ffffff" strokeOpacity=".4" strokeWidth="2" /></>}
      {ti === 2 && <>
        <path d="M10 24 L2 14 L16 18 Z M54 24 L62 14 L48 18 Z" fill={t.from} />
        <path d="M32 5 L54 13 V34 C54 46 44 54 32 60 C20 54 10 46 10 34 V13 Z" fill={`url(#${id})`} />
        <path d="M32 11 L49 17 V34 C49 43 41 49 32 54 C23 49 15 43 15 34 V17 Z" fill="none" stroke="#ffffff" strokeOpacity=".4" strokeWidth="2" /></>}
      {ti === 3 && <>
        <path d="M18 14 L22 3 L28 10 L32 1 L36 10 L42 3 L46 14 Z" fill="#fff3b0" stroke={t.to} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M32 14 L55 20 V38 C55 50 45 57 32 62 C19 57 9 50 9 38 V20 Z" fill={`url(#${id})`} />
        <path d="M32 19 L50 24 V38 C50 47 42 52 32 57 C22 52 14 47 14 38 V24 Z" fill="none" stroke="#ffffff" strokeOpacity=".5" strokeWidth="2" /></>}
      {ti === 4 && <>
        <polygon points="16,8 48,8 62,24 32,60 2,24" fill={`url(#${id})`} stroke="#ffffff" strokeOpacity=".7" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M2 24 H62 M16 8 L24 24 L32 8 L40 24 L48 8 M24 24 L32 60 L40 24" fill="none" stroke="#ffffff" strokeOpacity=".45" strokeWidth="1.2" strokeLinejoin="round" />
        <path d="M54 4 l1.8 4.2 4.2 1.8 -4.2 1.8 -1.8 4.2 -1.8 -4.2 -4.2 -1.8 4.2 -1.8z" fill="#ffffff" />
        <path d="M8 40 l1.2 2.8 2.8 1.2 -2.8 1.2 -1.2 2.8 -1.2 -2.8 -2.8 -1.2 2.8 -1.2z" fill="#ffffff" fillOpacity=".85" /></>}
      <text x="32" y={y} textAnchor="middle" dominantBaseline="central" fontFamily="'Space Grotesk',Manrope,sans-serif" fontWeight="800" fontSize={fs} fill={t.text} stroke={ti === 4 ? '#ffffff' : 'none'} strokeOpacity=".35" strokeWidth=".6">{lv}</text>
    </svg>
  );
}

export function LevelGuide({ level, xp }: { level: number; xp: number }) {
  return (<div className="space-y-4">
    {TIERS.map((t, ti) => (
      <div key={t.name} className="panel p-5">
        <div className="flex items-center justify-between flex-wrap gap-2"><div><h2 className="text-lg font-bold">{t.name} <span className="muted text-sm font-medium">levels {t.range}</span></h2>
          <p className="muted text-sm">{ti === 4 ? 'The diamond tier. Only the most dedicated students reach it.' : ti === 3 ? 'Gold shields with a crown.' : ti === 2 ? 'Winged shields.' : ti === 1 ? 'Hexagon badges.' : 'Where every student starts.'}</p></div></div>
        <div className="grid grid-cols-5 gap-2 mt-4">{[1, 2, 3, 4, 5].map((k) => { const lv = ti * 5 + k, got = level >= lv; return (
          <div key={lv} className={'text-center rounded-xl py-3 ' + (lv === level ? 'bg-accent/15 border border-accent' : 'bg-surf2')} style={{ opacity: got ? 1 : 0.45 }}>
            <div className="flex justify-center"><LevelBadge level={lv} size={46} /></div>
            <p className="text-[11px] mt-1.5 font-bold">{lv === level ? 'You' : 'Lv ' + lv}</p><p className="muted text-[10.5px]">{xpFor(lv).toLocaleString()} XP</p></div>); })}</div>
      </div>))}
    <p className="muted text-sm">You have {xp.toLocaleString()} XP. Earn XP with daily practice, lessons, exams and tournaments.</p>
  </div>);
}
