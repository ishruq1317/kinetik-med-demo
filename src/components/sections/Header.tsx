import type { Lang } from '../../config/types.ts';
import { fill } from '../../lib/clinic.ts';
import Icon from '../Icon.tsx';
import { mag, type UI } from '../ui.ts';
import { liveStats } from './live.ts';

interface Props { ui: UI; navOpen: boolean; setNavOpen: (v: boolean) => void; setLang: (l: Lang) => void }

export default function Header({ ui, navOpen, setNavOpen, setLang }: Props) {
  const { t, lang } = ui;
  const stats = liveStats(ui);
  const slotsText = stats ? (stats.todayPhysio > 0 ? fill(t.slotsOpen, { n: stats.todayPhysio }) : t.slotsNone) : '';
  const links: [string, string][] = [['#map', t.nav.map], ['#schedule', t.nav.schedule], ['#recovery', t.nav.recovery], ['#costs', t.nav.costs], ['#team', t.nav.team], ['#faq', t.nav.faq]];
  const livePill = (extra: string) => (
    <span class={`pill pill-live ${extra}`}>
      <span class="dot" />
      {slotsText ? <span class="tab">{slotsText}</span> : <span class="sk" style="width:170px">&nbsp;</span>}
    </span>
  );
  const close = () => setNavOpen(false);
  return (
    <>
      <header class="hdr">
        <div class="wrap hdr-in">
          <a class="brand" href="#top" aria-label="KINETIK MED"><b>KINETIK <i>MED</i></b><small>{t.brandSub}</small></a>
          <nav class="nav" aria-label={t.nav.label}>
            {links.map(([href, label]) => <a href={href}>{label}</a>)}
          </nav>
          {livePill('hdr-live')}
          <div class="lang" role="group" aria-label="Language / Sprache">
            <a href="/" class={lang === 'en' ? 'on' : ''} aria-current={lang === 'en' ? 'true' : undefined} lang="en" hreflang="en"
              onClick={(e) => { e.preventDefault(); setLang('en'); }}>EN</a>
            <a href="/de/" class={lang === 'de' ? 'on' : ''} aria-current={lang === 'de' ? 'true' : undefined} lang="de" hreflang="de"
              onClick={(e) => { e.preventDefault(); setLang('de'); }}>DE</a>
          </div>
          <button type="button" class="btn btn-liquid btn-sm hdr-book" onClick={() => ui.openBooking({})} {...mag}><span>{t.nav.book}</span></button>
          <button type="button" class="burger" aria-controls="mnav" aria-expanded={navOpen} aria-label={t.nav.menu} onClick={() => setNavOpen(!navOpen)}>
            <Icon name={navOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </header>
      <nav id="mnav" class={`mnav${navOpen ? ' open' : ''}`} aria-label={t.nav.label} onKeyDown={(e) => { if (e.key === 'Escape') close(); }}>
        {links.map(([href, label]) => <a href={href} onClick={close}>{label}</a>)}
        {livePill('')}
        <a href="#schedule" class="btn btn-liquid" onClick={(e) => { e.preventDefault(); ui.openBooking({}); }}><span>{t.nav.book}</span></a>
      </nav>
    </>
  );
}
