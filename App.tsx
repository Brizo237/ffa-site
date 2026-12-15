import { useCallback, useEffect, useState } from 'react';
import { Sun, Moon, GraduationCap, LogOut, Bell, MoreHorizontal, UserCog, LayoutDashboard, BookOpen, Trophy, Target, Medal, Video, CalendarDays, ChartNoAxesCombined, Users, ClipboardList, Settings2, Menu, X, Layers, FolderOpen, ListChecks, HelpCircle, Library, Shapes } from 'lucide-react';
import { api, post, patch } from './api';
import { t, getLang, setLang } from './i18n';
import { getTheme, setTheme, type Theme } from './theme';
import { LevelBadge, LevelGuide } from './LevelBadge';
import Home from './Home';
import Auth from './Auth';
import Dashboard from './Dashboard';
import Practice from './Practice';
import Tournaments from './Tournaments';
import Leaderboard from './Leaderboard';
import Notifications from './Notifications';
import PastPapers from './PastPapers';
import { Courses, LiveClasses, Timetable, Progress } from './Learning';
import { Exams, ExamBuilder } from './Exams';
import CourseBuilder from './CourseBuilder';
import { LiveClassManager } from './Teacher';
import { MySubjects, SubjectsAdmin } from './Subjects';
import { Registrations, Tutors, QuestionBank, ManageTournaments } from './Admin';
import People from './People';
import HelpAssistant from './HelpAssistant';

type NavItem = [string, string, any];

