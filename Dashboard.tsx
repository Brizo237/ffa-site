import { useEffect, useState } from 'react';
import { Flame, Star, Medal, Users, GraduationCap, Clock3, BookOpen, Trophy, Video, ClipboardList, CalendarPlus, HelpCircle, FolderOpen, CheckCircle2, ArrowRight, UserPlus, Library } from 'lucide-react';
import { api, post, fmt, LEVELS } from './api';
import { t } from './i18n';
import { LevelBadge } from './LevelBadge';
import { Stat, BarChart, MiniCalendar, Empty } from './Widgets';

const Quick = ({ icon: I, label, sub, onClick }: any) => (<button onClick={onClick} className="panel p-4 text-left hover:border-accent transition-colors group"><span className="w-10 h-10 rounded-xl bg-accent/15 text-accent2 grid place-items-center"><I size={19} /></span><b className="block mt-3 text-sm">{label}</b><span className="muted text-xs">{sub}</span></button>);

function Upcoming({ go }: { go: (p: string) => void }) {
  const [cls, setCls] = useState<any[]>([]); const [tr, setTr] = useState<any[]>([]);
  useEffect(() => { api('/live-classes').then((d) => setCls(d.classes.filter((c: any) => new Date(c.ends_at) > new Date()).slice(0, 3))).catch(() => {}); api('/tournaments').then((d) => setTr(d.tournaments.filter((x: any) => x.phase !== 'ENDED').slice(0, 3))).catch(() => {}); }, []);
  return (<div className="panel p-5"><div className="flex justify-between items-center"><h2 className="font-bold">Coming up</h2></div>
    {tr.map((x) => <button key={x.id} onClick={() => go('tournaments')} className="w-full text-left flex items-center gap-3 mt-3 p-3 rounded-xl bg-surf2 hover:bg-line/40"><Trophy size={18} className="text-gold" /><span className="flex-1 min-w-0"><b className="text-sm block truncate">{x.title}</b><span className="muted text-xs">{x.phase === 'LIVE' ? 'Live now' : 'Opens ' + fmt(x.starts_at)}</span></span><span className={'chip ' + (x.phase === 'LIVE' ? 'live' : 'up')}>{x.phase === 'LIVE' ? 'LIVE' : 'SOON'}</span></button>)}
    {cls.map((c) => <button key={c.id} onClick={() => go('classes')} className="w-full text-left flex items-center gap-3 mt-3 p-3 rounded-xl bg-surf2 hover:bg-line/40"><Video size={18} className="text-accent2" /><span className="flex-1 min-w-0"><b className="text-sm block truncate">{c.title}</b><span className="muted text-xs">{fmt(c.starts_at)} · {c.teacher}</span></span></button>)}
    {!tr.length && !cls.length && <Empty>No tournaments or live classes scheduled yet.</Empty>}</div>);
}

