<p align="center">
  <img src="docs/banner.svg" alt="KINETIK MED — Sports Injury & Rehab Clinic demo" width="100%">
</p>

<h3 align="center">A €15k-agency-grade clinic website, built to win European clients on the first video call.</h3>

<p align="center">
  <a href="https://kinetik-med-demo.vercel.app"><b>🔗 Live demo (EN)</b></a> ·
  <a href="https://kinetik-med-demo.vercel.app/de/"><b>Deutsch</b></a> ·
  <a href="#️-pages"><b>All pages</b></a> ·
  <a href="#-rebrand-for-a-new-clinic-in-2-minutes"><b>Rebrand in 2 minutes</b></a> ·
  <a href="#-deploy"><b>Deploy</b></a>
</p>

<p align="center">
  <img alt="Astro 7" src="https://img.shields.io/badge/Astro-7-181C1B?style=flat-square&logo=astro&logoColor=white">
  <img alt="Preact 11" src="https://img.shields.io/badge/Preact-11-2A524A?style=flat-square&logo=preact&logoColor=white">
  <img alt="TypeScript strict" src="https://img.shields.io/badge/TypeScript-strict-2A524A?style=flat-square&logo=typescript&logoColor=white">
  <img alt="Bilingual" src="https://img.shields.io/badge/i18n-EN%20%7C%20DE-C44528?style=flat-square">
  <img alt="GDPR" src="https://img.shields.io/badge/GDPR%20%2F%20DSGVO-ready-C44528?style=flat-square">
  <img alt="Lighthouse mobile" src="https://img.shields.io/badge/Lighthouse%20mobile-95–100-2A524A?style=flat-square&logo=lighthouse&logoColor=white">
  <img alt="Lighthouse desktop" src="https://img.shields.io/badge/Lighthouse%20desktop-100-2A524A?style=flat-square&logo=lighthouse&logoColor=white">
  <img alt="Tests" src="https://img.shields.io/badge/tests-9%20passing-2A524A?style=flat-square">
</p>

---

**KINETIK MED** is a fictional sports-physiotherapy clinic in Munich — *Zentrum für Sportphysiotherapie & Biomechanik*. It is the first of a series of white-label demos used to show European SME owners (physio, sports-medicine and rehab clinics) what a modern, fast, legally compliant website feels like. Every button works, every number updates live, and the whole brand can be swapped from **one config file**.

It is a real multi-page site: a home page plus one dedicated page per feature, each in English and German (14 pre-rendered pages), with breadcrumbs, a "next page" path through the clinic and localized URLs.

## 🗺️ Pages

