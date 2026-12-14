import { ArrowRight, Trophy, Flame, ClipboardList, Users, Video, BookOpen, GraduationCap, FolderOpen } from 'lucide-react';
import { LEVELS } from './api';
import { LevelBadge, TIERS } from './LevelBadge';
import { t } from './i18n';

const Arrow = () => <i><ArrowRight size={17} /></i>;

export default function Home({ onRegister, onLogin }: { onRegister: () => void; onLogin: () => void }) {
  return (<>
    <section className="relative overflow-hidden">
      <div className="ghost-word absolute -bottom-10 -left-2 text-[clamp(7rem,24vw,17rem)] hidden sm:block" aria-hidden>learn</div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-14 md:pt-16 md:pb-24 grid lg:grid-cols-[1.1fr_.9fr] gap-10 lg:gap-6 items-center">
        <div>
          <p className="eyebrow">E-learning &middot; Cameroon GCE</p>
          <h1 className="mt-5 leading-[.9] tracking-[-0.045em] text-[clamp(3.1rem,12.5vw,7.6rem)]">Future<br />Focus<br /><span className="text-accent">Academy</span></h1>
          <p className="text-mute text-base sm:text-lg md:text-xl leading-relaxed mt-6 max-w-xl">{t('heroSub')}</p>
          <p className="display italic text-fg text-xl mt-5">Learn <span className="text-accent">&bull;</span> Practice <span className="text-accent">&bull;</span> Achieve</p>
          <div className="flex flex-wrap items-center gap-3 mt-8"><button className="btn primary btn-arrow" onClick={onRegister}>{t('startLearning')}<Arrow /></button><button className="btn ghost" onClick={onLogin}>{t('login')}</button></div>
        </div>
        <div className="relative mx-auto w-full max-w-[520px]">
          <div className="panel-hi p-6 sm:p-8 grid place-items-center aspect-[1/1] max-h-[520px]"><img src="/logo.png" alt="Graduation cap, open book and diploma" className="floaty w-[72%] max-w-[330px] object-contain drop-shadow-xl" width={330} height={330} /></div>
          <div className="panel p-3 pr-5 flex items-center gap-3 absolute left-2 sm:-left-8 top-5 pop"><LevelBadge level={23} size={52} /><div><p className="muted text-[10px] font-bold tracking-widest">DIAMOND TIER</p><b className="display">Level 23</b></div></div>
          <div className="panel p-3 pr-5 flex items-center gap-3 absolute right-2 sm:-right-6 top-[44%] pop"><span className="w-10 h-10 rounded-xl bg-gold/20 text-gold grid place-items-center"><Trophy size={20} /></span><div><b className="text-sm block">Tournament live</b><span className="muted text-xs">Win a free course</span></div></div>
          <div className="panel p-3 pr-5 flex items-center gap-3 absolute left-3 sm:left-6 -bottom-5 pop"><span className="w-10 h-10 rounded-xl bg-pink/15 text-pink grid place-items-center"><Flame size={20} /></span><div><b className="text-sm block">12 day streak</b><span className="muted text-xs">Keep it going</span></div></div>
        </div>
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20">
      <div className="flex items-end justify-between gap-4 flex-wrap"><div><p className="eyebrow">01 &mdash; Pathways</p><h2 className="text-3xl md:text-5xl mt-3">Choose your pathway.</h2></div><p className="text-mute max-w-sm text-sm">Ordinary Level, Advanced Level, TVEE and academy courses, built around the Cameroon GCE Board.</p></div>
      <div className="grid md:grid-cols-2 gap-3.5 mt-8">{LEVELS.map(([k, name], i) => (
        <button key={k} onClick={onRegister} className={'navy-card flex items-center gap-4 p-4 sm:p-5 text-left hover:brightness-110 transition ' + (i === 4 ? 'md:col-span-2' : '')}>
          <span className="w-12 h-12 rounded-2xl bg-white/10 grid place-items-center shrink-0"><GraduationCap size={22} /></span>
          <span className="flex-1 min-w-0"><b className="display text-lg block">{name}</b><span className="text-white/65 text-sm">{k === 'OL' ? 'Grades A, B and C are passes.' : k === 'AL' ? 'Grades A to E are passes.' : k === 'ACADEMY' ? 'Digital skills and career courses.' : 'Technical and vocational pathways.'}</span></span>
          <span className="w-10 h-10 rounded-full bg-white text-[#0c1628] grid place-items-center shrink-0"><ArrowRight size={18} /></span></button>))}</div>
    </section>

    <section className="border-y border-line bg-surf/50 backdrop-blur"><div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20">
      <p className="eyebrow">02 &mdash; Levels</p><h2 className="text-3xl md:text-5xl mt-3 max-w-3xl">Climb from level 1 to 25. Earn your diamond.</h2>
      <p className="text-mute mt-4 max-w-2xl">Every correct answer, lesson, exam and tournament earns XP. As your level grows, your badge changes colour and shape.</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 mt-8">{TIERS.map((tr, i) => (<div key={tr.name} className={'panel p-5 text-center ' + (i === 4 ? 'col-span-2 sm:col-span-1' : '')}><div className="flex justify-center"><LevelBadge level={i * 5 + 3} size={68} /></div><p className="display font-extrabold mt-3">{tr.name}</p><p className="muted text-xs">Levels {tr.range}</p></div>))}</div>
    </div></section>

    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14 md:py-20">
      <p className="eyebrow">03 &mdash; What you get</p><h2 className="text-3xl md:text-5xl mt-3">Everything to study harder.</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5 mt-8">{([[Trophy, 'Tournaments with prizes', 'Compete with students at your level. Winners unlock free courses.'], [Flame, 'Streaks and badges', 'Study a little every day and watch your badge change.'], [ClipboardList, 'GCE practice and exams', 'Instant marking and a short explanation for every answer.'], [Users, 'A tutor for every student', 'You are matched with a tutor when your account is approved.'], [Video, 'Live classes', 'Join your teacher online with one tap.'], [FolderOpen, 'GCE past papers', 'Past papers and marking guides by year and subject.']] as any[]).map(([I, h, d]) => (
        <div key={h} className="panel p-5 flex gap-4 items-start"><span className="w-12 h-12 rounded-2xl bg-accent/15 text-accent2 grid place-items-center shrink-0"><I size={22} /></span><div><b className="display text-lg block">{h}</b><p className="muted text-sm mt-1">{d}</p></div></div>))}</div>
    </section>

    <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-20"><div className="navy-card p-8 md:p-12 grid md:grid-cols-[1fr_auto] items-center gap-6"><div><h2 className="text-3xl md:text-4xl">Ready to start?</h2><p className="text-white/70 mt-2">Create your account in under a minute, or continue with Google.</p></div>
      <button className="btn btn-arrow bg-white text-[#0c1628]" onClick={onRegister}>{t('startLearning')}<i style={{ background: '#0c1628', color: '#fff' }}><ArrowRight size={17} /></i></button></div></section>
    <div className="hidden"><BookOpen /></div>
  </>);
}
