import { useState } from 'react';
import { CheckCircle2, ArrowLeft } from 'lucide-react';
import { post, LEVELS } from './api';
import GoogleButton from './GoogleButton';

export default function Auth({ mode, setMode, onLogin, back }: { mode: 'login' | 'register'; setMode: (m: 'login' | 'register') => void; onLogin: (u: any) => void; back: () => void }) {
  const [f, setF] = useState({ fullName: '', email: '', phone: '', password: '', academicLevel: 'OL' });
  const [err, setErr] = useState(''); const [busy, setBusy] = useState(false); const [done, setDone] = useState<any>(null);
  const [g, setG] = useState<{ credential: string; name: string; email: string } | null>(null);
  const set = (k: string) => (e: any) => setF({ ...f, [k]: e.target.value });

  async function google(credential: string, level?: string) {
    setErr(''); setBusy(true);
    try {
      const d = await post('/auth/google', { credential, academicLevel: level });
      if (d.user) onLogin(d.user); else if (d.needsLevel) setG({ credential, name: d.name, email: d.email }); else if (d.pending) setDone(d);
    } catch (x: any) { setErr(x.message); } finally { setBusy(false); }
  }
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setErr(''); setBusy(true);
    try { if (mode === 'register') setDone(await post('/auth/register', f)); else onLogin((await post('/auth/login', { email: f.email, password: f.password })).user); }
    catch (x: any) { setErr(x.message); } finally { setBusy(false); }
  }
  const Level = ({ value, onChange }: any) => (<label className="block text-sm font-semibold">Your level<select className="field" value={value} onChange={onChange}>{LEVELS.map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select></label>);

  return (<div className="min-h-[80vh] grid place-items-center p-4 relative">
    <div className="panel-hi p-6 sm:p-8 w-full max-w-md relative">
      <button className="muted text-sm inline-flex items-center gap-1.5 hover:text-fg" onClick={back}><ArrowLeft size={15} /> Back</button>
      {done ? <div className="text-center py-6"><CheckCircle2 className="text-good mx-auto" size={46} /><h2 className="text-2xl font-bold mt-3">Almost there</h2>
        <p className="muted mt-2 text-sm">Your student ID</p><b className="block bg-surf2 border border-line p-4 rounded-xl mt-2 text-lg display tracking-wide">{done.studentId}</b>
        <p className="muted text-sm mt-3">{done.message} Our team has been notified and will assign your tutor as soon as you are approved.</p><button className="btn primary mt-5" onClick={back}>Return home</button></div>
      : g ? <div className="py-4"><h2 className="text-2xl font-bold mt-4">Welcome, {g.name.split(' ')[0]}</h2><p className="muted text-sm mt-1">{g.email}</p>
          <div className="mt-5"><Level value={f.academicLevel} onChange={set('academicLevel')} /></div>
          {err && <p role="alert" className="text-bad text-sm mt-3">{err}</p>}
          <button className="btn primary w-full mt-5" disabled={busy} onClick={() => google(g.credential, f.academicLevel)}>{busy ? 'Please wait…' : 'Create my account'}</button></div>
      : <>
        <p className="eyebrow mt-6">{mode === 'register' ? 'Join the academy' : 'Welcome back'}</p>
        <h2 className="text-3xl font-bold mt-2">{mode === 'register' ? 'Create your student account' : 'Sign in'}</h2>
        {mode === 'register' && <div className="mt-5"><Level value={f.academicLevel} onChange={set('academicLevel')} /></div>}
        <div className="mt-5"><GoogleButton onCredential={(c) => google(c, mode === 'register' ? f.academicLevel : undefined)} /></div>
        <div className="flex items-center gap-3 my-5 muted text-xs"><span className="flex-1 h-px bg-line" />or use your email<span className="flex-1 h-px bg-line" /></div>
        <form onSubmit={submit} className="space-y-4">
          {mode === 'register' && <>
            <label className="block text-sm font-semibold">Full name<input required minLength={3} className="field" value={f.fullName} onChange={set('fullName')} autoComplete="name" /></label>
            <label className="block text-sm font-semibold">Phone number<input className="field" value={f.phone} onChange={set('phone')} placeholder="+237" autoComplete="tel" /></label></>}
          <label className="block text-sm font-semibold">Email<input required type="email" className="field" value={f.email} onChange={set('email')} autoComplete="email" /></label>
          <label className="block text-sm font-semibold">Password<input required minLength={mode === 'register' ? 10 : 1} type="password" className="field" value={f.password} onChange={set('password')} autoComplete={mode === 'register' ? 'new-password' : 'current-password'} /></label>
          {mode === 'register' && <p className="muted text-xs">Use at least 10 characters.</p>}
          {err && <p role="alert" className="text-bad text-sm">{err}</p>}
          <button disabled={busy} className="btn primary w-full">{busy ? 'Please wait…' : mode === 'register' ? 'Submit registration' : 'Sign in'}</button>
        </form>
        <p className="muted text-sm text-center mt-5">{mode === 'register' ? 'Already have an account?' : 'New here?'} <button className="text-accent2 font-bold" onClick={() => { setErr(''); setMode(mode === 'register' ? 'login' : 'register'); }}>{mode === 'register' ? 'Sign in' : 'Create an account'}</button></p>
        <p className="muted text-xs mt-4">New student accounts need administrator approval. Teacher accounts are created by the academy.</p></>}
    </div></div>);
}
