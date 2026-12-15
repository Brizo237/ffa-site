import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { ShieldAlert } from 'lucide-react';

/**
 * Deterrents for question screens. A website cannot fully block screenshots, so this:
 * hides the content when the window loses focus or a screenshot shortcut is pressed,
 * blocks copy, right-click, drag and printing, and overlays the student's name and ID
 * so any leaked picture can be traced back.
 */
export default function Protected({ user, children }: { user: { full_name?: string; public_id?: string; email?: string }; children: ReactNode }) {
  const [hidden, setHidden] = useState(false);
  const timer = useRef<any>(null);
  useEffect(() => {
    const hide = (ms = 0) => { setHidden(true); clearTimeout(timer.current); if (ms) timer.current = setTimeout(() => setHidden(false), ms); };
    const show = () => { if (document.visibilityState === 'visible') setHidden(false); };
    const onVis = () => (document.visibilityState === 'hidden' ? hide() : show());
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      const shot = k === 'printscreen' || (e.metaKey && e.shiftKey && ['s', '3', '4', '5'].includes(k)) || (e.ctrlKey && e.shiftKey && k === 's') || (e.metaKey && e.shiftKey) || ((e.ctrlKey || e.metaKey) && ['p', 's'].includes(k));
      if (shot) { hide(4000); try { navigator.clipboard?.writeText(''); } catch { /* ignore */ } if (k !== 's' || e.ctrlKey || e.metaKey) e.preventDefault(); }
    };
    window.addEventListener('blur', () => hide()); window.addEventListener('focus', show); document.addEventListener('visibilitychange', onVis); window.addEventListener('pagehide', () => hide()); window.addEventListener('keydown', onKey); window.addEventListener('keyup', (e) => e.key === 'PrintScreen' && hide(4000));
    return () => { clearTimeout(timer.current); window.removeEventListener('keydown', onKey); document.removeEventListener('visibilitychange', onVis); };
  }, []);
  const mark = useMemo(() => {
    const text = `${user.full_name || ''} · ${user.public_id || user.email || ''}`.replace(/[<>&"]/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="360" height="190"><text x="20" y="110" transform="rotate(-24 180 95)" font-family="Arial,sans-serif" font-size="17" font-weight="700" fill="#6b7da3" fill-opacity=".2">${text}</text></svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
  }, [user.full_name, user.public_id, user.email]);
  const stop = (e: any) => e.preventDefault();
  return (
    <div className="protected relative" onContextMenu={stop} onCopy={stop} onCut={stop} onDragStart={stop} onPointerDown={() => hidden && setHidden(false)}>
      <div style={{ filter: hidden ? 'blur(22px)' : undefined, transition: 'filter .1s' }} aria-hidden={hidden}>{children}</div>
      <div className="cover pointer-events-none" style={{ backgroundImage: mark }} aria-hidden />
      {hidden && <div className="cover grid place-items-center text-center p-6 bg-surf/60 rounded-2xl" role="alert"><div><ShieldAlert className="mx-auto text-accent2" size={34} /><p className="font-bold mt-2">Questions are hidden</p><p className="muted text-sm">Return to this window to continue.</p></div></div>}
    </div>
  );
}
