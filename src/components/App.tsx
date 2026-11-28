import { useEffect, useRef, useState } from 'preact/hooks';
import { siteConfig as CFG } from '../config/siteConfig.ts';
import type { Lang } from '../config/types.ts';
import { buildIcs, bookingRef, find, isOpen, rollingDays, slotsFor, toIso, type Taken } from '../lib/clinic.ts';
import { emptyDrawer, makeUI, type BookingPre, type Consent, type Drawer, type LegalDoc } from './ui.ts';
import Header from './sections/Header.tsx';
import Hero from './sections/Hero.tsx';
import BodyMap from './sections/BodyMap.tsx';
import Schedule from './sections/Schedule.tsx';
import Comparer from './sections/Comparer.tsx';
import Estimator from './sections/Estimator.tsx';
import Method from './sections/Method.tsx';
import Team from './sections/Team.tsx';
import Stories from './sections/Stories.tsx';
import Footer from './sections/Footer.tsx';
import BookingDrawer from './overlays/BookingDrawer.tsx';
import LegalModal from './overlays/LegalModal.tsx';
import CookieBanner from './overlays/CookieBanner.tsx';
import QuickBar from './overlays/QuickBar.tsx';

const TITLES: Record<Lang, string> = {
  en: 'KINETIK MED — Sports Physiotherapy & Rehab Clinic Munich',
  de: 'KINETIK MED — Sportphysiotherapie & Reha in München',
};
const readJson = <V,>(key: string): V | null => { try { return JSON.parse(localStorage.getItem(key) ?? 'null') as V | null; } catch { return null; } };
const writeJson = (key: string, v: unknown) => { try { localStorage.setItem(key, JSON.stringify(v)); } catch { /* storage blocked: ignore */ } };