| Page | English | Deutsch |
|---|---|---|
| Home — hero, feature index, clinical method | [`/`](https://kinetik-med-demo.vercel.app/) | [`/de/`](https://kinetik-med-demo.vercel.app/de/) |
| Injury Map | [`/injury-map/`](https://kinetik-med-demo.vercel.app/injury-map/) | [`/de/verletzungskarte/`](https://kinetik-med-demo.vercel.app/de/verletzungskarte/) |
| Live Schedule | [`/schedule/`](https://kinetik-med-demo.vercel.app/schedule/) | [`/de/termine/`](https://kinetik-med-demo.vercel.app/de/termine/) |
| Recovery (week 1 vs 8) | [`/recovery/`](https://kinetik-med-demo.vercel.app/recovery/) | [`/de/verlauf/`](https://kinetik-med-demo.vercel.app/de/verlauf/) |
| Costs & insurance | [`/costs/`](https://kinetik-med-demo.vercel.app/costs/) | [`/de/kosten/`](https://kinetik-med-demo.vercel.app/de/kosten/) |
| Specialists & lab | [`/specialists/`](https://kinetik-med-demo.vercel.app/specialists/) | [`/de/spezialisten/`](https://kinetik-med-demo.vercel.app/de/spezialisten/) |
| Stories & FAQ | [`/stories/`](https://kinetik-med-demo.vercel.app/stories/) | [`/de/erfahrungen/`](https://kinetik-med-demo.vercel.app/de/erfahrungen/) |

Booking, cookie settings and the legal pages work from every page. The EN | DE switch always lands on the same page in the other language.

<table>
  <tr>
    <td width="68%"><img src="docs/hero-desktop.jpg" alt="Desktop hero: editorial headline, framed clinical photo, live slots card and Google rating"></td>
    <td width="32%"><img src="docs/hero-mobile-de.jpg" alt="Mobile hero in German with floating quick-contact bar"></td>
  </tr>
  <tr>
    <td align="center"><sub>Desktop · editorial asymmetric hero with live availability</sub></td>
    <td align="center"><sub>Phone · German, safe-area aware quick actions</sub></td>
  </tr>
</table>

## ✨ What's inside

| | Feature | What the prospect sees |
|---|---|---|
| 🦴 | **Interactive body-map injury selector** | Front / back anatomical SVG with 6 sports-injury zones. Each zone shows conditions, recovery timeline, clinical protocol, lead specialist and price — and a *Book assessment for …* button that opens booking pre-filled. |
| 🗓️ | **Real-time live schedule** | Filter by treatment and therapist, 5-day rolling date picker that always starts *today*. Slots are available / last spot / booked; click one and date, time, therapist and treatment are locked into the booking. |
| 🪞 | **Week 1 vs. week 8 recovery comparer** | Drag (mouse or touch) or use the keyboard to compare posture, load symmetry and alignment — without scrolling the page on phones. |
| 💶 | **Live rehab cost & insurance estimator** | Programme type, 1/5/10/15-session packages with tier discounts, add-on diagnostics and Self-pay / PKV (~80 %) / GKV co-pay. Out-of-pocket, per-session rate and duration update instantly in € — and carry into booking. |
| 🧾 | **3-step booking drawer** | Clinical selection → patient details (validated, GDPR consent) → confirmation with reference `KM-2026-####`, **.ics calendar download** and **WhatsApp** hand-off. Bottom sheet on phones, focus-trapped, `Esc` to close. |
| 🇪🇺 | **EU compliance built in** | Functional cookie banner (necessary / analytics / preferences, saved to `localStorage`, re-openable), Impressum (§ 5 DDG), DSGVO privacy policy, AGB — all in EN and DE. |
| 🌍 | **Real bilingual site** | Every page exists twice, pre-rendered, with localized URLs (`/costs/` ↔ `/de/kosten/`) and `hreflang` pairs; the EN \| DE switch lands on the same page in the other language. Euro, date and decimal formatting follow the locale (`€423` / `423 €`). |
| 📞 | **Floating quick actions** | Call, WhatsApp (pre-filled message) and Google Maps — offset above the iPhone home indicator. |

<table>
  <tr>
    <td><img src="docs/body-map.jpg" alt="Body-map injury selector with knee zone selected"></td>
    <td><img src="docs/live-schedule.jpg" alt="Live schedule grid with therapist columns and slot states"></td>
  </tr>
  <tr>
    <td colspan="2"><img src="docs/cost-estimator.jpg" alt="Rehab cost and insurance estimator with live out-of-pocket total"></td>
  </tr>
</table>

## 🎨 Design system — "Clinical-Athletic Editorial"

No purple gradients, no SaaS templates, no 3-icon-box rows. Warm alabaster canvas, alpine graphite, kinetic terracotta for action and eucalyptus pine for recovery, set in **Fraunces** (editorial display) and **Plus Jakarta Sans** (UI), with **JetBrains Mono** tabular numbers so prices and times never jitter.

| Token | Hex | Role |
|---|---|---|
| `--bg-canvas` | `#F6F4EF` | Warm alabaster page canvas |
| `--ink-primary` | `#181C1B` | Alpine graphite — text & dark bands |
| `--accent-kinetic` | `#C44528` | Terracotta — CTAs, active injury pin |
| `--accent-clinical` | `#2A524A` | Eucalyptus pine — availability, trust |
| `--accent-metallic` | `#A6967D` | Brushed titanium — hairlines, numerals |

Surfaces: frosted-glass nav and floating cards (with opaque fallbacks), liquid-fill pill CTAs, and soft neu-depth used **only** on tactile controls (view toggle, schedule tabs, estimator toggles). Motion: scroll reveals, magnetic CTAs, 3D-tilt specialist cards and smooth state transitions — all `cubic-bezier(0.16, 1, 0.3, 1)`, GPU-only properties, and fully disabled under `prefers-reduced-motion`.

## 🧱 Tech stack — and why

| Choice | Reason |
|---|---|
| **Astro 7** (static output) | Every page is pre-rendered HTML → content and hero paint before any JavaScript runs. |
| **Preact 11 islands** | Header, hero and overlays hydrate on load; each section below the fold hydrates only when scrolled near (`client:visible`). A ~4 KB runtime instead of ~45 KB for React; sections talk through a tiny DOM-event bus. |
| **TypeScript strict** | Typed white-label config; `astro check` + `tsc` run on every build. |
| **Hand-written CSS tokens** | Zero framework bloat; the stylesheet is inlined so first paint never waits for CSS. |
| **Self-hosted variable fonts** | No Google Fonts request — faster, and avoids the German GDPR issue with hot-linked Google Fonts. |

## ⚡ Performance — measured on the live site

Lighthouse 13 against `kinetik-med-demo.vercel.app` (mobile = simulated mid-range phone on slow 4G):

| | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|:-:|:-:|:-:|:-:|:-:|:-:|:-:|
| 📱 **Mobile** | **95–100** | **100** | **100** | **100** | 1.1–1.7 s | **0** | 60–210 ms |
| 🖥️ **Desktop** | **100** | **100** | **100** | **100** | 0.7 s | **0** | 0 ms |

| First load | Size (transfer) | Notes |
|---|---|---|
| HTML (CSS inlined) | 30 KB | Fully pre-rendered, zero render-blocking requests |
| JavaScript | 38 KB | Runtime + header, hero and overlay islands; each section adds 1–2 KB when scrolled near |
| Hero image | 74 KB | Unsplash WebP, `srcset` 480/720/960 w, `fetchpriority="high"`, preloaded |
| Fonts | 4 preloaded `woff2` | Self-hosted, `font-display: swap`, metric-matched fallbacks |

**How it got there:** reads and writes to layout are batched, off-screen sections use `content-visibility: auto`, the LCP hero never animates, every above-the-fold font is preloaded so text reflows once, and decorative pulses are finite. **Zero layout shift by design:** every image has `width`/`height` + `aspect-ratio`, and date-dependent content (rolling days, live slots) renders size-matched skeletons until hydration.

## 🗂️ Project structure

```text
src/
├── config/
│   ├── siteConfig.ts     ← THE white-label file: clinic, therapists, zones, prices, hours, credit
│   ├── media.ts          ← hero & lab photos (responsive WebP URLs)
│   ├── routes.ts         ← site map: every page + its EN / DE URL (nav order)
│   └── types.ts          ← typed config schema
├── i18n/
│   ├── copy.ts           ← every UI string, EN + DE
│   ├── content.ts        ← protocols, bios, stories, FAQ, Impressum / Privacy / AGB
│   └── pages.ts          ← per-page SEO titles & descriptions, home feature-index copy
├── lib/clinic.ts         ← pure logic: rolling days, slots, pricing, validation, .ics
├── components/
│   ├── Page.astro        ← page shell: header, page body, breadcrumb, next-page band, footer, overlays
│   ├── FeatureIndex.astro← home-page grid linking every feature page (static, zero JS)
│   ├── sections/         ← one island each: Header, Hero, BodyMap, Schedule, Comparer, Estimator, Method, Team, Stories, Footer
│   ├── Overlays.tsx      ← island for BookingDrawer, LegalModal, CookieBanner, QuickBar (overlays/)
│   ├── bus.ts            ← cross-island events (book, legal, cookies) + shared live clock & booked slots
│   └── ui.ts             ← locale formatting, magnetic/tilt effects, accessible dialog focus trap
├── layouts/Base.astro    ← <head>: SEO, hreflang, JSON-LD MedicalClinic, preloads
├── pages/[...slug].astro ← generates all 14 pages (7 × EN/DE) from routes.ts
└── styles/               ← design tokens + components (kinetik.css, sections.css)
tests/                    ← pricing, GKV/PKV, slots, validation, .ics, route table
```

## 🚀 Quick start

```bash
npm install
npm run dev        # http://localhost:4321
npm test           # 9 unit tests (Node's built-in runner)
npm run build      # astro check (types) + static build → dist/
npm run preview    # serve the production build
```

Requires Node 22.12+.

## 🎯 Rebrand for a new clinic in 2 minutes

1. **`src/config/siteConfig.ts`** — clinic name, address, phone, WhatsApp number, map coordinates, therapists, opening hours, zones, prices, insurance rules. Set `credit.show` to `false` to hide the *"Demo crafted by Hasin Ishruq"* footer line (or change `credit.name` / `credit.url`).
2. **`src/config/media.ts`** — swap the two Unsplash photo ids (or point to the clinic's own WebP files in `/public`).
3. **`src/config/routes.ts`** — rename page URLs or reorder the navigation; pages, nav, footer, breadcrumbs and `hreflang` all follow.
4. **`src/i18n/copy.ts` / `content.ts`** — adjust headline, bios, FAQ and the Impressum / privacy details (both languages live side by side).
5. **`src/styles/kinetik.css`** — change the accent tokens in `:root` if the clinic has its own colours.
6. **`astro.config.mjs`** — set `site` to the new domain (used for canonical, `hreflang` and Open Graph URLs).

## 🌐 Deploy

<details open>
<summary><b>Vercel</b> (current host)</summary>

Import the repository at [vercel.com/new](https://vercel.com/new) — Astro is detected automatically (build `npm run build`, output `dist`). Every push to `main` redeploys.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/ishruq1317/kinetik-med-demo)
</details>

<details>
<summary><b>Netlify</b></summary>

`netlify.toml` is included (build `npm run build`, publish `dist`, Node 22, immutable caching for `/_astro/*`). Click **Add new site → Import an existing project** and pick this repo.
</details>

<details>
<summary><b>Cloudflare Pages</b></summary>

**Workers & Pages → Create → Pages → Connect to Git**, then set framework preset **Astro**, build command `npm run build`, output directory `dist`, and environment variable `NODE_VERSION = 22`.
</details>

## ✅ Pre-delivery QA checklist

- [x] **Anti-"AI slop" audit** — custom clinical-athletic palette, no indigo/purple, no cyan-on-navy, no generic 3-box rows
- [x] **Typography & surfaces** — Fraunces + Plus Jakarta Sans, `font-display: swap`, frosted glass, liquid pills, neu-depth controls
- [x] **Flagship interactivity** — body-map and live schedule both pre-fill the booking drawer
- [x] **Core tools** — estimator, drag comparer and 3-step booking work end to end (tested in browser)
- [x] **Motion** — 4 `cubic-bezier(0.16, 1, 0.3, 1)` patterns with `prefers-reduced-motion` support
- [x] **Assets** — WebP < 200 KB, `srcset`, skeletons, explicit dimensions
- [x] **Cross-device** — checked at 375 px and 1440 px with no horizontal overflow; `100dvh` + safe-area insets; content capped at 1440 px
- [x] **EU compliance** — cookie banner with settings, Impressum / Privacy / AGB, EN | DE, €, call / WhatsApp / Maps
- [x] **Performance** — Lighthouse mobile 95–100 / desktop 100, LCP ≤ 1.7 s, CLS 0 (measured on production)
- [x] **Production build** — `astro check` 0 errors, `tsc` clean, 9/9 tests, 14 pages generated

## 📸 Credits

Photos via [Unsplash](https://unsplash.com): yury kirillov (hero) and Jonathan Borba (rehab lab). KINETIK MED, its staff, reviews and registration numbers are fictional.

<p align="center"><sub>Designed & engineered by <a href="https://portfolio-five-tau-p53ypcknoe.vercel.app/"><b>Hasin Ishruq</b></a> (<a href="https://github.com/ishruq1317">@ishruq1317</a>) — available for clinic and SME websites across Europe.</sub></p>
