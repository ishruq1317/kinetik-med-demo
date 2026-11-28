/** Pure clinic logic (no DOM): rolling dates, pseudo-live availability, pricing, validation, .ics. Unit-tested in /tests. */
import { siteConfig as CFG } from '../config/siteConfig.ts';

export type SlotState = 'avail' | 'last' | 'booked' | 'closed';
export interface Slot { key: string; h: number; time: string; iso: string; th: string; mod: string; state: SlotState }
export type Taken = Record<string, boolean>;

export const find = <T extends { id: string }>(list: T[], id: string): T | undefined => list.find((x) => x.id === id);
export const fill = (s: string, o: Record<string, string | number>) =>
  s.replace(/\{(\w+)\}/g, (m, k: string) => (o[k] != null ? String(o[k]) : m));
export const pad = (n: number) => (n < 10 ? '0' : '') + n;
export const toIso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const fromIso = (iso: string) => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };

/** FNV-1a — deterministic so the same slot always shows the same state. */
export function hash(s: string): number {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

/** Next `count` open days (Mon–Sat) starting today — keeps the demo feeling live. */
export function rollingDays(from: Date, count = 5): Date[] {
  const out: Date[] = [];
  const d = new Date(from.getFullYear(), from.getMonth(), from.getDate());
  while (out.length < count) { if (d.getDay() !== 0) out.push(new Date(d)); d.setDate(d.getDate() + 1); }
  return out;
}

export function slotsFor(day: Date, thId: string, taken: Taken, now: Date): Slot[] {
  const th = find(CFG.therapists, thId);
  if (!th) return [];
  const iso = toIso(day), sat = day.getDay() === 6, today = toIso(now) === iso;
  const s0 = sat ? CFG.slots.satStart : CFG.slots.start, s1 = sat ? CFG.slots.satEnd : CFG.slots.end;
  const out: Slot[] = [];
  for (let h = CFG.slots.start; h <= CFG.slots.end; h++) {
    const key = `${iso}|${thId}|${h}`, r = hash(key) % 100;
    let state: SlotState = r < 34 ? 'booked' : r < 48 ? 'last' : 'avail';
    if (day.getDay() === 0 || h < s0 || h > s1) state = 'closed';
    else if (today && h <= now.getHours()) state = 'booked';
    if (taken[key]) state = 'booked';
    out.push({ key, h, time: `${pad(h)}:00`, iso, th: thId, mod: th.mods[hash(key + '#m') % th.mods.length], state });
  }
  return out;
}
export const isOpen = (s: Slot) => s.state === 'avail' || s.state === 'last';

export interface Estimate { n: number; gross: number; disc: number; discPct: number; addons: number; total: number; reimb: number; oop: number; per: number; ratio: number; weeks: number }

/** Live rehab cost estimate. PKV ≈ pkvRate of everything; GKV pays its statutory rate minus co-pay (10 % + €10 per prescription). */
export function estimate(progId: string, pkgIdx: number, add: Record<string, boolean>, ins: string): Estimate {
  const prog = find(CFG.programs, progId) ?? CFG.programs[0];
  const pk = CFG.packages[Math.max(0, Math.min(CFG.packages.length - 1, pkgIdx))];
  const n = pk.n, gross = prog.rate * n, disc = Math.round(gross * pk.disc);
  const addons = CFG.addons.reduce((sum, a) => sum + (add[a.id] ? a.price : 0), 0);
  const total = gross - disc + addons;
  let reimb = 0;
  if (ins === 'pkv') reimb = Math.round(total * CFG.pkvRate);
  else if (ins === 'gkv') { const g = CFG.gkv; reimb = Math.max(0, Math.round(n * g.rate * (1 - g.coPayPct) - Math.ceil(n / g.perRx) * g.rxFee)); }
  reimb = Math.min(reimb, total);
  const oop = total - reimb;
  return { n, gross, disc, discPct: Math.round(pk.disc * 100), addons, total, reimb, oop, per: oop / n, ratio: total ? reimb / total : 0, weeks: Math.max(1, Math.ceil(n / prog.perWeek)) };
}

export interface PatientFields { name: string; email: string; phone: string; consent: boolean }
/** true = invalid. */
export function validatePatient(d: PatientFields) {
  const digits = (d.phone.match(/\d/g) ?? []).length;
  return {
    name: d.name.trim().length < 2 || !/[A-Za-zÀ-žß]/.test(d.name),
    email: !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim()),
    phone: digits < 7 || digits > 15 || !/^\+?[\d\s()/-]+$/.test(d.phone.trim()),
    consent: !d.consent,
  };
}

const icsEsc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
export function buildIcs(o: { ref: string; date: string; time: string; title: string; desc: string; location: string }, stamp = new Date()): string {
  const day = o.date.replace(/-/g, ''), h = parseInt(o.time, 10);
  const dt = stamp.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//KINETIK MED//Booking Demo//EN', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH', 'BEGIN:VEVENT',
    `UID:${o.ref}@kinetik-med.de`, `DTSTAMP:${dt}`,
    `DTSTART;TZID=Europe/Berlin:${day}T${pad(h)}0000`, `DTEND;TZID=Europe/Berlin:${day}T${pad(h + 1)}0000`,
    `SUMMARY:${icsEsc(o.title)}`, `DESCRIPTION:${icsEsc(o.desc)}`, `LOCATION:${icsEsc(o.location)}`,
    'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
}

export const bookingRef = (now: Date) => `KM-${now.getFullYear()}-${1000 + Math.floor(Math.random() * 9000)}`;