export default function App() {
  const [u, setU] = useState<any>(null); const [page, setPage] = useState('home'); const [msg, setMsg] = useState(''); const [unread, setUnread] = useState(0);
  const [open, setOpen] = useState(false); const [theme, setThemeState] = useState<Theme>(getTheme()); const [stats, setStats] = useState<any>(null); const [, bump] = useState(0);
  const toast = useCallback((m: string) => { setMsg(m); setTimeout(() => setMsg(''), 6000); }, []);
  const refreshUnread = useCallback(() => { api('/notifications/unread-count').then((d) => setUnread(d.unread)).catch(() => {}); }, []);
  const startSession = useCallback(async (fallback?: any) => { try { const d = await api('/auth/me'); setU(d.user); if (d.user.language) setLang(d.user.language); } catch { if (fallback) setU(fallback); else return; } setPage('dashboard'); }, []);
  useEffect(() => { startSession(); }, [startSession]);
  useEffect(() => { if (!u) return; refreshUnread(); const h = setInterval(refreshUnread, 30000); return () => clearInterval(h); }, [u, refreshUnread]);
  useEffect(() => { if (u?.role === 'STUDENT') api('/me/stats').then(setStats).catch(() => {}); }, [u, page]);
  const go = (p: string) => { setPage(p); setOpen(false); window.scrollTo(0, 0); };
  const signout = async () => { await post('/auth/logout').catch(() => {}); setU(null); setStats(null); setPage('home'); };
  const flip = () => { const n: Theme = theme === 'dark' ? 'light' : 'dark'; setTheme(n); setThemeState(n); };
  const lang = (l: 'en' | 'fr') => { setLang(l); bump((n) => n + 1); if (u) patch('/me/language', { language: l }).catch(() => {}); };

  const student: NavItem[] = [['dashboard', t('dashboard'), LayoutDashboard], ['practice', t('practice'), Target], ['tournaments', t('tournaments'), Trophy], ['leaderboard', t('leaderboard'), Medal], ['levels', 'Levels', Layers], ['courses', t('learning'), BookOpen], ['exams', t('exams'), ClipboardList], ['subjects', 'My subjects', ListChecks], ['papers', t('past'), FolderOpen], ['classes', t('classes'), Video], ['timetable', t('timetable'), CalendarDays], ['progress', t('progress'), ChartNoAxesCombined]];
  const teacher: NavItem[] = [['dashboard', t('dashboard'), LayoutDashboard], ['classmanage', t('classes'), Video], ['examsmanage', t('examBuilder'), ClipboardList], ['questionbank', t('questionbank'), HelpCircle], ['manage', t('manageTournaments'), Settings2], ['coursebuilder', t('courseBuilder'), Library], ['papers', t('past'), FolderOpen], ['leaderboard', t('leaderboard'), Medal], ['timetable', t('timetable'), CalendarDays]];
  const admin: NavItem[] = [['dashboard', t('dashboard'), LayoutDashboard], ['registrations', t('registrations'), Users], ['people', 'People', UserCog], ['tutors', t('tutors'), GraduationCap], ['subjectsadmin', 'Subjects', Shapes], ['manage', t('manageTournaments'), Settings2], ['coursebuilder', t('courseBuilder'), Library], ['examsmanage', t('examBuilder'), ClipboardList], ['questionbank', t('questionbank'), HelpCircle], ['classmanage', t('classes'), Video], ['papers', t('past'), FolderOpen], ['tournaments', t('tournaments'), Trophy], ['leaderboard', t('leaderboard'), Medal]];
  const nav: NavItem[] = u ? [...(u.role === 'STUDENT' ? student : u.role === 'TEACHER' ? teacher : admin), ['notifications', t('notifications'), Bell]] : [];
  const tabIds: Record<string, string[]> = { STUDENT: ['dashboard', 'practice', 'tournaments', 'leaderboard'], TEACHER: ['dashboard', 'classmanage', 'examsmanage', 'questionbank'], ADMIN: ['dashboard', 'registrations', 'people', 'manage'] };
  const short: Record<string, string> = { dashboard: 'Home', practice: 'Practice', tournaments: 'Play', leaderboard: 'Ranks', classmanage: 'Classes', examsmanage: 'Exams', questionbank: 'MCQs', registrations: 'Approve', people: 'People', manage: 'Cups' };
  const tabs: NavItem[] = u ? (tabIds[u.role] || []).map((id) => { const n = nav.find((x) => x[0] === id)!; return [id, short[id] || n[1], n[2]] as NavItem; }) : [];
  const title = nav.find((n) => n[0] === page)?.[1] || '';

  function view() {
    switch (page) {
      case 'dashboard': return <Dashboard u={u} go={go} toast={toast} />;
      case 'practice': return <Practice u={u} />;
      case 'tournaments': return <Tournaments u={u} />;
      case 'leaderboard': return <Leaderboard />;
      case 'levels': return <div><h1 className="text-2xl md:text-3xl font-bold mb-5">Levels and badges</h1><LevelGuide level={stats?.level || 1} xp={stats?.xp || 0} /></div>;
      case 'courses': return <Courses u={u} toast={toast} />;
      case 'exams': return <Exams u={u} />;
      case 'subjects': return <MySubjects u={u} toast={toast} />;
      case 'papers': return <PastPapers u={u} toast={toast} />;
      case 'classes': return <LiveClasses u={u} />;
      case 'timetable': return <Timetable />;
      case 'progress': return <Progress />;
      case 'notifications': return <Notifications refresh={refreshUnread} />;
      case 'registrations': return <Registrations toast={toast} />;
      case 'people': return <People toast={toast} />;
      case 'tutors': return <Tutors toast={toast} />;
      case 'subjectsadmin': return <SubjectsAdmin toast={toast} />;
      case 'questionbank': return <QuestionBank toast={toast} admin={u.role === 'ADMIN'} />;
      case 'manage': return <ManageTournaments toast={toast} />;
      case 'coursebuilder': return <CourseBuilder toast={toast} admin={u.role === 'ADMIN'} />;
      case 'examsmanage': return <ExamBuilder toast={toast} />;
      case 'classmanage': return <LiveClassManager toast={toast} />;
      default: return null;
    }
  }

  const Logo = ({ onClick }: { onClick: () => void }) => (<button onClick={onClick} className="flex items-center gap-2.5 text-left"><img src="/logo.png" alt="" width={44} height={44} className="w-10 h-10 sm:w-11 sm:h-11 object-contain shrink-0" />
    <span className="leading-tight min-w-0"><b className="display text-[15px] sm:text-[17px] block tracking-tight whitespace-nowrap">Future Focus<span className="text-accent">.</span></b><small className="text-mute tracking-[.28em] text-[10px] font-bold">ACADEMY</small></span></button>);
  const Lang = () => (<div className="flex rounded-lg border border-line overflow-hidden text-xs font-bold" role="group" aria-label="Language">{(['en', 'fr'] as const).map((l) => <button key={l} onClick={() => lang(l)} className={'px-2.5 py-1.5 ' + (getLang() === l ? 'bg-accent text-white' : 'text-mute')}>{l.toUpperCase()}</button>)}</div>);

  const Theme = () => (<button className="iconbtn" onClick={flip} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} title={theme === 'dark' ? 'Light mode' : 'Dark mode'}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>);
  const shown = (n: string) => (u?.role === 'ADMIN' ? 'Admin' : n);

  if (!u) return (<div className="min-h-screen flex flex-col">
    <header className="sticky top-0 z-30 backdrop-blur-xl bg-surf/70 border-b border-line"><div className="max-w-7xl mx-auto px-4 sm:px-6 h-[68px] flex items-center justify-between gap-2"><Logo onClick={() => setPage('home')} />
      <div className="flex items-center gap-1.5 sm:gap-2"><div className="hidden sm:block"><Lang /></div><button className="iconbtn sm:hidden text-xs font-extrabold" aria-label="Change language" onClick={() => lang(getLang() === 'en' ? 'fr' : 'en')}>{getLang() === 'en' ? 'FR' : 'EN'}</button><Theme /><button className="btn ghost hidden sm:inline-flex" onClick={() => setPage('login')}>{t('login')}</button><button className="btn primary !px-4 sm:!px-[22px] !py-2.5 sm:!py-3" onClick={() => setPage(window.innerWidth < 640 ? 'login' : 'register')}>{window.innerWidth < 640 ? t('login') : t('register')}</button></div></div></header>
    <main className="flex-1">{page === 'login' || page === 'register' ? <Auth mode={page} setMode={setPage as any} back={() => setPage('home')} onLogin={(x) => startSession(x)} /> : <Home onRegister={() => setPage('register')} onLogin={() => setPage('login')} />}</main>
    <footer className="border-t border-line p-8 text-center text-sm text-mute bg-surf/40">FUTURE FOCUS ACADEMY &middot; Cameroon &middot; Learn. Practice. Achieve. &middot; &copy; {new Date().getFullYear()}</footer><HelpAssistant user={null} tabbar={false} /></div>);

  const side = (<div className="flex flex-col h-full"><div className="p-5"><Logo onClick={() => go('dashboard')} /></div>
    <nav className="px-3 flex-1 overflow-y-auto space-y-1 pb-3">{nav.map(([id, label, I]) => <button key={id} onClick={() => go(id)} className={'navbtn ' + (page === id ? 'active' : '')}><I size={18} /><span className="flex-1">{label}</span>{id === 'notifications' && unread > 0 && <span className="bg-accent text-white text-[10px] font-black rounded-full min-w-[18px] h-[18px] grid place-items-center px-1">{unread > 9 ? '9+' : unread}</span>}</button>)}</nav>
    <div className="p-3 border-t border-line"><div className="flex items-center gap-3 p-2">{u.role === 'STUDENT' && stats ? <LevelBadge level={stats.level} size={38} /> : u.avatar_url ? <img src={u.avatar_url} alt="" referrerPolicy="no-referrer" className="w-9 h-9 rounded-full" /> : <span className="w-9 h-9 rounded-full bg-accent/20 text-accent2 grid place-items-center font-bold">{(shown(u.full_name || '?') || '?')[0]}</span>}
      <span className="min-w-0 flex-1"><b className="text-sm block truncate">{shown(u.full_name)}</b><span className="muted text-[11px]">{u.role === 'STUDENT' ? u.public_id : u.role === 'ADMIN' ? 'Administrator' : 'Teacher'}</span></span></div>
      <div className="lg:hidden flex items-center gap-2 px-2 pb-2"><Lang /></div><button className="navbtn" onClick={signout}><LogOut size={17} /> {t('signout')}</button></div></div>);

  return (<div className="min-h-screen lg:grid lg:grid-cols-[264px_1fr]">
    <aside className="hidden lg:block bg-surf/70 backdrop-blur-xl border-r border-line sticky top-0 h-screen">{side}</aside>
    {open && <div className="lg:hidden fixed top-0 left-0 right-0 bottom-0 z-40 flex"><aside className="w-[280px] max-w-[85vw] bg-surf border-r border-line h-full">{side}</aside><button aria-label="Close menu" className="flex-1 bg-black/60" onClick={() => setOpen(false)} /></div>}
    <div className="min-w-0 flex flex-col"><header className="sticky top-0 z-30 bg-surf/70 backdrop-blur-xl border-b border-line"><div className="px-4 md:px-8 h-[64px] flex items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0"><button className="lg:hidden p-2 -ml-2" aria-label="Open menu" onClick={() => setOpen(true)}>{open ? <X /> : <Menu />}</button><h2 className="display text-lg truncate">{title}</h2></div>
      <div className="flex items-center gap-2"><div className="hidden sm:block"><Lang /></div><Theme /><button aria-label={t('notifications')} onClick={() => go('notifications')} className="iconbtn relative"><Bell size={18} />{unread > 0 && <span className="absolute -top-0.5 -right-0.5 bg-accent text-white text-[10px] font-black rounded-full min-w-[18px] h-[18px] grid place-items-center">{unread > 9 ? '9+' : unread}</span>}</button></div></div></header>
      <main key={getLang() + page} className="p-4 md:p-8 pb-28 lg:pb-10 max-w-7xl w-full mx-auto">{view()}</main></div>
    <nav className="tabbar lg:hidden no-print" aria-label="Main">{tabs.map(([id, label, I]) => <button key={id} onClick={() => go(id)} className={'tab ' + (page === id ? 'active' : '')}><I size={20} /><span>{label}</span></button>)}<button onClick={() => setOpen(true)} className="tab"><MoreHorizontal size={20} /><span>More</span></button></nav>
    <HelpAssistant user={u} tabbar />
    {msg && <div role="status" className="fixed bottom-24 lg:bottom-6 right-4 left-4 sm:left-auto bg-navy text-white p-4 rounded-2xl shadow-2xl max-w-sm z-50" onClick={() => setMsg('')}>{msg}</div>}
  </div>);
}
