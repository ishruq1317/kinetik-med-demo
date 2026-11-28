import { siteConfig as CFG } from '../../config/siteConfig.ts';
import { heroImage, labImage } from '../../config/media.ts';
import { FEATURE_PAGES, href } from '../../config/routes.ts';
import type { Lang } from '../../config/types.ts';
import { bus } from '../bus.ts';
import { useUI } from '../ui.ts';

const NAV_LABEL = { map: 'map', schedule: 'schedule', recovery: 'recovery', costs: 'costs', team: 'team', stories: 'faq' } as const;

/** Compact footer: brand + contact, hours, pages; legal links and credits in one slim bottom bar. */
export default function Footer({ lang }: { lang: Lang }) {
  const { t, L } = useUI(lang);
  const c = CFG.clinic;
  return (
    <footer class="ftr">
      <div class="wrap">
        <div class="ftr-grid">
          <div class="ftr-brand">
            <a class="brand" href={href('home', lang)}><b>KINETIK <i>MED</i></b><small>{t.brandSub}</small></a>
            <p>{c.street}, {c.zip} {c.city}<br /><a class="lnk" href={`tel:${c.phone}`}>{c.phoneDisp}</a> · <a class="lnk" href={`mailto:${c.email}`}>{c.email}</a></p>
          </div>
          <div>
            <h2 class="ftr-h">{t.ftr.hours}</h2>
            <div class="hours">{CFG.hours.flatMap((h) => [<span>{L(h.d)}</span>, <span class="tab">{L(h.h)}</span>])}</div>
          </div>
          <nav aria-label={t.ftr.explore}>
            <h2 class="ftr-h">{t.ftr.explore}</h2>
            <ul class="ftr-pages">
              {FEATURE_PAGES.map((p) => <li><a class="lnk" href={p.path[lang]}>{t.nav[NAV_LABEL[p.key as keyof typeof NAV_LABEL]]}</a></li>)}
            </ul>
          </nav>
        </div>
        <div class="ftr-bot">
          <span>© {new Date().getFullYear()} {c.legalName}</span>
          <span class="ftr-legal">
            <button type="button" class="lnk" onClick={() => bus.legal('impressum')}>Impressum</button>
            <button type="button" class="lnk" onClick={() => bus.legal('privacy')}>{t.ftr.privacy}</button>
            <button type="button" class="lnk" onClick={() => bus.legal('terms')}>{t.ftr.terms}</button>
            <button type="button" class="lnk" onClick={() => bus.cookies()}>{t.ftr.cookies}</button>
          </span>
          {CFG.credit.show && (
            <span>{t.ftr.credit} {CFG.credit.url ? <a class="lnk" href={CFG.credit.url} target="_blank" rel="noopener">{CFG.credit.name}</a> : CFG.credit.name}</span>
          )}
        </div>
        <p class="ftr-fine">{t.ftr.chamber} · {heroImage.credit} · {labImage.credit}</p>
      </div>
    </footer>
  );
}