function StudentHome({ u, go, toast }: any) {
  const [st, setSt] = useState<any>(null); const [tutor, setTutor] = useState<any>(null); const [act, setAct] = useState<any>({ week: [], studiedDays: [] });
  const load = () => { api('/me/stats').then(setSt).catch(() => {}); api('/me/tutor').then((d) => setTutor(d.tutor)).catch(() => {}); api('/me/activity').then(setAct).catch(() => {}); };
  useEffect(load, []);
  async function checkin() { const d = await post('/me/checkin'); toast(d.xpGained ? `+${d.xpGained} XP. See you tomorrow!` : 'Already checked in today'); load(); }
  const first = (u.full_name || '').split(' ')[0];
  if (!st) return <p className="muted">Loading your progress…</p>;
  const span = Math.max(1, st.nextLevelXp - st.levelFloor), pct = st.maxed ? 100 : Math.min(100, ((st.xp - st.levelFloor) / span) * 100);
  return (<div className="space-y-4">
    <div className="panel-hi p-5 md:p-7 flex flex-wrap items-center gap-6">
      <div className="pop"><LevelBadge level={st.level} size={92} /></div>
      <div className="flex-1 min-w-[220px]"><p className="eyebrow">{st.tier} tier</p><h1 className="text-2xl md:text-3xl font-bold mt-1">{t('welcome')}, {first}.</h1>
        <div className="flex justify-between text-xs mt-3 muted"><span>Level {st.level}</span><span>{st.maxed ? 'Max level reached' : `${(st.xp - st.levelFloor).toLocaleString()} / ${span.toLocaleString()} XP to level ${st.level + 1}`}</span></div><div className="bar mt-1.5"><i style={{ width: pct + '%' }} /></div>
        <div className="flex flex-wrap gap-2.5 mt-4"><button className="btn primary" disabled={st.checkedInToday} onClick={checkin}>{st.checkedInToday ? t('checkedin') : t('checkin')}</button><button className="btn dark" onClick={() => go('practice')}>{t('practice')} <ArrowRight size={15} /></button><button className="btn ghost" onClick={() => go('levels')}>All levels</button></div></div>
    </div>
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
      <Stat icon={<Star size={20} />} label="Total XP" value={st.xp.toLocaleString()} tone="gold" /><Stat icon={<Flame size={20} />} label="Day streak" value={st.streak} hint={`Best: ${st.bestStreak}`} tone="pink" />
      <Stat icon={<Medal size={20} />} label="Rank" value={'#' + st.rank} /><Stat icon={<CheckCircle2 size={20} />} label="Badges earned" value={st.badges.length} tone="green" /></div>
    <div className="grid lg:grid-cols-[1.4fr_1fr] gap-4">
      <div className="panel p-5"><div className="flex justify-between items-center mb-4"><h2 className="font-bold">XP this week</h2><span className="muted text-xs">Last 7 days</span></div>
        <BarChart data={act.week.map((d: any) => ({ label: new Date(d.day + 'T12:00:00').toLocaleDateString([], { weekday: 'short' }).slice(0, 3), value: d.xp }))} /></div>
      <div className="panel p-5"><MiniCalendar studied={act.studiedDays} /></div></div>
    <div className="grid lg:grid-cols-2 gap-4"><Upcoming go={go} />
      <div className="space-y-4"><div className="panel p-5"><h2 className="font-bold">{t('yourTutor')}</h2>{tutor ? <p className="mt-2"><b>{tutor.full_name}</b><br /><span className="muted text-sm">{tutor.email}</span></p> : <p className="muted text-sm mt-2">{t('noTutor')}</p>}</div>
        <div className="panel p-5"><h2 className="font-bold">{t('badges')}</h2>{st.badges.length ? <div className="flex flex-wrap gap-2 mt-3">{st.badges.map((b: any) => <span key={b.code} className="chip" title={b.description}>{b.icon} {b.name}</span>)}</div> : <Empty>Answer your first practice question to earn a badge.</Empty>}</div></div></div>
  </div>);
}

function TeacherHome({ u, go }: any) {
  const [o, setO] = useState<any>({}); const [kids, setKids] = useState<any[]>([]);
  useEffect(() => { api('/teacher/overview').then(setO).catch(() => {}); api('/teacher/students').then((d) => setKids(d.students)).catch(() => {}); }, []);
  return (<div className="space-y-4"><div><p className="eyebrow">Teacher workspace</p><h1 className="text-2xl md:text-3xl font-bold mt-1">{t('welcome')}, {u.full_name}.</h1></div>
    <div className="grid grid-cols-2 xl:grid-cols-3 gap-3"><Stat icon={<Users size={20} />} label="Your students" value={o.students} /><Stat icon={<BookOpen size={20} />} label="Your courses" value={o.courses} tone="green" /><Stat icon={<ClipboardList size={20} />} label="Your exams" value={o.exams} tone="gold" />
      <Stat icon={<Video size={20} />} label="Upcoming classes" value={o.classes} tone="pink" /><Stat icon={<Trophy size={20} />} label="Your tournaments" value={o.tournaments} tone="gold" /><Stat icon={<HelpCircle size={20} />} label="MCQs you wrote" value={o.questions} /></div>
    <h2 className="font-bold pt-2">Quick actions</h2>
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3"><Quick icon={CalendarPlus} label="Schedule class" sub="Add a Zoom or Meet link" onClick={() => go('classmanage')} /><Quick icon={ClipboardList} label="Create exam" sub="Timed MCQ exams" onClick={() => go('examsmanage')} /><Quick icon={HelpCircle} label="Add MCQs" sub="Question bank" onClick={() => go('questionbank')} />
      <Quick icon={Trophy} label="Tournament" sub="Set prizes" onClick={() => go('manage')} /><Quick icon={Library} label="Build course" sub="Modules and lessons" onClick={() => go('coursebuilder')} /><Quick icon={FolderOpen} label="Past papers" sub="Add GCE paper links" onClick={() => go('papers')} /></div>
    <div className="grid lg:grid-cols-2 gap-4"><div className="panel p-5"><h2 className="font-bold">Students you tutor</h2>
      {kids.map((k) => <div key={k.id} className="flex items-center gap-3 border-t first:border-0 mt-3 pt-3 first:pt-0"><LevelBadge level={k.level} size={34} /><span className="flex-1 min-w-0"><b className="text-sm block truncate">{k.full_name}</b><span className="muted text-xs">{k.academic_level} · {k.email}</span></span><span className="muted text-xs">{k.xp} XP</span></div>)}
      {!kids.length && <Empty>No students assigned yet.</Empty>}</div><Upcoming go={go} /></div></div>);
}

