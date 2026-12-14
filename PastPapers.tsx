import { useEffect, useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { api, post, patch, LEVELS } from './api';
import { PageTitle, Empty } from './Widgets';

export default function PastPapers({ u, toast }: { u: any; toast: (m: string) => void }) {
  const staff = u.role !== 'STUDENT';
  const [lv, setLv] = useState(u.role === 'STUDENT' ? u.academic_level : 'OL'); const [sub, setSub] = useState(''); const [year, setYear] = useState('');
  const [subjects, setSubjects] = useState<any[]>([]); const [rows, setRows] = useState<any[]>([]);
  const [f, setF] = useState({ subjectId: '', examYear: new Date().getFullYear() - 1, paper: 'Paper 1', topic: '', questionUrl: '', solutionUrl: '' });
  const load = () => api(`/past-papers?level=${lv}&subjectId=${sub}&year=${year}`).then((d) => setRows(d.papers)).catch(() => {});
  useEffect(() => { api('/subjects?level=' + lv).then((d) => setSubjects(d.subjects)).catch(() => {}); setSub(''); }, [lv]);
  useEffect(() => { load(); }, [lv, sub, year]);
  async function add(e: React.FormEvent) {
    e.preventDefault();
    try { await post('/past-papers', { level: lv, subjectId: f.subjectId || subjects[0]?.id, examYear: +f.examYear, paper: f.paper, topic: f.topic || undefined, questionUrl: f.questionUrl, solutionUrl: f.solutionUrl || undefined }); toast('Past paper added'); setF({ ...f, topic: '', questionUrl: '', solutionUrl: '' }); load(); }
    catch (x: any) { toast(x.message); }
  }
  return (<div className="space-y-5"><PageTitle title="GCE past papers" sub="Practise with real GCE-style papers and check the marking guides." />
    <div className="panel p-5 grid sm:grid-cols-3 gap-3">
      <label className="text-sm font-semibold">Level<select className="field" value={lv} onChange={(e) => setLv(e.target.value)} disabled={!staff}>{LEVELS.map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select></label>
      <label className="text-sm font-semibold">Subject<select className="field" value={sub} onChange={(e) => setSub(e.target.value)}><option value="">All subjects</option>{subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
      <label className="text-sm font-semibold">Year<input className="field" inputMode="numeric" placeholder="All years" value={year} onChange={(e) => setYear(e.target.value.replace(/\D/g, '').slice(0, 4))} /></label></div>
    <div className="panel p-5">{rows.map((p) => (<div key={p.id} className="border-t first:border-0 pt-3 first:pt-0 mt-3 first:mt-0 flex flex-wrap items-center justify-between gap-3">
      <div><b>{p.subject}</b> <span className="chip ml-1">{p.exam_year}</span> {!p.published && <span className="chip end ml-1">Hidden</span>}<p className="muted text-sm">{p.paper}{p.topic ? ' · ' + p.topic : ''}</p></div>
      <div className="flex flex-wrap gap-2"><a className="btn dark" href={p.question_url} target="_blank" rel="noopener noreferrer">Question paper <ExternalLink size={13} /></a>{p.solution_url && <a className="btn ghost" href={p.solution_url} target="_blank" rel="noopener noreferrer">Marking guide</a>}
        {staff && <button className="btn ghost" onClick={async () => { await patch(`/past-papers/${p.id}`, { published: !p.published }); load(); }}>{p.published ? 'Hide' : 'Show'}</button>}</div></div>))}
      {!rows.length && <Empty>No past papers for this choice yet.{staff ? ' Add one below.' : ' Your teachers will add them here.'}</Empty>}</div>
    {staff && <form onSubmit={add} className="panel p-6 grid sm:grid-cols-2 gap-3"><h2 className="font-bold sm:col-span-2">Add a past paper</h2>
      <p className="muted text-xs sm:col-span-2">Upload the PDF to Google Drive (share it as "Anyone with the link can view"), then paste the link here.</p>
      <label className="text-sm font-semibold">Subject<select className="field" value={f.subjectId} onChange={(e) => setF({ ...f, subjectId: e.target.value })}>{subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
      <label className="text-sm font-semibold">Exam year<input required type="number" min={1990} max={2100} className="field" value={f.examYear} onChange={(e) => setF({ ...f, examYear: +e.target.value })} /></label>
      <label className="text-sm font-semibold">Paper<input required className="field" placeholder="Paper 1 (MCQ)" value={f.paper} onChange={(e) => setF({ ...f, paper: e.target.value })} /></label>
      <label className="text-sm font-semibold">Topic (optional)<input className="field" value={f.topic} onChange={(e) => setF({ ...f, topic: e.target.value })} /></label>
      <label className="text-sm font-semibold sm:col-span-2">Question paper link<input required type="url" className="field" placeholder="https://drive.google.com/…" value={f.questionUrl} onChange={(e) => setF({ ...f, questionUrl: e.target.value })} /></label>
      <label className="text-sm font-semibold sm:col-span-2">Marking guide link (optional)<input type="url" className="field" value={f.solutionUrl} onChange={(e) => setF({ ...f, solutionUrl: e.target.value })} /></label>
      <button className="btn primary sm:col-span-2">Add past paper</button></form>}</div>);
}
