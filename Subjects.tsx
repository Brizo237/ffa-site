import { useEffect, useState } from 'react';
import { api, post, put, LEVELS } from './api';
import { PageTitle, Empty } from './Widgets';

const LEVEL_NAME: Record<string, string> = Object.fromEntries(LEVELS);

export function MySubjects({ u, toast }: { u: any; toast: (m: string) => void }) {
  const [subjects, setSubjects] = useState<any[]>([]); const [picked, setPicked] = useState<string[]>([]); const [limit, setLimit] = useState(20); const [busy, setBusy] = useState(false);
  useEffect(() => { (async () => { const m = await api('/me/subjects'); setLimit(m.limit); setPicked(m.subjectIds); setSubjects((await api('/subjects?level=' + m.level)).subjects); })().catch(() => {}); }, []);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length >= limit ? (toast(`The GCE Board allows at most ${limit} subjects at this level`), p) : [...p, id]));
  async function save() { setBusy(true); try { const d = await put('/me/subjects', { subjectIds: picked }); toast(`Saved ${d.saved} subject(s)`); } catch (e: any) { toast(e.message); } finally { setBusy(false); } }
  const ol = u.academic_level === 'OL', al = u.academic_level === 'AL';
  return (<div className="space-y-5"><PageTitle title="My subjects" sub={`Choose the subjects you are offering at ${LEVEL_NAME[u.academic_level] || 'your level'}.`} />
    {(ol || al) && <div className="panel p-5 text-sm space-y-1.5"><p><b>GCE Board rules at a glance</b></p>
      {ol ? <><p className="muted">Ordinary Level: pass grades are A, B and C. You may enter at most 11 subjects, and you need passes in at least 4 to be declared successful. English Language, French and Mathematics are compulsory.</p></>
          : <p className="muted">Advanced Level: pass grades are A to E (F is a fail, and O means an Ordinary Level result). You may enter at most 5 subjects, and you need at least 2 to be declared successful.</p>}
      <p className="muted text-xs">Always confirm current requirements with the Cameroon GCE Board.</p></div>}
    <div className="panel p-6"><div className="flex justify-between items-center mb-4"><h2 className="font-bold">Subjects</h2><span className="chip">{picked.length} / {limit} chosen</span></div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">{subjects.map((s) => { const on = picked.includes(s.id); return (
        <label key={s.id} className={'flex items-center gap-3 rounded-xl border px-4 py-3 cursor-pointer ' + (on ? 'border-accent bg-accent/10' : 'border-line bg-surf2')}><input type="checkbox" checked={on} onChange={() => toggle(s.id)} /><span className="text-sm font-semibold">{s.name}{s.specialty ? ` (${s.specialty})` : ''}</span></label>); })}</div>
      {!subjects.length && <Empty>No subjects are listed for your level yet. An administrator can add them.</Empty>}
      <button className="btn primary mt-5" disabled={busy} onClick={save}>{busy ? 'Saving…' : 'Save my subjects'}</button></div></div>);
}

export function SubjectsAdmin({ toast }: { toast: (m: string) => void }) {
  const [rows, setRows] = useState<any[]>([]); const [f, setF] = useState({ name: '', level: 'OL', specialty: '' });
  const load = () => api('/subjects').then((d) => setRows(d.subjects)).catch(() => {});
  useEffect(() => { load(); }, []);
  async function add(e: React.FormEvent) { e.preventDefault(); try { await post('/admin/subjects', { name: f.name, level: f.level, specialty: f.specialty || undefined }); toast('Subject added'); setF({ ...f, name: '', specialty: '' }); load(); } catch (x: any) { toast(x.message); } }
  return (<div className="space-y-5"><PageTitle title="Subjects" sub="The GCE and TVEE catalogue students choose from. Check it against the current GCE Board syllabus." />
    <form onSubmit={add} className="panel p-6 grid sm:grid-cols-4 gap-3 items-end">
      <label className="text-sm font-semibold sm:col-span-2">Subject name<input required minLength={2} className="field" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
      <label className="text-sm font-semibold">Level<select className="field" value={f.level} onChange={(e) => setF({ ...f, level: e.target.value })}>{LEVELS.map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select></label>
      <label className="text-sm font-semibold">Specialty (TVEE)<input className="field" value={f.specialty} onChange={(e) => setF({ ...f, specialty: e.target.value })} /></label>
      <button className="btn primary sm:col-span-4">Add subject</button></form>
    {LEVELS.map(([k, n]) => { const list = rows.filter((s) => s.level === k); return (<div key={k} className="panel p-5"><h2 className="font-bold">{n} <span className="muted text-sm font-medium">({list.length})</span></h2>
      <div className="flex flex-wrap gap-2 mt-3">{list.map((s) => <span key={s.id} className="chip">{s.name}{s.specialty ? ` · ${s.specialty}` : ''}</span>)}{!list.length && <span className="muted text-sm">None yet.</span>}</div></div>); })}</div>);
}