function AdminHome({ u, go }: any) {
  const [o, setO] = useState<any>(null); const [un, setUn] = useState(0);
  useEffect(() => { api('/admin/overview').then(setO).catch(() => {}); api('/admin/students/unassigned').then((d) => setUn(d.students.length)).catch(() => {}); }, []);
  const name = (k: string) => (LEVELS.find((l) => l[0] === k)?.[1] || k).replace('GCE ', '').replace(' Level', '');
  return (<div className="space-y-4"><div><p className="eyebrow">Administration</p><h1 className="text-2xl md:text-3xl font-bold mt-1">{t('welcome')}, Admin.</h1></div>
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-3"><Stat icon={<Users size={20} />} label="Active students" value={o?.students} hint={o ? `+${o.new_week} this week` : ''} /><Stat icon={<GraduationCap size={20} />} label="Active teachers" value={o?.teachers} tone="green" /><Stat icon={<Clock3 size={20} />} label="Pending approvals" value={o?.pending} tone="gold" /><Stat icon={<Trophy size={20} />} label="Live tournaments" value={o?.live_tournaments} tone="pink" /></div>
    {(o?.pending > 0 || un > 0) && <div className="panel p-5 border-gold/50 space-y-1">{o?.pending > 0 && <p><b>{o.pending}</b> registration(s) waiting. <button className="text-accent2 font-bold" onClick={() => go('registrations')}>Review</button></p>}{un > 0 && <p><b>{un}</b> student(s) without a tutor. <button className="text-accent2 font-bold" onClick={() => go('tutors')}>Assign tutors</button></p>}</div>}
    <h2 className="font-bold pt-1">Quick access</h2>
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-7 gap-3"><Quick icon={UserPlus} label="Registrations" sub="Approve students" onClick={() => go('registrations')} /><Quick icon={Users} label="People" sub="Add, assign, delete" onClick={() => go('people')} /><Quick icon={GraduationCap} label="Tutors" sub="Assign to students" onClick={() => go('tutors')} /><Quick icon={BookOpen} label="Subjects" sub="GCE catalogue" onClick={() => go('subjectsadmin')} />
      <Quick icon={Trophy} label="Tournaments" sub="Run and award" onClick={() => go('manage')} /><Quick icon={Library} label="Courses" sub="Publish content" onClick={() => go('coursebuilder')} /><Quick icon={FolderOpen} label="Past papers" sub="GCE paper links" onClick={() => go('papers')} /></div>
    <div className="grid lg:grid-cols-2 gap-4"><div className="panel p-5"><h2 className="font-bold mb-4">Students by pathway</h2>{o?.byLevel?.length ? <BarChart data={o.byLevel.map((x: any) => ({ label: name(x.level), value: x.n }))} /> : <Empty>No active students yet.</Empty>}</div>
      <div className="panel p-5"><h2 className="font-bold">Content</h2><div className="grid grid-cols-2 gap-3 mt-4"><div className="bg-surf2 rounded-xl p-4"><p className="muted text-xs">Published courses</p><p className="display text-2xl font-bold">{o?.courses ?? '–'}</p></div><div className="bg-surf2 rounded-xl p-4"><p className="muted text-xs">Published exams</p><p className="display text-2xl font-bold">{o?.exams ?? '–'}</p></div></div></div></div></div>);
}

export default function Dashboard({ u, go, toast }: { u: any; go: (p: string) => void; toast: (m: string) => void }) {
  if (u.role === 'STUDENT') return <StudentHome u={u} go={go} toast={toast} />;
  if (u.role === 'TEACHER') return <TeacherHome u={u} go={go} />;
  return <AdminHome u={u} go={go} />;
}
