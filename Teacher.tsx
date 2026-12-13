import { useEffect, useState } from 'react';
import { Video, ExternalLink } from 'lucide-react';
import { api, post, fmt, LEVELS } from './api';
import { PageTitle, Empty } from './Widgets';

export function LiveClassManager({ toast }: { toast: (m: string) => void }) {
  const [lv, setLv] = useState('OL'); const [subjects, setSubjects] = useState<any[]>([]); const [rows, setRows] = useState<any[]>([]);
  const [f, setF] = useState({ title: '', subjectId: '', provider: 'ZOOM', meetingUrl: '', startsAt: '', endsAt: '' });
  const load = () => api('/live-classes').then((d) => setRows(d.classes)).catch(() => {});
  useEffect(() => { load(); }, []);
  useEffect(() => { api('/subjects?level=' + lv).then((d) => setSubjects(d.subjects)).catch(() => {}); }, [lv]);
  async function create(e: React.FormEvent) {
    e.preventDefault();
    try {
      await post('/live-classes', { title: f.title, subjectId: f.subjectId || undefined, provider: f.provider, meetingUrl: f.meetingUrl, startsAt: new Date(f.startsAt).toISOString(), endsAt: new Date(f.endsAt).toISOString() });
      toast('Class scheduled. Students were notified.'); setF({ ...f, title: '', meetingUrl: '' }); load();
    } catch (x: any) { toast(x.message === 'Invalid live class' ? 'Check the title, the link (it must start with https://) and the times' : x.message); }
  }
  const upcoming = rows.filter((c) => new Date(c.ends_at) > new Date()), past = rows.filter((c) => new Date(c.ends_at) <= new Date());
  const Row = ({ c }: any) => (<div className="border-t first:border-0 mt-3 pt-3 first:pt-0 flex flex-wrap justify-between gap-2 items-center"><div><b>{c.title}</b><p className="text-sm muted">{c.subject || 'General'} · {c.teacher} · {fmt(c.starts_at)}</p></div>
    <a className="btn dark" href={c.meeting_url} target="_blank" rel="noopener noreferrer">Open link <ExternalLink size={14} /></a></div>);
  return (<div className="space-y-5"><PageTitle title="Live classes" sub="Paste a Zoom, Google Meet or Teams link. Students are notified and can join from their Live classes page." />
    <form onSubmit={create} className="panel p-6 grid sm:grid-cols-2 gap-3">
      <label className="text-sm font-semibold sm:col-span-2">Class title<input required minLength={3} className="field" placeholder="Physics: Waves, Paper 2 revision" value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></label>
      <label className="text-sm font-semibold">Level<select className="field" value={lv} onChange={(e) => setLv(e.target.value)}>{LEVELS.map(([v, n]) => <option key={v} value={v}>{n}</option>)}</select></label>
      <label className="text-sm font-semibold">Subject<select className="field" value={f.subjectId} onChange={(e) => setF({ ...f, subjectId: e.target.value })}><option value="">All students</option>{subjects.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
      <label className="text-sm font-semibold">Platform<select className="field" value={f.provider} onChange={(e) => setF({ ...f, provider: e.target.value })}><option value="ZOOM">Zoom</option><option value="GOOGLE_MEET">Google Meet</option><option value="TEAMS">Microsoft Teams</option><option value="OTHER">Other</option></select></label>
      <label className="text-sm font-semibold">Meeting link<input required type="url" className="field" placeholder="https://meet.google.com/abc-defg-hij" value={f.meetingUrl} onChange={(e) => setF({ ...f, meetingUrl: e.target.value })} /></label>
      <label className="text-sm font-semibold">Starts<input required type="datetime-local" className="field" value={f.startsAt} onChange={(e) => setF({ ...f, startsAt: e.target.value })} /></label>
      <label className="text-sm font-semibold">Ends<input required type="datetime-local" className="field" value={f.endsAt} onChange={(e) => setF({ ...f, endsAt: e.target.value })} /></label>
      <button className="btn primary sm:col-span-2"><Video size={16} /> Schedule class</button></form>
    <div className="panel p-6"><h2 className="font-bold">Upcoming</h2>{upcoming.map((c) => <Row key={c.id} c={c} />)}{!upcoming.length && <Empty>No upcoming classes.</Empty>}</div>
    {past.length > 0 && <div className="panel p-6"><h2 className="font-bold">Recent</h2>{past.slice(0, 8).map((c) => <Row key={c.id} c={c} />)}</div>}</div>);
}
