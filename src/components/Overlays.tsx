import { useEffect, useRef, useState } from 'preact/hooks';
import { siteConfig as CFG } from '../config/siteConfig.ts';
import type { Lang } from '../config/types.ts';
import { buildIcs, bookingRef, find, isOpen, rollingDays, slotsFor, toIso } from '../lib/clinic.ts';
import { bus } from './bus.ts';
import { emptyDrawer, useUI, type BookingPre, type Consent, type Drawer, type LegalDoc } from './ui.ts';
import BookingDrawer from './overlays/BookingDrawer.tsx';
import LegalModal from './overlays/LegalModal.tsx';
import CookieBanner from './overlays/CookieBanner.tsx';
import QuickBar from './overlays/QuickBar.tsx';

const readJson = <V,>(key: string): V | null => { try { return JSON.parse(localStorage.getItem(key) ?? 'null') as V | null; } catch { return null; } };
const writeJson = (key: string, v: unknown) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* storage blocked: ignore */ } };

/** Global overlays island: booking drawer, legal modal, cookie consent, quick actions. Listens to the bus. */
export default function Overlays({ lang }: { lang: Lang }) {
  const ui = useUI(lang);
  const [drw, setDrw] = useState<Drawer>(emptyDrawer);
  const [legal, setLegal] = useState<{ open: boolean; doc: LegalDoc }>({ open: false, doc: 'impressum' });
  const [ck, setCk] = useState<Consent>({ show: false, set: false, a: false, p: false });

  const openBooking = (pre: BookingPre) => {
    const now = ui.live?.now ?? new Date();
    const prefs = ck.p ? readJson<{ th?: string; ins?: string }>('km-prefs') : null;
    let mod = pre.mod ?? 'physio';
    const fallbackTh = CFG.therapists.find((x) => x.mods.includes(mod))?.id ?? CFG.therapists[0].id;
    const th = find(CFG.therapists, pre.th ?? prefs?.th ?? fallbackTh) ?? CFG.therapists[0];
    if (!th.mods.includes(mod)) mod = th.mods[0];
    let date = pre.date;
    if (!date) {
      const days = rollingDays(now);
      date = toIso(days.find((d) => slotsFor(d, th.id, ui.taken, now).some(isOpen)) ?? days[0]);
    }
    if (drw.icsUrl) URL.revokeObjectURL(drw.icsUrl);
    setDrw((d) => ({ ...emptyDrawer, open: true, zone: pre.zone ?? '', mod, th: th.id, date: date as string, time: pre.time ?? '', pkg: pre.pkg ?? null,
      name: d.name, email: d.email, phone: d.phone, note: d.note, ins: pre.ins ?? prefs?.ins ?? d.ins }));
  };
  const openRef = useRef(openBooking);
  openRef.current = openBooking;

  useEffect(() => {
    const onBook = (e: Event) => { bus.takePending(); openRef.current((e as CustomEvent<BookingPre>).detail); };
    const onLegal = (e: Event) => setLegal({ open: true, doc: (e as CustomEvent<LegalDoc>).detail });
    const onCookies = () => setCk((c) => ({ ...c, show: true, set: true }));
    window.addEventListener('km:book', onBook);
    window.addEventListener('km:legal', onLegal);
    window.addEventListener('km:cookies', onCookies);
    const early = bus.takePending();
    if (early) openRef.current(early);
    const saved = readJson<{ a?: boolean; p?: boolean }>('km-consent');
    let timer: number | undefined;
    if (saved && typeof saved === 'object') setCk({ show: false, set: false, a: !!saved.a, p: !!saved.p });
    else timer = window.setTimeout(() => setCk((c) => ({ ...c, show: true })), 900);
    return () => {
      window.removeEventListener('km:book', onBook);
      window.removeEventListener('km:legal', onLegal);
      window.removeEventListener('km:cookies', onCookies);
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => { document.documentElement.style.overflow = drw.open || legal.open ? 'hidden' : ''; }, [drw.open, legal.open]);

  const confirmBooking = () => {
    const d = drw, at = new Date(), ref = bookingRef(at), c = CFG.clinic;
    const mod = find(CFG.modalities, d.mod), th = find(CFG.therapists, d.th);
    const ics = buildIcs({ ref, date: d.date, time: d.time, title: `${c.name} — ${mod ? mod.name[lang] : ''}`,
      desc: `${ref} · ${th ? th.name : ''} · ${c.phoneDisp}`, location: `${c.street}, ${c.zip} ${c.city}` }, at);
    let url = '';
    try { url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' })); } catch { /* no Blob URLs: link hidden */ }
    if (ck.p) writeJson('km-prefs', { th: d.th, ins: d.ins });
    bus.markTaken(`${d.date}|${d.th}|${parseInt(d.time, 10)}`);
    setDrw((x) => ({ ...x, step: 3, tried2: false, ref, icsUrl: url }));
  };

  const saveConsent = (a: boolean, p: boolean) => {
    writeJson('km-consent', { a, p, v: 1, at: new Date().toISOString() });
    if (!p) { try { localStorage.removeItem('km-prefs'); } catch { /* ignore */ } }
    setCk({ show: false, set: false, a, p });
  };

  return (
    <>
      <BookingDrawer ui={ui} drw={drw} setDrw={setDrw} onConfirm={confirmBooking} />
      <LegalModal ui={ui} open={legal.open} doc={legal.doc} onClose={() => setLegal((l) => ({ ...l, open: false }))} />
      <CookieBanner ui={ui} ck={ck} setCk={setCk} save={saveConsent} />
      <QuickBar ui={ui} />
    </>
  );
}
