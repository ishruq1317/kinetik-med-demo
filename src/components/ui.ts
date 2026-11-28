/** Shared UI context, formatting helpers, micro-interactions and dialog focus management. */
import { useEffect, useRef } from 'preact/hooks';
import { siteConfig as CFG } from '../config/siteConfig.ts';
import type { I18n, Lang } from '../config/types.ts';
import { T } from '../i18n/copy.ts';
import { rollingDays, toIso, fromIso, type Taken } from '../lib/clinic.ts';
import { bus, useNow, useTaken } from './bus.ts';

export type Copy = (typeof T)['en'];
export type LegalDoc = 'impressum' | 'privacy' | 'terms';
export interface Pkg { prog: string; n: number; oop: number }
export interface BookingPre { zone?: string; th?: string; mod?: string; date?: string; time?: string; ins?: string; pkg?: Pkg | null }
export interface Drawer {
  open: boolean; step: 1 | 2 | 3; zone: string; mod: string; th: string; date: string; time: string; pkg: Pkg | null;
  name: string; email: string; phone: string; ins: string; note: string; consent: boolean; tried1: boolean; tried2: boolean; ref: string; icsUrl: string;
}
export const emptyDrawer: Drawer = {
  open: false, step: 1, zone: '', mod: 'physio', th: CFG.therapists[0].id, date: '', time: '', pkg: null,
  name: '', email: '', phone: '', ins: 'self', note: '', consent: false, tried1: false, tried2: false, ref: '', icsUrl: '',
};
export interface Consent { show: boolean; set: boolean; a: boolean; p: boolean }
/** Live data exists only after hydration (null during SSR) so date-dependent UI never mismatches the static HTML. */
export interface Live { now: Date; days: Date[]; todayIso: string }

export interface UI {
  lang: Lang; t: Copy; L: <V>(o: I18n<V>) => V;
  money: (v: number) => string; money2: (v: number) => string; pct: (v: number) => string;
  fd: (d: Date, o: Intl.DateTimeFormatOptions) => string; dow: (d: Date) => string; when: (iso: string, time: string) => string;
  live: Live | null; taken: Taken; openBooking: (pre: BookingPre) => void;
}

export function makeUI(lang: Lang, now: Date | null, taken: Taken, openBooking: (pre: BookingPre) => void): UI {
  const loc = lang === 'de' ? 'de-DE' : 'en-GB';
  const cur = (digits: number) => new Intl.NumberFormat(loc, { style: 'currency', currency: CFG.currency, minimumFractionDigits: digits, maximumFractionDigits: digits });
  const nf0 = cur(0), nf2 = cur(2), pf = new Intl.NumberFormat(loc, { style: 'percent', maximumFractionDigits: 0 });
  const t = T[lang] as Copy;
  const todayIso = now ? toIso(now) : '';
  const fd = (d: Date, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(loc, o).format(d);
  const dow = (d: Date) => (toIso(d) === todayIso ? t.sch.today : fd(d, { weekday: 'short' }));
  return {
    lang, t, L: <V,>(o: I18n<V>) => o[lang],
    money: (v) => nf0.format(v), money2: (v) => nf2.format(v), pct: (v) => pf.format(v),
    fd, dow, when: (iso, time) => `${fd(fromIso(iso), { weekday: 'long', day: 'numeric', month: 'long' })}, ${time}`,
    live: now ? { now, days: rollingDays(now), todayIso } : null, taken, openBooking,
  };
}

/** Per-island UI context: locale helpers + live clock + shared booked slots; booking goes through the bus. */
export function useUI(lang: Lang): UI {
  return makeUI(lang, useNow(), useTaken(), bus.book);
}

/* ---------- micro-interactions: magnetic CTAs + 3D tilt (desktop fine pointers, motion allowed) ---------- */
let fine: boolean | null = null;
const isFine = () => (fine ??= typeof matchMedia === 'function' && matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches);
export const fx = {
  magMove(e: PointerEvent) {
    if (!isFine()) return;
    const el = e.currentTarget as HTMLElement, r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
    el.style.transform = `translate3d(${(x * 0.18).toFixed(1)}px,${(y * 0.3).toFixed(1)}px,0)`;
  },
  magLeave(e: PointerEvent) { (e.currentTarget as HTMLElement).style.transform = ''; },
  tiltMove(e: PointerEvent) {
    if (!isFine()) return;
    const el = e.currentTarget as HTMLElement, r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(1000px) rotateX(${((0.5 - py) * 7).toFixed(2)}deg) rotateY(${((px - 0.5) * 9).toFixed(2)}deg)`;
    el.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
    el.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
  },
  tiltLeave(e: PointerEvent) { (e.currentTarget as HTMLElement).style.transform = ''; },
};
export const mag = { onPointerMove: fx.magMove, onPointerLeave: fx.magLeave };
export const tilt = { onPointerMove: fx.tiltMove, onPointerLeave: fx.tiltLeave };

/* ---------- dialogs: focus in on open, trap Tab, Esc closes, restore focus on close ---------- */
function focusables(el: Element | null): HTMLElement[] {
  if (!el) return [];
  return Array.from(el.querySelectorAll<HTMLElement>('button:not([disabled]), a[href], input:not([disabled]), textarea, [tabindex]'))
    .filter((n) => n.getAttribute('tabindex') !== '-1' && n.getClientRects().length > 0);
}
export function focusFirst(el: Element | null, scopeSel?: string) {
  const scope = scopeSel && el ? el.querySelector(scopeSel) : null;
  const list = focusables(scope ?? el);
  (list[0] ?? focusables(el)[0])?.focus();
}
export function useDialog(open: boolean, ref: { current: HTMLElement | null }, onClose: () => void, scopeSel?: string) {
  const last = useRef<HTMLElement | null>(null);
  useEffect(() => {
    if (open) {
      last.current = document.activeElement as HTMLElement | null;
      const id = setTimeout(() => focusFirst(ref.current, scopeSel), 90);
      return () => clearTimeout(id);
    }
    if (last.current) { last.current.focus(); last.current = null; }
    return undefined;
  }, [open]);
  return (e: KeyboardEvent) => {
    if (e.key === 'Escape') { e.preventDefault(); onClose(); return; }
    if (e.key !== 'Tab') return;
    const f = focusables(ref.current);
    if (!f.length) return;
    const first = f[0], lastEl = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
    else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
  };
}

/* ---------- inline icons (stroke, currentColor) ---------- */
export const ICON = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  check: 'M5 12.5l4.5 4.5L19 7.5',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  close: 'M6 6l12 12M18 6L6 18',
  menu: 'M4 8h16M4 16h16',
  chevrons: 'M9 6l-6 6 6 6M15 6l6 6-6 6',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2',
  chat: 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z',
  pin: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5',
  calendar: 'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 10h18M8 3v4M16 3v4',
  body: 'M12 3a2.2 2.2 0 1 0 0 4.4A2.2 2.2 0 0 0 12 3zM12 8v7M8.5 11h7M10 22l2-7 2 7',
};
