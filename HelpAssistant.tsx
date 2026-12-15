import { useEffect, useState } from 'react';
import { MessageCircle, X, Mail, ChevronLeft, ChevronRight, LifeBuoy } from 'lucide-react';
import { getLang } from './i18n';

const WHATSAPP = '237682613312'; // Cameroon +237, number 682 613 312
const WHATSAPP_SHOWN = '+237 682 613 312';
const EMAIL = 'bixtech3@gmail.com';

type Topic = { id: string; q: [string, string]; a: [string, string]; w: [string, string] };
const TOPICS: Topic[] = [
  { id: 'signin', q: ["I can't sign in", 'Je ne peux pas me connecter'], w: ['I cannot sign in to my account.', 'Je ne peux pas me connecter à mon compte.'],
    a: ['Check that your email and password are correct (the password is case-sensitive). New students must be approved by an administrator before they can sign in. If you registered with Google, use Continue with Google.', "Vérifiez votre email et votre mot de passe (le mot de passe respecte les majuscules). Les nouveaux élèves doivent être approuvés par un administrateur. Si vous vous êtes inscrit avec Google, utilisez Continuer avec Google."] },
  { id: 'pending', q: ['My account is still pending', 'Mon compte est encore en attente'], w: ['My account is still waiting for approval.', "Mon compte est toujours en attente d'approbation."],
    a: ['An administrator approves new accounts, which can take a little time. When you are approved you will be able to sign in and a tutor is assigned to you.', "Un administrateur approuve les nouveaux comptes, cela peut prendre un peu de temps. Une fois approuvé, vous pourrez vous connecter et un tuteur vous sera attribué."] },
  { id: 'exam', q: ['A problem with an exam or tournament', 'Un problème avec un examen ou un tournoi'], w: ['I had a problem during an exam or tournament.', "J'ai eu un problème pendant un examen ou un tournoi."],
    a: ['Exams save your answers as you go, so if your connection drops, open the exam again and continue. A tournament can be played once and the server checks the timer, so submit before the time is over.', "Les examens enregistrent vos réponses au fur et à mesure : si la connexion coupe, rouvrez l'examen et continuez. Un tournoi se joue une seule fois et le serveur vérifie le temps : envoyez avant la fin."] },
  { id: 'hidden', q: ['The questions are hidden or blurred', 'Les questions sont cachées ou floues'], w: ['My questions are hidden or blurred.', 'Mes questions sont cachées ou floues.'],
    a: ['Questions are hidden when the window loses focus or a screenshot shortcut is used. Stay on the page and tap the screen to bring them back.', "Les questions se cachent quand la fenêtre perd le focus ou qu'un raccourci de capture d'écran est utilisé. Restez sur la page et touchez l'écran pour les revoir."] },
  { id: 'xp', q: ['How do XP and levels work?', 'Comment marchent les XP et les niveaux ?'], w: ['I have a question about XP and levels.', "J'ai une question sur les XP et les niveaux."],
    a: ['You earn XP from the daily check-in, practice, lessons, exams and tournaments. Levels go from 1 to 25 and your badge changes colour as you climb. Open Levels in the menu to see them all.', "Vous gagnez des XP avec le pointage quotidien, l'entraînement, les leçons, les examens et les tournois. Les niveaux vont de 1 à 25 et votre badge change de couleur. Ouvrez Niveaux dans le menu."] },
  { id: 'tutor', q: ['My tutor or my subjects', 'Mon tuteur ou mes matières'], w: ['I need help with my tutor or my subjects.', "J'ai besoin d'aide pour mon tuteur ou mes matières."],
    a: ['A tutor is assigned when your account is approved. Choose the subjects you offer on the My subjects page. If you still have no tutor, contact us.', "Un tuteur est attribué à l'approbation de votre compte. Choisissez vos matières dans Mes matières. Si vous n'avez toujours pas de tuteur, contactez-nous."] },
  { id: 'other', q: ['Something else', 'Autre chose'], w: ['', ''], a: ['Tell us what is wrong and we will help you.', 'Dites-nous ce qui ne va pas et nous vous aiderons.'] },
];
const TXT = {
  help: ['Help', 'Aide'], title: ['Help assistant', "Assistant d'aide"], hi: ['Hi', 'Bonjour'], how: ['How can I help you today?', "Comment puis-je vous aider aujourd'hui ?"],
  contact: ['Contact us', 'Nous contacter'], still: ['Still need help? Contact us', "Besoin d'aide ? Contactez-nous"], back: ['Back', 'Retour'], name: ['Your name', 'Votre nom'], worry: ['Your worry', 'Votre souci'],
  worryPh: ['Write what is wrong…', "Écrivez ce qui ne va pas…"], preview: ['Message that will be sent', 'Message qui sera envoyé'], wa: ['Chat on WhatsApp', 'Écrire sur WhatsApp'], mail: ['Send an email', 'Envoyer un email'], needName: ['Please type your name first.', "Veuillez d'abord écrire votre nom."],
  reach: ['You can also reach us at', 'Vous pouvez aussi nous joindre au'],
};

export function buildMessage(name: string, worry: string, studentId: string | undefined, fr: boolean) {
  const w = worry.trim() || '......';
  const base = fr ? `Bonjour Monsieur, je m'appelle ${name}, élève de Future Focus Academy. Mon souci est : ${w}` : `Greetings sir, my name is ${name}, student of Future Focus Academy. My worry is: ${w}`;
  return base + (studentId ? (fr ? `\n(ID élève : ${studentId})` : `\n(Student ID: ${studentId})`) : '');
}

