/** Per-page copy: SEO titles/descriptions, home feature-index tiles and page chrome (EN / DE). */
import type { PageKey } from '../config/routes.ts';
import type { I18n } from '../config/types.ts';

interface PageCopy { title: I18n; desc: I18n; blurb?: I18n; chip?: I18n }

export const PAGE_COPY: Record<PageKey, PageCopy> = {
  home: {
    title: { en: 'KINETIK MED — Sports Physiotherapy & Rehab Clinic Munich', de: 'KINETIK MED — Sportphysiotherapie & Reha in München' },
    desc: { en: 'Same-day sports injury assessment, criteria-based rehab and lab-grade return-to-sport testing in Munich. Book online in 60 seconds.', de: 'Befund bei Sportverletzungen am selben Tag, kriterienbasierte Reha und Return-to-Sport-Testung auf Laborniveau in München. In 60 Sekunden online buchen.' },
  },
  map: {
    title: { en: 'Injury Map — KINETIK MED Munich', de: 'Verletzungskarte — KINETIK MED München' },
    desc: { en: 'Tap a body zone to see the sports injuries we treat, typical recovery times, our protocol and your specialist — then book that assessment.', de: 'Tippen Sie auf eine Körperzone: behandelte Sportverletzungen, typische Heilungsdauer, unser Protokoll und Ihre Fachkraft — und direkt den Befund buchen.' },
    blurb: { en: 'Tap where it hurts. See conditions, recovery timeline, protocol and the specialist who leads it.', de: 'Tippen, wo es schmerzt. Beschwerden, Heilungsdauer, Protokoll und die zuständige Fachkraft auf einen Blick.' },
    chip: { en: '6 body zones · front & back', de: '6 Körperzonen · vorne & hinten' },
  },
  schedule: {
    title: { en: 'Live Schedule — Book a Physio Slot | KINETIK MED', de: 'Live-Termine — Physio-Termin buchen | KINETIK MED' },
    desc: { en: 'Real-time availability across our three lead therapists for the next five days. Pick a slot and it is locked straight into your booking.', de: 'Echtzeit-Verfügbarkeit unserer drei leitenden Therapeuten für die nächsten fünf Tage. Termin wählen — er wird direkt in Ihre Buchung übernommen.' },
    blurb: { en: 'Five rolling days, three therapists, every open slot — one tap to reserve.', de: 'Fünf Tage, drei Therapeuten, jeder freie Termin — ein Tippen zum Reservieren.' },
    chip: { en: 'Live · next 5 days', de: 'Live · nächste 5 Tage' },
  },
  recovery: {
    title: { en: 'Recovery Results — Week 1 vs Week 8 | KINETIK MED', de: 'Genesungsverlauf — Woche 1 vs. Woche 8 | KINETIK MED' },
    desc: { en: 'Drag to compare an anonymised ACL patient at intake and eight weeks later: symmetry, alignment and load measured in our lab.', de: 'Ziehen und vergleichen: eine anonymisierte VKB-Patientin bei Aufnahme und acht Wochen später — Symmetrie, Achse und Belastung im Labor gemessen.' },
    blurb: { en: 'Drag between week 1 and week 8 — real symmetry, alignment and load data.', de: 'Zwischen Woche 1 und Woche 8 ziehen — echte Daten zu Symmetrie, Achse und Belastung.' },
    chip: { en: 'Symmetry 68 % → 97 %', de: 'Symmetrie 68 % → 97 %' },
  },
  costs: {
    title: { en: 'Rehab Cost & Insurance Estimator | KINETIK MED Munich', de: 'Reha-Kostenrechner mit Versicherung | KINETIK MED München' },
    desc: { en: 'Estimate your rehab programme in euros: packages, add-on diagnostics and self-pay, private (PKV) or statutory (GKV) coverage — live.', de: 'Reha-Programm in Euro kalkulieren: Pakete, Zusatzdiagnostik sowie Selbstzahler, PKV oder GKV — live berechnet.' },
    blurb: { en: 'Packages, diagnostics, PKV or GKV — your out-of-pocket cost in euros, live.', de: 'Pakete, Diagnostik, PKV oder GKV — Ihr Eigenanteil in Euro, live.' },
    chip: { en: 'Self-pay · PKV · GKV', de: 'Selbstzahler · PKV · GKV' },
  },
  team: {
    title: { en: 'Specialists & Rehab Lab — KINETIK MED Munich', de: 'Spezialisten & Reha-Labor — KINETIK MED München' },
    desc: { en: 'Meet our sports physician, biomechanist and post-op lead, and the isokinetic, force-plate and motion-capture lab behind every programme.', de: 'Unser Sportmediziner, unsere Biomechanikerin und unser Post-OP-Leiter — und das Isokinetik-, Kraftmess- und Motion-Capture-Labor hinter jedem Programm.' },
    blurb: { en: 'Three lead clinicians and an Olympic-grade lab: dynamometer, force plates, 3D gait.', de: 'Drei leitende Fachkräfte und ein Labor auf Olympia-Niveau: Dynamometer, Kraftmessplatten, 3D-Gang.' },
    chip: { en: '3 specialists · 4 instruments', de: '3 Fachkräfte · 4 Instrumente' },
  },
  stories: {
    title: { en: 'Patient Stories & FAQ — KINETIK MED Munich', de: 'Patientenstimmen & FAQ — KINETIK MED München' },
    desc: { en: 'Verified recovery stories from footballers, runners and climbers, plus answers on referrals, insurance and your first visit.', de: 'Verifizierte Genesungsgeschichten von Fußballern, Läufern und Kletterinnen — plus Antworten zu Verordnung, Versicherung und Erstbesuch.' },
    blurb: { en: 'Verified athletes in their own words — and straight answers before your first visit.', de: 'Verifizierte Athleten in eigenen Worten — und klare Antworten vor dem ersten Besuch.' },
    chip: { en: '4.9 ★ · 5 answers', de: '4,9 ★ · 5 Antworten' },
  },
};

export const CHROME = {
  en: {
    home: 'Home', breadcrumb: 'Breadcrumb', next: 'Next', open: 'Open',
    indexEyebrow: '00 — The clinic, page by page', indexH1: 'Everything you need', indexH2: 'before day one.',
    indexLead: 'Six tools that answer what every injured athlete asks first: what is wrong, who treats it, when can I come, what will it cost — and will it work.',
    startLabel: 'Start with your injury',
  },
  de: {
    home: 'Startseite', breadcrumb: 'Brotkrumen-Navigation', next: 'Weiter', open: 'Öffnen',
    indexEyebrow: '00 — Die Praxis, Seite für Seite', indexH1: 'Alles, was Sie', indexH2: 'vor Tag eins brauchen.',
    indexLead: 'Sechs Werkzeuge für die ersten Fragen jeder verletzten Athletin: Was ist es, wer behandelt es, wann geht es, was kostet es — und wirkt es?',
    startLabel: 'Mit Ihrer Verletzung beginnen',
  },
};
