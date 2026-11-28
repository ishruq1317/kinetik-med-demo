/**
 * WHITE-LABEL CONFIG — the only file you edit to rebrand this demo for a new clinic.
 * Clinic identity, contact, therapists, schedule, body-map zones, pricing and footer credit.
 */
import type { SiteConfig } from './types.ts';

export const siteConfig: SiteConfig = {
  clinic: { name: 'KINETIK MED', legalName: 'KINETIK MED GmbH', street: 'Leopoldstraße 42', zip: '80802', city: 'München',
    phone: '+498912345678', phoneDisp: '+49 89 1234 5678', wa: '498912345678', email: 'praxis@kinetik-med.de', lat: 48.1589, lng: 11.5853 },
  credit: { show: true, name: 'Hasin Ishruq', url: 'https://portfolio-five-tau-p53ypcknoe.vercel.app/' },
  currency: 'EUR',
  therapists: [
    { id: 'weber', name: 'Dr. Lukas Weber', ini: 'LW', mods: ['physio', 'shock', 'postop'], pcls: 'p-ink', langs: 'DE · EN',
      role: { en: 'Sports Medicine Physician', de: 'Facharzt für Sportmedizin' },
      cred: { en: 'Dr. med. · FIMS Sports Medicine · DOSB team physician', de: 'Dr. med. · FIMS Sportmedizin · DOSB-Verbandsarzt' } },
    { id: 'lindner', name: 'Hannah Lindner, MSc', ini: 'HL', mods: ['physio', 'gait'], pcls: 'p-pine', langs: 'DE · EN · SV',
      role: { en: 'Sports Physiotherapist & Biomechanist', de: 'Sportphysiotherapeutin & Biomechanikerin' },
      cred: { en: 'MSc Sports Physiotherapy (TUM) · OMT manual therapy', de: 'MSc Sportphysiotherapie (TUM) · Manuelle Therapie (OMT)' } },
    { id: 'rossi', name: 'Marco Rossi, PT', ini: 'MR', mods: ['physio', 'postop'], pcls: 'p-terra', langs: 'IT · DE · EN',
      role: { en: 'Post-Op & Manual Therapy Lead', de: 'Leitung Post-OP & Manuelle Therapie' },
      cred: { en: 'B.Sc. Physiotherapy · CSCS strength & conditioning', de: 'B.Sc. Physiotherapie · CSCS Athletiktrainer' } }
  ],
  modalities: [
    { id: 'physio', price: 89, name: { en: 'Sports Physiotherapy', de: 'Sportphysiotherapie' }, short: { en: 'Physio', de: 'Physio' } },
    { id: 'shock', price: 120, name: { en: 'Shockwave Therapy', de: 'Stoßwellentherapie' }, short: { en: 'Shockwave', de: 'Stoßwelle' } },
    { id: 'gait', price: 180, name: { en: 'Biomechanical Gait Lab', de: 'Biomechanisches Ganglabor' }, short: { en: 'Gait Lab', de: 'Ganglabor' } },
    { id: 'postop', price: 95, name: { en: 'Post-Op Rehab', de: 'Post-OP-Reha' }, short: { en: 'Post-Op', de: 'Post-OP' } }
  ],
  hours: [
    { d: { en: 'Mon – Fri', de: 'Mo – Fr' }, h: { en: '08:00 – 20:00', de: '08:00 – 20:00' } },
    { d: { en: 'Saturday', de: 'Samstag' }, h: { en: '09:00 – 14:00', de: '09:00 – 14:00' } },
    { d: { en: 'Sunday', de: 'Sonntag' }, h: { en: 'Closed', de: 'Geschlossen' } }
  ],
  slots: { start: 8, end: 19, satStart: 9, satEnd: 13 },
  zones: [
    { id: 'shoulder', th: 'lindner', mod: 'physio', price: 89, front: { x: 33.3, y: 21.5 }, back: { x: 66.7, y: 21.5 },
      name: { en: 'Shoulder / Rotator Cuff', de: 'Schulter / Rotatorenmanschette' }, short: { en: 'Shoulder', de: 'Schulter' },
      region: { en: 'Upper limb · Glenohumeral', de: 'Obere Extremität · Glenohumeral' },
      sub: { en: 'Overhead and throwing athletes, swimmers, climbers.', de: 'Überkopf- und Wurfsportler, Schwimmer, Kletterer.' },
      conds: { en: ['Subacromial impingement', 'Labral (SLAP) tear rehab', 'Throwing-athlete shoulder'], de: ['Subakromiales Impingement', 'Labrum-(SLAP-)Läsion – Reha', 'Werferschulter'] },
      time: { en: '6–10 weeks', de: '6–10 Wochen' },
      proto: { en: 'Manual therapy + scapular control + isokinetic rotator-cuff testing', de: 'Manuelle Therapie + Skapulakontrolle + isokinetische Rotatorentestung' } },
    { id: 'spine', th: 'rossi', mod: 'physio', price: 89, front: { x: 50, y: 16.9 }, back: { x: 50, y: 42.7 },
      name: { en: 'Cervical & Lumbar Spine', de: 'Hals- & Lendenwirbelsäule' }, short: { en: 'Spine', de: 'Wirbelsäule' },
      region: { en: 'Axial · C-spine & L-spine', de: 'Axial · HWS & LWS' },
      sub: { en: 'Desk-to-sport load, rowers, golfers, lifters.', de: 'Büro-zu-Sport-Belastung, Ruderer, Golfer, Kraftsportler.' },
      conds: { en: ['Disc herniation recovery', 'Core stabilisation', 'Postural load syndrome'], de: ['Rehabilitation nach Bandscheibenvorfall', 'Rumpfstabilisation', 'Haltungsbedingtes Überlastungssyndrom'] },
      time: { en: '4–8 weeks', de: '4–8 Wochen' },
      proto: { en: 'McKenzie assessment + motor-control training + graded loading', de: 'McKenzie-Befund + motorisches Kontrolltraining + dosierte Belastungssteigerung' } },
    { id: 'elbow', th: 'weber', mod: 'shock', price: 120, front: { x: 26.7, y: 38.5 }, back: { x: 73.3, y: 38.5 },
      name: { en: 'Elbow & Wrist', de: 'Ellenbogen & Handgelenk' }, short: { en: 'Elbow', de: 'Ellenbogen' },
      region: { en: 'Upper limb · Epicondyles & wrist', de: 'Obere Extremität · Epikondylen & Handgelenk' },
      sub: { en: 'Racket sports, golf, bouldering and climbing.', de: 'Rückschlagsport, Golf, Bouldern und Klettern.' },
      conds: { en: ['Tennis elbow (lateral epicondylalgia)', 'Golfer’s elbow', 'Climber’s finger & tendon rehab'], de: ['Tennisellenbogen (Epicondylitis lateralis)', 'Golferellenbogen', 'Kletterfinger- & Sehnen-Reha'] },
      time: { en: '6–12 weeks', de: '6–12 Wochen' },
      proto: { en: 'Eccentric tendon loading + radial shockwave + grip-strength profiling', de: 'Exzentrisches Sehnentraining + radiale Stoßwelle + Griffkraft-Profil' } },
    { id: 'hip', th: 'lindner', mod: 'physio', price: 89, front: { x: 41.7, y: 51.9 }, back: { x: 58.3, y: 51.9 },
      name: { en: 'Hip & Pelvis', de: 'Hüfte & Becken' }, short: { en: 'Hip', de: 'Hüfte' },
      region: { en: 'Lower limb · Acetabulofemoral', de: 'Untere Extremität · Hüftgelenk' },
      sub: { en: 'Footballers, ice hockey, runners, dancers.', de: 'Fußballer, Eishockey, Läufer, Tänzer.' },
      conds: { en: ['FAI impingement', 'Adductor strain', 'Mobility optimisation'], de: ['FAI-Impingement', 'Adduktorenzerrung', 'Mobilitätsoptimierung'] },
      time: { en: '5–9 weeks', de: '5–9 Wochen' },
      proto: { en: 'Hip strength testing + Copenhagen adduction progression + mobility', de: 'Hüft-Krafttestung + Copenhagen-Adduktionsprogression + Mobilität' } },
    { id: 'knee', th: 'rossi', mod: 'postop', price: 95, front: { x: 42.9, y: 74 }, back: { x: 57.1, y: 74 },
      name: { en: 'Knee / ACL & Meniscus', de: 'Knie / Kreuzband & Meniskus' }, short: { en: 'Knee', de: 'Knie' },
      region: { en: 'Lower limb · Tibiofemoral & patellofemoral', de: 'Untere Extremität · Tibiofemoral & patellofemoral' },
      sub: { en: 'Pivoting sports, skiing, running and jumping.', de: 'Pivotsportarten, Skifahren, Laufen und Springen.' },
      conds: { en: ['Post-op ACL reconstruction', 'Runner’s knee (PFPS)', 'Patellar tendinopathy'], de: ['Nach Kreuzbandplastik (VKB)', 'Läuferknie (PFPS)', 'Patellaspitzensyndrom'] },
      time: { en: '12–36 weeks', de: '12–36 Wochen' },
      proto: { en: 'Criteria-based ACL protocol + isokinetic quad/hamstring testing + hop battery', de: 'Kriterienbasiertes VKB-Protokoll + isokinetische Quadrizeps-/Ischio-Testung + Sprungtests' } },
    { id: 'ankle', th: 'weber', mod: 'shock', price: 120, front: { x: 43.75, y: 91.5 }, back: { x: 56.25, y: 89.6 },
      name: { en: 'Ankle & Achilles', de: 'Sprunggelenk & Achillessehne' }, short: { en: 'Ankle', de: 'Sprunggelenk' },
      region: { en: 'Lower limb · Talocrural & Achilles', de: 'Untere Extremität · OSG & Achillessehne' },
      sub: { en: 'Sprinters, basketball, trail and court sports.', de: 'Sprinter, Basketball, Trail- und Hallensport.' },
      conds: { en: ['Lateral ligament sprain', 'Achilles tendinopathy', 'Return-to-sprint conditioning'], de: ['Außenbandverletzung', 'Achillessehnen-Tendinopathie', 'Return-to-Sprint-Aufbau'] },
      time: { en: '4–8 weeks', de: '4–8 Wochen' },
      proto: { en: 'Shockwave + progressive calf loading + force-plate hop symmetry', de: 'Stoßwelle + progressive Wadenbelastung + Sprungsymmetrie auf der Kraftmessplatte' } }
  ],
  programs: [
    { id: 'acute', rate: 89, perWeek: 2, mod: 'physio', name: { en: 'Acute Sports Injury', de: 'Akute Sportverletzung' }, sub: { en: 'Sprains, strains, contusions', de: 'Distorsionen, Zerrungen, Prellungen' } },
    { id: 'chronic', rate: 95, perWeek: 1.5, mod: 'shock', name: { en: 'Chronic Tendon Rehab', de: 'Chronische Sehnen-Reha' }, sub: { en: 'Achilles, patellar, elbow', de: 'Achilles, Patella, Ellenbogen' } },
    { id: 'postop', rate: 105, perWeek: 2, mod: 'postop', name: { en: 'Post-Surgical Reconstruction', de: 'Post-OP-Rekonstruktion' }, sub: { en: 'ACL, meniscus, labrum', de: 'Kreuzband, Meniskus, Labrum' } },
    { id: 'peak', rate: 140, perWeek: 1, mod: 'gait', name: { en: 'Peak Performance Screening', de: 'Peak-Performance-Screening' }, sub: { en: 'Prevention & testing', de: 'Prävention & Testung' } }
  ],
  packages: [{ n: 1, disc: 0 }, { n: 5, disc: 0.05 }, { n: 10, disc: 0.10 }, { n: 15, disc: 0.15 }],
  addons: [
    { id: 'gait', price: 180, name: { en: '3D Gait & Force-Plate Analysis', de: '3D-Gang- & Kraftmessplatten-Analyse' } },
    { id: 'shock', price: 270, name: { en: 'Radial Shockwave Therapy (3×)', de: 'Radiale Stoßwellentherapie (3×)' } },
    { id: 'report', price: 120, name: { en: 'Custom Return-to-Sport Report', de: 'Individuelles Return-to-Sport-Gutachten' } }
  ],
  insurance: [
    { id: 'self', name: { en: 'Self-Pay', de: 'Selbstzahler' }, sub: { en: 'Privat', de: 'Privat' } },
    { id: 'pkv', name: { en: 'Private (PKV)', de: 'Privat (PKV)' }, sub: { en: '~80% reimbursed', de: '~80 % Erstattung' } },
    { id: 'gkv', name: { en: 'Statutory (GKV)', de: 'Gesetzlich (GKV)' }, sub: { en: 'Prescription co-pay', de: 'Rezept-Zuzahlung' } }
  ],
  pkvRate: 0.8,
  gkv: { rate: 32, coPayPct: 0.10, rxFee: 10, perRx: 6 }
};