/** Floating help button: quick answers, then WhatsApp or email with the message filled in. */
export default function HelpAssistant({ user, tabbar }: { user: any; tabbar: boolean }) {
  const fr = getLang() === 'fr', i = fr ? 1 : 0;
  const [open, setOpen] = useState(false); const [view, setView] = useState<'menu' | 'answer' | 'contact'>('menu'); const [topic, setTopic] = useState<Topic | null>(null);
  const [name, setName] = useState(''); const [worry, setWorry] = useState('');
  useEffect(() => { if (user?.full_name && !name) setName(user.full_name); }, [user]);
  useEffect(() => { if (!open) return; const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k); }, [open]);
  if (user && user.role !== 'STUDENT') return null; // staff use the admin tools; this assistant is for students and visitors

  const msg = buildMessage(name.trim() || '......', worry, user?.public_id, fr);
  const ready = name.trim().length > 1;
  const wa = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
  const mail = `mailto:${EMAIL}?subject=${encodeURIComponent(fr ? 'Besoin d\'aide - Future Focus Academy' : 'Help needed - Future Focus Academy')}&body=${encodeURIComponent(msg)}`;
  const first = (user?.full_name || '').split(' ')[0];
  const pick = (t: Topic) => { setTopic(t); setWorry(t.w[i]); setView(t.id === 'other' ? 'contact' : 'answer'); };
  const close = () => { setOpen(false); setView('menu'); };

  return (<>
    {!open && <button onClick={() => setOpen(true)} aria-label="Open help assistant" aria-expanded={false} className={'no-print fixed right-4 z-40 btn primary !px-4 shadow-xl ' + (tabbar ? 'bottom-[92px] lg:bottom-6' : 'bottom-5')}><LifeBuoy size={18} /> {TXT.help[i]}</button>}
    {open && <div role="dialog" aria-label={TXT.title[i]} className={'no-print fixed z-[45] left-3 right-3 sm:left-auto sm:right-4 sm:w-[390px] panel-hi flex flex-col overflow-hidden ' + (tabbar ? 'bottom-[92px] lg:bottom-6' : 'bottom-4')} style={{ maxHeight: 'min(78vh, 640px)' }}>
      <div className="flex items-center gap-3 p-4 border-b border-line">
        {view !== 'menu' ? <button className="iconbtn !w-9 !h-9" onClick={() => setView(view === 'contact' && topic && topic.id !== 'other' ? 'answer' : 'menu')} aria-label={TXT.back[i]}><ChevronLeft size={18} /></button> : <img src="/logo.png" alt="" width={36} height={36} className="w-9 h-9 object-contain" />}
        <div className="flex-1 min-w-0"><b className="display block leading-tight">{TXT.title[i]}</b><span className="muted text-xs">Future Focus Academy</span></div>
        <button className="iconbtn !w-9 !h-9" onClick={close} aria-label="Close"><X size={18} /></button></div>
      <div className="p-4 overflow-y-auto">
        {view === 'menu' && <><div className="bg-surf2 rounded-2xl rounded-tl-md p-3.5 text-sm"><b>{TXT.hi[i]}{first ? ' ' + first : ''}!</b> {TXT.how[i]}</div>
          <div className="mt-3 space-y-2">{TOPICS.map((t) => <button key={t.id} onClick={() => pick(t)} className="w-full flex items-center justify-between gap-2 text-left rounded-2xl border border-line bg-surf/80 px-4 py-3 text-sm font-semibold hover:border-accent">{t.q[i]}<ChevronRight size={16} className="muted shrink-0" /></button>)}</div>
          <button className="btn dark w-full mt-3" onClick={() => { setTopic(null); setWorry(''); setView('contact'); }}><MessageCircle size={16} /> {TXT.contact[i]}</button></>}
        {view === 'answer' && topic && <><div className="rounded-2xl bg-accent/10 border border-accent/30 p-3.5 text-sm font-semibold">{topic.q[i]}</div>
          <div className="bg-surf2 rounded-2xl rounded-tl-md p-3.5 text-sm mt-3 leading-relaxed">{topic.a[i]}</div>
          <button className="btn primary w-full mt-4" onClick={() => setView('contact')}>{TXT.still[i]}</button></>}
        {view === 'contact' && <div className="space-y-3">
          <label className="block text-sm font-semibold">{TXT.name[i]}<input className="field" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" /></label>
          <label className="block text-sm font-semibold">{TXT.worry[i]}<textarea className="field" rows={3} value={worry} onChange={(e) => setWorry(e.target.value)} placeholder={TXT.worryPh[i]} /></label>
          <div><p className="muted text-xs font-bold mb-1">{TXT.preview[i]}</p><p className="text-sm bg-surf2 rounded-2xl p-3 whitespace-pre-wrap break-words">{msg}</p></div>
          {!ready && <p className="text-xs text-bad">{TXT.needName[i]}</p>}
          <a href={ready ? wa : undefined} target="_blank" rel="noopener noreferrer" aria-disabled={!ready} onClick={(e) => !ready && e.preventDefault()} className={'btn w-full text-white ' + (ready ? '' : 'opacity-50 pointer-events-none')} style={{ background: '#128C7E' }}><MessageCircle size={17} /> {TXT.wa[i]}</a>
          <a href={ready ? mail : undefined} aria-disabled={!ready} onClick={(e) => !ready && e.preventDefault()} className={'btn ghost w-full ' + (ready ? '' : 'opacity-50 pointer-events-none')}><Mail size={17} /> {TXT.mail[i]}</a>
          <p className="muted text-xs text-center">{TXT.reach[i]} WhatsApp {WHATSAPP_SHOWN} &middot; {EMAIL}</p></div>}
      </div></div>}
  </>);
}