export default function App({ lang: initialLang }: { lang: Lang }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  const [now, setNow] = useState<Date | null>(null);
  const [taken, setTaken] = useState<Taken>({});
  const [drw, setDrw] = useState<Drawer>(emptyDrawer);
  const [legal, setLegal] = useState<{ open: boolean; doc: LegalDoc }>({ open: false, doc: 'impressum' });
  const [ck, setCk] = useState<Consent>({ show: false, set: false, a: false, p: false });
  const [navOpen, setNavOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const firstLang = useRef(true);

  // After hydration: start the live clock, arm scroll reveals, restore cookie consent.
  useEffect(() => {
    setNow(new Date());
    const clock = setInterval(() => setNow(new Date()), 60_000);
    const root = rootRef.current;
    let io: IntersectionObserver | undefined;
    if (root) {
      root.classList.add('ready');
      if ('IntersectionObserver' in window) {
        const els = Array.from(root.querySelectorAll<HTMLElement>('.rv'));
        // Content already on screen stays visible (no flash); only below-the-fold blocks animate in.
        // Read every position first, then write — interleaving would force one full-page reflow per element.
        const vh = window.innerHeight;
        const tops = els.map((el) => el.getBoundingClientRect().top);
        els.forEach((el, i) => { if (tops[i] < vh) el.classList.add('in'); });
        const obs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } }),
          { rootMargin: '0px 0px -6% 0px', threshold: 0.01 });
        els.forEach((el) => { if (!el.classList.contains('in')) obs.observe(el); });
        root.classList.add('io');
        io = obs;
      }
    }
    const saved = readJson<{ a?: boolean; p?: boolean }>('km-consent');
    let timer: number | undefined;
    if (saved && typeof saved === 'object') setCk({ show: false, set: false, a: !!saved.a, p: !!saved.p });
    else timer = window.setTimeout(() => setCk((c) => ({ ...c, show: true })), 900);
    return () => { clearInterval(clock); io?.disconnect(); clearTimeout(timer); };
  }, []);

  // Language switch: no reload — swap copy, keep URL (/ or /de/) and <html lang> in sync.
  useEffect(() => {
    if (firstLang.current) { firstLang.current = false; return; }
    document.documentElement.lang = lang;
    document.title = TITLES[lang];
    try { localStorage.setItem('km-lang', lang); } catch { /* ignore */ }
    const path = lang === 'de' ? '/de/' : '/';
    if (location.pathname !== path) history.replaceState(null, '', path + location.hash);
    const r = rootRef.current;
    if (!r) return;
    r.classList.remove('lswap'); void r.offsetWidth; r.classList.add('lswap');
    const id = setTimeout(() => r.classList.remove('lswap'), 600);
    return () => clearTimeout(id);
  }, [lang]);

  useEffect(() => { document.documentElement.style.overflow = drw.open || legal.open ? 'hidden' : ''; }, [drw.open, legal.open]);

  const openBooking = (pre: BookingPre) => {
    if (!now) return;
    const prefs = ck.p ? readJson<{ th?: string; ins?: string }>('km-prefs') : null;
    let mod = pre.mod ?? 'physio';
    const fallbackTh = CFG.therapists.find((x) => x.mods.includes(mod))?.id ?? CFG.therapists[0].id;
    const th = find(CFG.therapists, pre.th ?? prefs?.th ?? fallbackTh) ?? CFG.therapists[0];
    if (!th.mods.includes(mod)) mod = th.mods[0];
    let date = pre.date;
    if (!date) {
      const days = rollingDays(now);
      date = toIso(days.find((d) => slotsFor(d, th.id, taken, now).some(isOpen)) ?? days[0]);
    }
    if (drw.icsUrl) URL.revokeObjectURL(drw.icsUrl);
    setNavOpen(false);
    setDrw((d) => ({ ...emptyDrawer, open: true, zone: pre.zone ?? '', mod, th: th.id, date: date as string, time: pre.time ?? '', pkg: pre.pkg ?? null,
      name: d.name, email: d.email, phone: d.phone, note: d.note, ins: pre.ins ?? prefs?.ins ?? d.ins }));
  };

  const confirmBooking = () => {
    const d = drw, at = new Date(), ref = bookingRef(at), c = CFG.clinic;
    const mod = find(CFG.modalities, d.mod), th = find(CFG.therapists, d.th);
    const ics = buildIcs({ ref, date: d.date, time: d.time, title: `${c.name} — ${mod ? mod.name[lang] : ''}`,
      desc: `${ref} · ${th ? th.name : ''} · ${c.phoneDisp}`, location: `${c.street}, ${c.zip} ${c.city}` }, at);
    let url = '';
    try { url = URL.createObjectURL(new Blob([ics], { type: 'text/calendar;charset=utf-8' })); } catch { /* no Blob URLs: link hidden */ }
    if (ck.p) writeJson('km-prefs', { th: d.th, ins: d.ins });
    setTaken((tk) => ({ ...tk, [`${d.date}|${d.th}|${parseInt(d.time, 10)}`]: true }));
    setDrw((x) => ({ ...x, step: 3, tried2: false, ref, icsUrl: url }));
  };

  const saveConsent = (a: boolean, p: boolean) => {
    writeJson('km-consent', { a, p, v: 1, at: new Date().toISOString() });
    if (!p) { try { localStorage.removeItem('km-prefs'); } catch { /* ignore */ } }
    setCk({ show: false, set: false, a, p });
  };

  const ui = makeUI(lang, now, taken, openBooking);

  return (
    <div class="km" id="top" ref={rootRef}>
      <Header ui={ui} navOpen={navOpen} setNavOpen={setNavOpen} setLang={setLang} />
      <main>
        <Hero ui={ui} />
        <BodyMap ui={ui} />
        <Schedule ui={ui} />
        <Comparer ui={ui} />
        <Estimator ui={ui} />
        <Method ui={ui} />
        <Team ui={ui} />
        <Stories ui={ui} />
      </main>
      <Footer ui={ui} openLegal={(doc) => setLegal({ open: true, doc })} openCookies={() => setCk((c) => ({ ...c, show: true, set: true }))} />
      <BookingDrawer ui={ui} drw={drw} setDrw={setDrw} onConfirm={confirmBooking} />
      <LegalModal ui={ui} open={legal.open} doc={legal.doc} onClose={() => setLegal((l) => ({ ...l, open: false }))} />
      <CookieBanner ui={ui} ck={ck} setCk={setCk} save={saveConsent} />
      <QuickBar ui={ui} />
    </div>
  );
}
