/** Long-form editorial content: protocols, bios, lab, stories, FAQ and legal texts (EN / DE). */
export const CONTENT = {
  protos: [
    { n: '01', title: { en: 'Assess & diagnose', de: 'Befund & Diagnostik' }, week: { en: 'Day 1', de: 'Tag 1' },
      body: { en: 'A 60-minute physician-led assessment: orthopaedic tests, an isokinetic baseline, a 3D movement screen and — if needed — a same-week MRI referral through our partner radiology.', de: 'Ein 60-minütiger ärztlich geleiteter Befund: orthopädische Tests, isokinetische Ausgangsmessung, 3D-Bewegungsscreening und – falls nötig – MRT-Überweisung in derselben Woche über unsere Partnerradiologie.' },
      tags: { en: ['Isokinetics', '3D screen', 'MRI referral'], de: ['Isokinetik', '3D-Screening', 'MRT-Überweisung'] } },
    { n: '02', title: { en: 'Unload & calm', de: 'Entlasten & beruhigen' }, week: { en: 'Weeks 1–2', de: 'Wochen 1–2' },
      body: { en: 'Pain and swelling control with manual therapy, shockwave where indicated and a load plan you can follow at home and in the gym.', de: 'Schmerz- und Schwellungskontrolle mit manueller Therapie, Stoßwelle bei Indikation und einem Belastungsplan für zu Hause und das Studio.' },
      tags: { en: ['Manual therapy', 'Shockwave', 'Home plan'], de: ['Manuelle Therapie', 'Stoßwelle', 'Heimprogramm'] } },
    { n: '03', title: { en: 'Rebuild capacity', de: 'Belastbarkeit aufbauen' }, week: { en: 'Weeks 3–8', de: 'Wochen 3–8' },
      body: { en: 'Progressive strength and tendon loading, re-measured every two weeks on the dynamometer and force plates until limb symmetry passes 90 %.', de: 'Progressives Kraft- und Sehnentraining, alle zwei Wochen auf Dynamometer und Kraftmessplatten nachgemessen, bis die Seitensymmetrie 90 % übersteigt.' },
      tags: { en: ['Strength', 'Force plates', 'LSI > 90 %'], de: ['Kraft', 'Kraftmessplatten', 'LSI > 90 %'] } },
    { n: '04', title: { en: 'Return to sport', de: 'Zurück in den Sport' }, week: { en: 'Week 8 +', de: 'Ab Woche 8' },
      body: { en: 'Sport-specific drills, hop and change-of-direction testing and a written clearance report for your coach, club doctor or insurer.', de: 'Sportartspezifische Übungen, Sprung- und Richtungswechseltests sowie ein schriftlicher Freigabebericht für Trainer, Vereinsarzt oder Versicherung.' },
      tags: { en: ['Hop battery', 'COD testing', 'RTS report'], de: ['Sprungtests', 'Richtungswechsel', 'RTS-Bericht'] } }
  ],
  bios: {
    weber: { en: 'Former team physician in German professional ice hockey. Leads diagnostics, shockwave therapy and every return-to-sport clearance.', de: 'Ehemaliger Mannschaftsarzt im deutschen Profi-Eishockey. Verantwortet Diagnostik, Stoßwellentherapie und jede Return-to-Sport-Freigabe.' },
    lindner: { en: 'Runs the gait and force-plate lab. Specialist in running injuries and hip and shoulder rehab for endurance and overhead athletes.', de: 'Leitet das Gang- und Kraftmesslabor. Spezialistin für Laufverletzungen sowie Hüft- und Schulter-Reha bei Ausdauer- und Überkopfsportlern.' },
    rossi: { en: 'Ten years of post-operative rehab alongside Munich orthopaedic surgeons — ACL, meniscus and spine programmes from day one after surgery.', de: 'Zehn Jahre postoperative Reha an der Seite Münchner Orthopäden – Kreuzband-, Meniskus- und Wirbelsäulenprogramme ab dem ersten Tag nach der OP.' }
  },
  lab: [
    { cls: 'lcard tilt dk', tag: { en: 'Isokinetic dynamometry', de: 'Isokinetik' }, title: { en: 'Isokinetic dynamometer', de: 'Isokinetisches Dynamometer' },
      body: { en: 'Quadriceps, hamstring and rotator-cuff torque measured to the newton-metre — the gold standard for ACL clearance.', de: 'Drehmoment von Quadrizeps, Ischiocruralen und Rotatorenmanschette auf den Newtonmeter genau – der Goldstandard für die VKB-Freigabe.' },
      big: { en: '±1', de: '±1' }, unit: { en: 'Nm precision', de: 'Nm Genauigkeit' } },
    { cls: 'lcard tilt pn', tag: { en: 'Force plates', de: 'Kraftmessplatten' }, title: { en: 'Dual force-plate system', de: 'Doppel-Kraftmessplatte' },
      body: { en: 'Jump, landing and hop asymmetries captured at 1,000 Hz to catch compensation before it becomes a re-injury.', de: 'Sprung-, Lande- und Hop-Asymmetrien mit 1.000 Hz erfasst – Kompensation erkennen, bevor sie zur erneuten Verletzung wird.' },
      big: { en: '1,000', de: '1.000' }, unit: { en: 'Hz sampling', de: 'Hz Abtastrate' } },
    { cls: 'lcard tilt', tag: { en: '3D gait analysis', de: '3D-Ganganalyse' }, title: { en: 'Markerless motion capture', de: 'Markerlose Bewegungsanalyse' },
      body: { en: 'Eight-camera running and gait analysis on the treadmill — no suits, no markers, results in your report the same day.', de: 'Lauf- und Ganganalyse mit acht Kameras auf dem Laufband – ohne Anzug, ohne Marker, Ergebnisse noch am selben Tag im Bericht.' },
      big: { en: '8', de: '8' }, unit: { en: 'synchronised cameras', de: 'synchronisierte Kameras' } },
    { cls: 'lcard tilt dk', tag: { en: 'Radial shockwave', de: 'Radiale Stoßwelle' }, title: { en: 'Radial & focused shockwave', de: 'Radiale & fokussierte Stoßwelle' },
      body: { en: 'Evidence-based treatment for chronic tendinopathies such as Achilles, patellar tendon and tennis elbow.', de: 'Evidenzbasierte Behandlung chronischer Tendinopathien wie Achillessehne, Patellasehne und Tennisellenbogen.' },
      big: { en: '3–5', de: '3–5' }, unit: { en: 'sessions typical', de: 'Sitzungen üblich' } }
  ],
  stories: [
    { ini: 'LK', name: 'Lena K.', sport: { en: 'Football, Regionalliga · ACL reconstruction', de: 'Fußball, Regionalliga · Kreuzbandplastik' },
      quote: { en: 'Eight months after my ACL reconstruction I was back in the Regionalliga — with better hop symmetry than before the injury. The testing gave me the confidence to sprint again.', de: 'Acht Monate nach meiner Kreuzband-OP stand ich wieder in der Regionalliga – mit besserer Sprungsymmetrie als vor der Verletzung. Die Tests haben mir das Vertrauen zum Sprinten zurückgegeben.' } },
    { ini: 'TM', name: 'Tobias M.', sport: { en: 'Marathon runner · Achilles tendinopathy', de: 'Marathonläufer · Achillessehne' },
      quote: { en: 'Two years of Achilles pain, gone in nine weeks. A clear plan, measurable progress and no guesswork.', de: 'Zwei Jahre Achillesschmerzen, in neun Wochen weg. Ein klarer Plan, messbarer Fortschritt, kein Rätselraten.' } },
    { ini: 'SR', name: 'Sofia R.', sport: { en: 'Climbing · finger pulley injury', de: 'Klettern · Ringbandverletzung' },
      quote: { en: 'As a climber I needed someone who understands finger pulleys. The team built a loading plan around my training — two months later I sent my project.', de: 'Als Kletterin brauchte ich jemanden, der Ringbänder versteht. Das Team hat einen Belastungsplan um mein Training gebaut – zwei Monate später habe ich mein Projekt geklettert.' } }
  ],
  faqs: [
    { q: { en: 'Do I need a doctor’s referral?', de: 'Brauche ich eine ärztliche Verordnung?' },
      a: { en: 'No — self-pay and privately insured patients can book directly. For statutory (GKV) billing you need a valid prescription (Heilmittelverordnung) from your doctor.', de: 'Nein – Selbstzahler und Privatversicherte können direkt buchen. Für die Abrechnung über die GKV benötigen Sie eine gültige Heilmittelverordnung Ihrer Ärztin oder Ihres Arztes.' } },
    { q: { en: 'How quickly can I be seen after an injury?', de: 'Wie schnell bekomme ich nach einer Verletzung einen Termin?' },
      a: { en: 'Usually the same or the next working day. Same-day slots are released every morning at 07:30 and shown live in the schedule above.', de: 'In der Regel am selben oder nächsten Werktag. Tagesaktuelle Termine werden jeden Morgen um 07:30 Uhr freigegeben und oben live angezeigt.' } },
    { q: { en: 'What should I bring to my first session?', de: 'Was sollte ich zum ersten Termin mitbringen?' },
      a: { en: 'Sports clothing, your running or training shoes, any imaging (MRI / X-ray) and surgical reports, plus your insurance card or prescription.', de: 'Sportkleidung, Ihre Lauf- oder Trainingsschuhe, vorhandene Bildgebung (MRT / Röntgen) und OP-Berichte sowie Ihre Versichertenkarte oder Verordnung.' } },
    { q: { en: 'Will my private insurance (PKV) cover the costs?', de: 'Übernimmt meine private Krankenversicherung (PKV) die Kosten?' },
      a: { en: 'Most PKV tariffs reimburse physiotherapy billed under GebüTh and physician services under GOÄ, typically 70–100 %. You receive itemised invoices for direct submission.', de: 'Die meisten PKV-Tarife erstatten Physiotherapie nach GebüTh und ärztliche Leistungen nach GOÄ, meist zu 70–100 %. Sie erhalten detaillierte Rechnungen zur direkten Einreichung.' } },
    { q: { en: 'Do you treat non-athletes too?', de: 'Behandeln Sie auch Nicht-Sportler?' },
      a: { en: 'Absolutely. Our protocols are built for athletes, but desk workers, parents and weekend hikers benefit from the same measurable approach.', de: 'Selbstverständlich. Unsere Protokolle sind für Athleten entwickelt, doch Büroangestellte, Eltern und Wochenend-Wanderer profitieren vom selben messbaren Ansatz.' } }
  ],
  legal: {
    impressum: {
      en: [
        { h: 'Information pursuant to § 5 DDG', p: 'KINETIK MED GmbH\nZentrum für Sportphysiotherapie & Biomechanik\nLeopoldstraße 42\n80802 München, Germany' },
        { h: 'Represented by', p: 'Managing directors: Dr. med. Lukas Weber, Hannah Lindner, MSc' },
        { h: 'Contact', p: 'Phone: +49 89 1234 5678\nEmail: praxis@kinetik-med.de' },
        { h: 'Register entry', p: 'Commercial register: Amtsgericht München, HRB 271845 (fictional)' },
        { h: 'VAT ID', p: 'VAT identification number pursuant to § 27a UStG: DE318457902 (fictional)\nMedical treatments are VAT-exempt under § 4 No. 14 UStG.' },
        { h: 'Professional titles & chamber', p: 'Physician (Arzt) — licensed in the Federal Republic of Germany. Physiotherapists — state-approved under the MPhG.\nCompetent chamber: Bayerische Landesärztekammer, München.\nProfessional regulations: Berufsordnung für die Ärzte Bayerns, Heilberufe-Kammergesetz (HKaG), Masseur- und Physiotherapeutengesetz (MPhG).\nSupervisory authority: Gesundheitsreferat der Landeshauptstadt München.' },
        { h: 'Professional liability insurance', p: 'Muster Versicherung AG, Musterweg 1, 10115 Berlin (fictional) — territorial scope: European Union.' },
        { h: 'Consumer dispute resolution', p: 'We are neither willing nor obliged to take part in dispute resolution proceedings before a consumer arbitration board (§ 36 VSBG).' },
        { h: 'Demo notice', p: 'KINETIK MED is a fictional clinic created for a web-design portfolio demonstration. All names, numbers and registrations are placeholders.' }
      ],
      de: [
        { h: 'Angaben gemäß § 5 DDG', p: 'KINETIK MED GmbH\nZentrum für Sportphysiotherapie & Biomechanik\nLeopoldstraße 42\n80802 München' },
        { h: 'Vertreten durch', p: 'Geschäftsführung: Dr. med. Lukas Weber, Hannah Lindner, MSc' },
        { h: 'Kontakt', p: 'Telefon: +49 89 1234 5678\nE-Mail: praxis@kinetik-med.de' },
        { h: 'Registereintrag', p: 'Handelsregister: Amtsgericht München, HRB 271845 (fiktiv)' },
        { h: 'Umsatzsteuer-ID', p: 'Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: DE318457902 (fiktiv)\nHeilbehandlungen sind nach § 4 Nr. 14 UStG umsatzsteuerfrei.' },
        { h: 'Berufsbezeichnungen & Kammer', p: 'Arzt – verliehen in der Bundesrepublik Deutschland. Physiotherapeuten – staatlich anerkannt nach dem MPhG.\nZuständige Kammer: Bayerische Landesärztekammer, München.\nBerufsrechtliche Regelungen: Berufsordnung für die Ärzte Bayerns, Heilberufe-Kammergesetz (HKaG), Masseur- und Physiotherapeutengesetz (MPhG).\nAufsichtsbehörde: Gesundheitsreferat der Landeshauptstadt München.' },
        { h: 'Berufshaftpflichtversicherung', p: 'Muster Versicherung AG, Musterweg 1, 10115 Berlin (fiktiv) – Geltungsraum: Europäische Union.' },
        { h: 'Verbraucherstreitbeilegung', p: 'Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen (§ 36 VSBG).' },
        { h: 'Hinweis zur Demo', p: 'KINETIK MED ist eine fiktive Praxis, erstellt als Webdesign-Portfolio-Demo. Alle Namen, Nummern und Registerangaben sind Platzhalter.' }
      ]
    },
    privacy: {
      en: [
        { h: '1. Controller', p: 'KINETIK MED GmbH, Leopoldstraße 42, 80802 München · praxis@kinetik-med.de\nData protection officer: datenschutz@kinetik-med.de' },
        { h: '2. Data we process', p: 'Contact and booking data (name, email, phone, insurance type), health data you voluntarily provide in the injury note, and technical server-log data (IP address, timestamp, browser).' },
        { h: '3. Purposes & legal bases', p: 'Appointment scheduling and treatment (Art. 6(1)(b) GDPR); health data only with your explicit consent or for treatment (Art. 9(2)(a) and (h) GDPR); statutory retention of patient records for 10 years (§ 630f BGB, Art. 6(1)(c) GDPR); site security (Art. 6(1)(f) GDPR).' },
        { h: '4. Cookies & analytics', p: 'Strictly necessary cookies are set under § 25(2) TDDDG. Analytics and preference storage only run after your consent (§ 25(1) TDDDG, Art. 6(1)(a) GDPR). Change your choice anytime via “Cookie Settings”.' },
        { h: '5. Recipients', p: 'Our EU-based hosting provider under a data processing agreement (Art. 28 GDPR); your insurer or doctor only on your instruction. No transfers to third countries.' },
        { h: '6. Your rights', p: 'Access (Art. 15), rectification (Art. 16), erasure (Art. 17), restriction (Art. 18), portability (Art. 20), objection (Art. 21) and withdrawal of consent at any time (Art. 7(3) GDPR). You may lodge a complaint with the Bavarian Data Protection Authority (BayLDA), Ansbach.' },
        { h: '7. Demo notice', p: 'This demo stores only your cookie choice in your browser’s localStorage. Booking data you enter never leaves your device.' }
      ],
      de: [
        { h: '1. Verantwortlicher', p: 'KINETIK MED GmbH, Leopoldstraße 42, 80802 München · praxis@kinetik-med.de\nDatenschutzbeauftragte: datenschutz@kinetik-med.de' },
        { h: '2. Verarbeitete Daten', p: 'Kontakt- und Buchungsdaten (Name, E-Mail, Telefon, Versicherungsart), Gesundheitsdaten, die Sie freiwillig in der Beschreibung angeben, sowie technische Server-Logdaten (IP-Adresse, Zeitpunkt, Browser).' },
        { h: '3. Zwecke & Rechtsgrundlagen', p: 'Terminvergabe und Behandlung (Art. 6 Abs. 1 lit. b DSGVO); Gesundheitsdaten nur mit Ihrer ausdrücklichen Einwilligung bzw. zur Behandlung (Art. 9 Abs. 2 lit. a und h DSGVO); gesetzliche Aufbewahrung der Patientenakte für 10 Jahre (§ 630f BGB, Art. 6 Abs. 1 lit. c DSGVO); Sicherheit der Website (Art. 6 Abs. 1 lit. f DSGVO).' },
        { h: '4. Cookies & Analyse', p: 'Technisch notwendige Cookies setzen wir nach § 25 Abs. 2 TDDDG. Analyse und Präferenzspeicherung erfolgen nur nach Ihrer Einwilligung (§ 25 Abs. 1 TDDDG, Art. 6 Abs. 1 lit. a DSGVO). Ihre Auswahl können Sie jederzeit unter „Cookie-Einstellungen“ ändern.' },
        { h: '5. Empfänger', p: 'Unser Hosting-Dienstleister mit Sitz in der EU auf Grundlage eines Auftragsverarbeitungsvertrags (Art. 28 DSGVO); Ihre Versicherung oder Ärztin bzw. Ihr Arzt nur auf Ihre Weisung. Keine Übermittlung in Drittländer.' },
        { h: '6. Ihre Rechte', p: 'Auskunft (Art. 15), Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung (Art. 18), Datenübertragbarkeit (Art. 20), Widerspruch (Art. 21) und jederzeitiger Widerruf Ihrer Einwilligung (Art. 7 Abs. 3 DSGVO). Beschwerden richten Sie an das Bayerische Landesamt für Datenschutzaufsicht (BayLDA), Ansbach.' },
        { h: '7. Hinweis zur Demo', p: 'Diese Demo speichert nur Ihre Cookie-Auswahl im localStorage Ihres Browsers. Eingegebene Buchungsdaten verlassen Ihr Gerät nicht.' }
      ]
    },
    terms: {
      en: [
        { h: '§ 1 Scope', p: 'These terms apply to all treatment contracts between KINETIK MED GmbH and its patients. Treatment contracts are governed by §§ 630a et seq. BGB.' },
        { h: '§ 2 Appointments & cancellation', p: 'Appointments are reserved exclusively for you. Please cancel at least 24 hours in advance. Appointments cancelled later or missed may be charged at the agreed fee (§ 615 BGB) unless you are not responsible for the absence.' },
        { h: '§ 3 Fees & payment', p: 'Self-pay and privately insured patients are invoiced according to the current price list (based on GebüTh / GOÄ). Invoices are due within 14 days. Statutory patients pay the legal co-payment (§ 32 SGB V).' },
        { h: '§ 4 Session packages', p: 'Packages are valid for 6 months from the first appointment and are non-transferable. Unused sessions are refunded pro rata if treatment must stop for medical reasons.' },
        { h: '§ 5 Liability', p: 'We are liable without limitation for intent, gross negligence and injury to life, body or health. Otherwise liability is limited to foreseeable damage typical for the contract.' },
        { h: '§ 6 Final provisions', p: 'German law applies. If any provision is invalid, the remaining provisions remain unaffected.' }
      ],
      de: [
        { h: '§ 1 Geltungsbereich', p: 'Diese Bedingungen gelten für alle Behandlungsverträge zwischen der KINETIK MED GmbH und ihren Patientinnen und Patienten. Es gelten die §§ 630a ff. BGB.' },
        { h: '§ 2 Termine & Absagen', p: 'Termine werden exklusiv für Sie reserviert. Bitte sagen Sie mindestens 24 Stunden vorher ab. Später abgesagte oder versäumte Termine können in Höhe des vereinbarten Honorars berechnet werden (§ 615 BGB), sofern Sie das Fernbleiben zu vertreten haben.' },
        { h: '§ 3 Honorar & Zahlung', p: 'Selbstzahler und Privatversicherte erhalten eine Rechnung nach aktueller Preisliste (in Anlehnung an GebüTh / GOÄ), zahlbar innerhalb von 14 Tagen. Gesetzlich Versicherte leisten die gesetzliche Zuzahlung (§ 32 SGB V).' },
        { h: '§ 4 Sitzungspakete', p: 'Pakete gelten 6 Monate ab dem ersten Termin und sind nicht übertragbar. Nicht genutzte Sitzungen werden bei medizinisch bedingtem Abbruch anteilig erstattet.' },
        { h: '§ 5 Haftung', p: 'Wir haften unbeschränkt bei Vorsatz, grober Fahrlässigkeit sowie bei Verletzung von Leben, Körper oder Gesundheit. Im Übrigen ist die Haftung auf den vertragstypisch vorhersehbaren Schaden begrenzt.' },
        { h: '§ 6 Schlussbestimmungen', p: 'Es gilt deutsches Recht. Sollte eine Bestimmung unwirksam sein, bleibt die Wirksamkeit der übrigen Bestimmungen unberührt.' }
      ]
    }
  }
};
