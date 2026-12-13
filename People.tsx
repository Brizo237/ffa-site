import { useEffect, useState } from 'react';
import { Search, UserPlus, GraduationCap, KeyRound, Trash2, Ban, RotateCcw, X } from 'lucide-react';
import { api, post, patch, del, fmt, LEVELS } from './api';
import { LevelBadge } from './LevelBadge';
import { PageTitle, Empty } from './Widgets';

type Mode = '' | 'student' | 'teacher';

export default function People({ toast }: { toast: (m: string) => void }) {
  const [rows, setRows] = useState<any[]>([]); const [teachers, setTeachers] = useState<any[]>([]);
  const [role, setRole] = useState(''); const [status, setStatus] = useState(''); const [q, setQ] = useState(''); const [mode, setMode] = useState<Mode>('');
  const [busy, setBusy] = useState(false); const [act, setAct] = useState<{ id: string; kind: 'delete' | 'password' } | null>(null); const [pw, setPw] = useState('');
  const [f, setF] = useState({ fullName: '', email: '', phone: '', password: '', academicLevel: 'OL' });
  const load = () => api(`/admin/people?role=${role}&status=${status}&q=${encodeURIComponent(q)}`).then((d) => setRows(d.people)).catch(() => {});
  useEffect(() => { const h = setTimeout(load, 250); return () => clearTimeout(h); }, [role, status, q]);
  useEffect(() => { api('/admin/people?role=TEACHER&status=ACTIVE').then((d) => setTeachers(d.people)).catch(() => {}); }, [rows.length]);
  const run = async (fn: () => Promise<any>, ok?: string | ((d: any) => string)) => { try { const d = await fn(); if (ok) toast(typeof ok === 'function' ? ok(d) : ok); load(); } catch (e: any) { toast(e.message); } };

  async function add(e: React.FormEvent) {
    e.preventDefault(); setBusy(true);
    try {
      if (mode === 'student') { const d = await post('/admin/students', f); toast(`Student created (${d.publicId}). ${d.tutor ? 'Tutor: ' + d.tutor.fullName : 'No tutor available yet.'}`); }
      else { await post('/admin/teachers', { fullName: f.fullName, email: f.email, password: f.password, phone: f.phone || undefined }); toast('Teacher account created'); }
      setF({ ...f, fullName: '', email: '', phone: '', password: '' }); setMode(''); load();
    } catch (x: any) { toast(x.message); } finally { setBusy(false); }
  }
  const chip = (s: string) => <span className={'chip ' + (s === 'ACTIVE' ? 'live' : s === 'PENDING' ? 'up' : 'end')}>{s}</span>;

  return (<div className="space-y-5">
    <PageTitle title="People" sub="Add, suspend, reset passwords, assign tutors and delete students and teachers." />
    <div className="flex flex-wrap gap-2.5"><button className="btn primary" onClick={() => setMode(mode === 'student' ? '' : 'student')}><UserPlus size={16} /> Add student</button><button className="btn dark" onClick={() => setMode(mode === 'teacher' ? '' : 'teacher')}><GraduationCap size={16} /> Add teacher / tutor</button></div>
    {mode && <form onSubmit={add} className="panel p-5 md:p-6 grid sm:grid-cols-2 gap-3 pop"><h2 className="font-bold sm:col-span-2 flex justify-between">{mode === 'student' ? 'New student' : 'New teacher / tutor'}<button type="button" className="muted" aria-label="Close" onClick={() => setMode('')}><X size={18} /></button></h2>
      <label className="text-sm font-semibold">Full name<input required minLength={3} className="field" value={f.fullName} onChange={(e) => setF({ ...f, fullName: e.target.value })} /></label>
      <label className="text-sm font-semibold">Email<input required type="email" className="field" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
      <label className="text-sm font-semibold">Phone<input className="field" placeholder="+237" value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} /></label>
      <label className="text-sm font-semibold">Password ({mode === 'teacher' ? '12' : '10'}+ characters)<input required type="text" minLength={mode === 'teacher' ? 12 : 10} className="field" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></label>
      {mode === 'student' && <label className="text-sm font-semibold sm:col-span-2">Level<select className="field" value={f.academicLevel} onChange={(e) => setF({ ...f, academicLevel: e.target.value })}>{LEVELS.map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select></label>}
      <p className="muted text-xs sm:col-span-2">{mode === 'student' ? 'The student is active immediately and receives a tutor automatically.' : 'Give the teacher this email and password so they can sign in.'}</p>
      <button disabled={busy} className="btn primary sm:col-span-2">{busy ? 'Saving…' : 'Create account'}</button></form>}

    <div className="panel p-4 md:p-5 grid gap-3 md:grid-cols-[1fr_auto_auto]"><div className="relative"><Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 muted" /><input className="field !mt-0 !pl-10" placeholder="Search name, email or ID" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search people" /></div>
      <select className="field !mt-0" value={role} onChange={(e) => setRole(e.target.value)} aria-label="Role"><option value="">Students and teachers</option><option value="STUDENT">Students</option><option value="TEACHER">Teachers</option></select>
      <select className="field !mt-0" value={status} onChange={(e) => setStatus(e.target.value)} aria-label="Status"><option value="">Any status</option><option value="PENDING">Pending</option><option value="ACTIVE">Active</option><option value="SUSPENDED">Suspended</option><option value="DISMISSED">Deactivated</option></select></div>

    <div className="space-y-3">{rows.map((p) => (<div key={p.id} className="panel p-4 md:p-5">
      <div className="flex flex-wrap items-start gap-3 justify-between"><div className="flex items-center gap-3 min-w-0">{p.role === 'STUDENT' ? <LevelBadge level={p.level} size={42} /> : <span className="w-[42px] h-[42px] rounded-full bg-accent/15 text-accent2 grid place-items-center font-extrabold">{p.full_name[0]}</span>}
        <div className="min-w-0"><b className="block truncate">{p.full_name}</b><span className="muted text-xs break-all">{p.email}{p.phone ? ' · ' + p.phone : ''}</span><div className="flex flex-wrap gap-1.5 mt-1.5">{chip(p.status)}<span className="chip">{p.role === 'STUDENT' ? p.academic_level : 'TEACHER'}</span><span className="muted text-[11px] self-center">{p.public_id} · joined {fmt(p.created_at)}</span></div></div></div>
        <div className="flex flex-wrap gap-2">
          {p.status === 'PENDING' && p.role === 'STUDENT' && <button className="btn primary" onClick={() => run(() => patch(`/admin/registrations/${p.id}/approve`), (d) => (d.tutor ? `Approved. Tutor: ${d.tutor.fullName}` : 'Approved'))}>Approve</button>}
          {p.status === 'SUSPENDED' || p.status === 'DISMISSED' ? <button className="btn dark" onClick={() => run(() => patch(`/admin/people/${p.id}/status`, { status: 'ACTIVE' }), 'Reactivated')}><RotateCcw size={15} /> Reactivate</button>
            : p.status === 'ACTIVE' ? <button className="btn dark" onClick={() => run(() => patch(`/admin/people/${p.id}/status`, { status: 'SUSPENDED' }), 'Suspended')}><Ban size={15} /> Suspend</button> : null}
          <button className="btn dark" onClick={() => { setAct(act?.id === p.id && act?.kind === 'password' ? null : { id: p.id, kind: 'password' }); setPw(''); }}><KeyRound size={15} /> Password</button>
          <button className="btn danger" onClick={() => setAct(act?.id === p.id && act?.kind === 'delete' ? null : { id: p.id, kind: 'delete' })}><Trash2 size={15} /> Delete</button></div></div>
      {p.role === 'STUDENT' && <label className="block text-xs font-bold mt-3 max-w-sm">Tutor<select className="field" value={p.tutor_id || ''} onChange={(e) => e.target.value && run(() => patch(`/admin/students/${p.id}/tutor`, { teacherId: e.target.value }), 'Tutor assigned')}><option value="">{p.tutor_id ? '' : 'Not assigned'}</option>{teachers.map((t) => <option key={t.id} value={t.id}>{t.full_name}</option>)}</select></label>}
      {act?.id === p.id && act?.kind === 'password' && <div className="mt-3 flex flex-wrap gap-2 items-end pop"><label className="text-xs font-bold flex-1 min-w-[200px]">New password (10+ characters)<input className="field" type="text" value={pw} onChange={(e) => setPw(e.target.value)} /></label><button className="btn primary" disabled={pw.length < 10} onClick={() => run(() => post(`/admin/people/${p.id}/password`, { password: pw }), 'Password changed. Give it to the person.').then(() => setAct(null))}>Set password</button></div>}
      {act?.id === p.id && act?.kind === 'delete' && <div className="mt-3 rounded-2xl border border-bad/40 bg-bad/10 p-4 pop"><p className="text-sm"><b>Delete {p.full_name}?</b> {p.role === 'TEACHER' ? 'Their students are given new tutors. ' : 'Their progress, results and XP are removed. '}If the account owns courses, classes or payments, it is deactivated instead so that nothing is lost.</p>
        <div className="flex gap-2 mt-3"><button className="btn danger" onClick={() => run(() => del(`/admin/people/${p.id}`), (d) => (d.deleted ? 'Deleted' : 'Deactivated (it owns content that was kept)')).then(() => setAct(null))}>Yes, delete</button><button className="btn ghost" onClick={() => setAct(null)}>Cancel</button></div></div>}
    </div>))}
      {!rows.length && <div className="panel p-6"><Empty>No people match this search.</Empty></div>}</div></div>);
}
