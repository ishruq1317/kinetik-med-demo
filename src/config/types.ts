export type Lang = 'en' | 'de';
export type I18n<V = string> = Record<Lang, V>;
export interface Point { x: number; y: number }

export interface Therapist { id: string; name: string; ini: string; mods: string[]; pcls: string; langs: string; role: I18n; cred: I18n }
export interface Modality { id: string; price: number; name: I18n; short: I18n }
export interface Zone {
  id: string; th: string; mod: string; price: number; front: Point; back: Point;
  name: I18n; short: I18n; region: I18n; sub: I18n; conds: I18n<string[]>; time: I18n; proto: I18n;
}
export interface Program { id: string; rate: number; perWeek: number; mod: string; name: I18n; sub: I18n }

export interface SiteConfig {
  clinic: { name: string; legalName: string; street: string; zip: string; city: string; phone: string; phoneDisp: string; wa: string; email: string; lat: number; lng: number };
  /** Optional portfolio credit in the footer ("Demo crafted by …"). */
  credit: { show: boolean; name: string; url?: string };
  currency: string;
  therapists: Therapist[];
  modalities: Modality[];
  hours: { d: I18n; h: I18n }[];
  /** Bookable start hours. Saturday uses satStart–satEnd, Sunday is closed. */
  slots: { start: number; end: number; satStart: number; satEnd: number };
  zones: Zone[];
  programs: Program[];
  packages: { n: number; disc: number }[];
  addons: { id: string; price: number; name: I18n }[];
  insurance: { id: string; name: I18n; sub: I18n }[];
  pkvRate: number;
  gkv: { rate: number; coPayPct: number; rxFee: number; perRx: number };
}
