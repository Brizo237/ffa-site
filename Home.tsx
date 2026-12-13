import { ArrowRight, Trophy, Flame, ClipboardList, Users, Video, BookOpen, GraduationCap, CheckCircle2 } from 'lucide-react';
import { LEVELS } from './api';
import { LevelBadge, TIERS } from './LevelBadge';
import { t } from './i18n';

export default function Home({ onRegister, onLogin }: { onRegister: () => void; onLogin: () => void }) {
  return (<>
    <section className="relative overflow-hidden border-b border-line"><div className="absolute inset-0 glow" /><div className="absolute inset-0 dots opacity-60" />
      <div className="relative max-w-6xl mx-auto px-5 pt-14 pb-16 md:pt-24 md:pb-24 grid lg:grid-cols-[1.15fr_.85fr] gap-12 items-center">
        <div>
          <p className="eyebrow">E-learning &middot; Cameroon GCE</p>
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.02] mt-5">Learn. Practice.<br />Achieve<span className="text-accent">.</span></h1>
          <p className="text-mute text-lg md:text-xl leading-relaxed mt-6 max-w-xl">{t('heroSub')}</p>
          <div className="flex flex-wrap gap-3 mt-8"><button className="btn primary" onClick={onRegister}>{t('startLearning')} <ArrowRight size={17} /></button><button className="btn ghost" onClick={onLogin}>{t('login')}</button></div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 mt-8 text-sm text-mute">{['GCE Ordinary and Advanced Level', 'TVEE', 'Continue with Google'].map((x) => <span key={x} className="inline-flex items-center gap-1.5"><CheckCircle2 size={15} className="text-accent" />{x}</span>)}</div>
        </div>
        <div className="panel-hi p-5 md:p-6">
          <div className="flex items-center gap-4"><LevelBadge level={23} size={78} /><div><p className="muted text-xs font-bold tracking-widest">DIAMOND TIER</p><p className="display text-2xl font-bold">Level 23</p><div className="bar w-44 mt-2"><i style={{ width: '64%' }} /></div></div></div>
          <div className="mt-5 space-y-2">{[['Amina T.', 24, 900], ['Brice N.', 19, 800], ['Sandra K.', 12, 700]].map(([n, lv, s], i) => (
            <div key={n as string} className="flex items-center justify-between bg-surf2 rounded-xl px-3.5 py-2.5"><span className="flex items-center gap-2.5 text-sm"><b className="display">{i + 1}</b><LevelBadge level={lv as number} size={26} />{n}</span><b className="text-sm">{s} pts</b></div>))}</div>
          <p className="muted text-[11px] mt-3">Sample tournament leaderboard</p>
        </div>
      </div></section>

    <section className="max-w-6xl mx-auto px-5 py-16">
      <p className="eyebrow">01 &mdash; Pathways</p><h2 className="text-3xl md:text-4xl font-bold mt-3">Choose your pathway.</h2>
      <div className="mt-8 border border-line rounded-2xl overflow-hidden divide-y divide-line">{LEVELS.map(([k, name]) => (
        <button key={k} onClick={onRegister} className="w-full flex items-center justify-between gap-4 p-5 md:p-6 text-left hover:bg-surf transition-colors"><span className="flex items-center gap-4"><GraduationCap className="text-accent" /><span><b className="display text-lg block">{name}</b><span className="muted text-sm">{k === 'OL' ? 'Ordinary Level: grades A, B and C are passes.' : k === 'AL' ? 'Advanced Level: grades A to E are passes.' : k === 'ACADEMY' ? 'Digital skills and career courses.' : 'Technical and vocational pathways.'}</span></span></span><ArrowRight size={18} className="text-mute shrink-0" /></button>))}</div>
    </section>

    <section className="border-y border-line bg-surf"><div className="max-w-6xl mx-auto px-5 py-16">
      <p className="eyebrow">02 &mdash; Levels</p><h2 className="text-3xl md:text-4xl font-bold mt-3 max-w-2xl">Climb from level 1 to 25. Earn your diamond.</h2>
      <p className="text-mute mt-3 max-w-2xl">Every correct answer, lesson, exam and tournament earns XP. As your level grows, your badge changes colour and shape.</p>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-8">{TIERS.map((t, i) => (<div key={t.name} className="panel p-5 text-center"><div className="flex justify-center"><LevelBadge level={i * 5 + 3} size={64} /></div><p className="display font-bold mt-3">{t.name}</p><p className="muted text-xs">Levels {t.range}</p></div>))}</div>
    </div></section>

    <section className="max-w-6xl mx-auto px-5 py-16">
      <p className="eyebrow">03 &mdash; What you get</p><h2 className="text-3xl md:text-4xl font-bold mt-3">Everything to study harder.</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">{([[Trophy, 'Tournaments with prizes', 'Compete with students at your level. Winners unlock free courses.'], [Flame, 'Streaks and badges', 'Study a little every day and watch your badge change.'], [ClipboardList, 'GCE practice and exams', 'Instant marking and a short explanation for every answer.'], [Users, 'A tutor for every student', 'You are matched with a tutor when your account is approved.'], [Video, 'Live classes', 'Join your teacher online with one tap.'], [BookOpen, 'Courses and past papers', 'Lessons, notes and past GCE papers in one place.']] as any[]).map(([I, h, d]) => (
        <div key={h} className="panel p-6"><span className="w-11 h-11 rounded-xl bg-accent/15 text-accent2 grid place-items-center"><I size={21} /></span><b className="display text-lg block mt-4">{h}</b><p className="muted text-sm mt-1.5">{d}</p></div>))}</div>
    </section>
    <section className="max-w-6xl mx-auto px-5 pb-20"><div className="panel-hi p-8 md:p-12 text-center"><h2 className="text-3xl md:text-4xl font-bold">Ready to start?</h2><p className="text-mute mt-3">Create your account in under a minute, or continue with Google.</p><button className="btn primary mt-6" onClick={onRegister}>{t('startLearning')} <ArrowRight size={17} /></button></div></section>
  </>);
}
