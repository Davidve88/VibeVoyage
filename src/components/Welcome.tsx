import { useEffect, useState } from 'preact/hooks';

interface Msg { h: string; b: string }
interface Props extends Msg { city: string; dedications: Record<string, Msg>; sig: string; ok: string; close: string }

export default function Welcome(p: Props) {
  const [msg, setMsg] = useState<Msg | null>(null);
  // Barcelona keeps the original key, so a dismissed card stays dismissed.
  const key = p.city === 'barcelona' ? 'vv-welcome' : `vv-welcome-${p.city}`;
  useEffect(() => {
    const who = new URLSearchParams(location.search).get('for') ?? '';
    let dismissed = false;
    try { dismissed = localStorage.getItem(key) === '1'; } catch {}
    if (!dismissed) setMsg(Object.hasOwn(p.dedications, who) ? p.dedications[who] : { h: p.h, b: p.b });
  }, []);
  if (!msg) return null;
  const close = () => {
    setMsg(null);
    try { localStorage.setItem(key, '1'); } catch {}
  };
  return (
    <section class="wel">
      <button type="button" class="x" aria-label={p.close} onClick={close}>×</button>
      <h2>{msg.h}</h2>
      <p>{msg.b}</p>
      <p class="sig">{p.sig}</p>
      <button type="button" onClick={close}>{p.ok}</button>
    </section>
  );
}
