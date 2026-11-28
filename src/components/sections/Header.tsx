import { useState } from 'preact/hooks';
import { FEATURE_PAGES, href, type PageKey } from '../../config/routes.ts';
import type { Lang } from '../../config/types.ts';
import { fill } from '../../lib/clinic.ts';
import Icon from '../Icon.tsx';
import { mag, useUI } from '../ui.ts';
import { liveStats } from './live.ts';

const NAV_LABEL = { map: 'map', schedule: 'schedule', recovery: 'recovery', costs: 'costs', team: 'team', stories: 'faq' } as const;

export default function Header({ lang, current }: { lang: Lang; current: PageKey }) {
  const ui = useUI(lang);
  const { t } = ui;
  const [navOpen, setNavOpen] = useState(false);
  const stats = liveStats(ui);
  const slotsText = stats ? (stats.todayPhysio > 0 ? fill(t.slotsOpen, { n: stats.todayPhysio }) : t.slotsNone) : '';
  const links = FEATURE_PAGES.map((p) => ({ key: p.key, href: p.path[lang], label: t.nav[NAV_LABEL[p.key as keyof typeof NAV_LABEL]] }));
  const livePill = (extra: string) => (
    <span class={`pill pill-live ${extra}`}>
      <span class="dot" />
      {slotsText ? <span class="tab">{slotsText}</span> : <span class="sk" style="width:170px">&nbsp;</span>}
    </span>
  );
  const close = () => setNavOpen(false);
  const navLinks = links.map((l) => <a href={l.href} class={l.key === current ? 'on' : undefined} aria-current={l.key === current ? 'page' : undefined}>{l.label}</a>);
  return (
    <>
      <header class="hdr">
        <div class="wrap hdr-in">
          <a class="brand" href={href('home', lang)}><b>KINETIK <i>MED</i></b><small>{t.brandSub}</small></a>
          <nav class="nav" aria-label={t.nav.label}>{navLinks}</nav>
          {livePill('hdr-live')}
          <div class="lang" role="group" aria-label="Language / Sprache">
            {/* Each language is its own pre-rendered page, so switching goes to the same page in the other language. */}
            <a href={href(current, 'en')} class={lang === 'en' ? 'on' : ''} aria-current={lang === 'en' ? 'true' : undefined} lang="en" hreflang="en">EN</a>
            <a href={href(current, 'de')} class={lang === 'de' ? 'on' : ''} aria-current={lang === 'de' ? 'true' : undefined} lang="de" hreflang="de">DE</a>
          </div>
          <button type="button" class="btn btn-liquid btn-sm hdr-book" onClick={() => ui.openBooking({})} {...mag}><span>{t.nav.book}</span></button>
          <button type="button" class="burger" aria-controls="mnav" aria-expanded={navOpen} aria-label={t.nav.menu} onClick={() => setNavOpen(!navOpen)}>
            <Icon name={navOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </header>
      <nav id="mnav" class={`mnav${navOpen ? ' open' : ''}`} aria-label={t.nav.label} onKeyDown={(e) => { if (e.key === 'Escape') close(); }}>
        {navLinks}
        {livePill('')}
        <button type="button" class="btn btn-liquid" onClick={() => { close(); ui.openBooking({}); }}><span>{t.nav.book}</span></button>
      </nav>
    </>
  );
}
