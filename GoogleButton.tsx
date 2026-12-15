import { useEffect, useRef, useState } from 'react';
import { api } from './api';

declare global { interface Window { google?: any } }
let loader: Promise<void> | null = null;
function loadGsi() {
  if (!loader) loader = new Promise((res, rej) => {
    if (window.google?.accounts?.id) return res();
    const s = document.createElement('script'); s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.defer = true;
    s.onload = () => res(); s.onerror = () => rej(new Error('Could not load Google')); document.head.appendChild(s);
  });
  return loader;
}

/** "Continue with Google" button. Renders nothing until GOOGLE_CLIENT_ID is set on the server. */
export default function GoogleButton({ onCredential }: { onCredential: (credential: string) => void }) {
  const box = useRef<HTMLDivElement>(null); const [state, setState] = useState<'loading' | 'ready' | 'off'>('loading');
  const cb = useRef(onCredential); cb.current = onCredential;
  useEffect(() => {
    let dead = false;
    (async () => {
      try {
        const { googleClientId } = await api('/config');
        if (!googleClientId) return !dead && setState('off');
        await loadGsi(); if (dead || !box.current) return;
        window.google.accounts.id.initialize({ client_id: googleClientId, callback: (r: any) => r?.credential && cb.current(r.credential), ux_mode: 'popup' });
        window.google.accounts.id.renderButton(box.current, { theme: document.documentElement.dataset.theme === 'dark' ? 'filled_black' : 'outline', size: 'large', text: 'continue_with', shape: 'pill', logo_alignment: 'left', width: Math.min(360, box.current.clientWidth || 320) });
        setState('ready');
      } catch { if (!dead) setState('off'); }
    })();
    return () => { dead = true; };
  }, []);
  if (state === 'off') return null;
  if (/FBAN|FBAV|Instagram|TikTok|musical_ly|Line\/|MicroMessenger|; wv\)/i.test(navigator.userAgent)) return <p className="muted text-xs text-center">Google sign-in does not work inside this app. Tap the menu and choose “Open in browser” (Chrome), or use your email below.</p>;
  return <div className="w-full flex justify-center min-h-[44px]"><div ref={box} className="w-full flex justify-center" /></div>;
}
