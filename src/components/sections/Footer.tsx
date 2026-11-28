import { siteConfig as CFG } from '../../config/siteConfig.ts';
import { heroImage, labImage } from '../../config/media.ts';
import type { Lang } from '../../config/types.ts';
import { bus } from '../bus.ts';
import { useUI } from '../ui.ts';

export default function Footer({ lang }: { lang: Lang }) {
  const { t, L } = useUI(lang);
  const openLegal = bus.legal, openCookies = bus.cookies;
  const c = CFG.clinic;
  return (
    <footer class="ftr">
      <div class="wrap">
        <p class="ftr-word">KINETIK <i>Med</i></p>
        <div class="ftr-grid">
          <div>
            <h4>{t.ftr.visit}</h4>
            <p>{c.street}<br />{c.zip} {c.city}<br /><a class="lnk" href={`tel:${c.phone}`}>{c.phoneDisp}</a><br /><a class="lnk" href={`mailto:${c.email}`}>{c.email}</a></p>
          </div>
          <div>
            <h4>{t.ftr.hours}</h4>
            <div class="hours">{CFG.hours.flatMap((h) => [<span>{L(h.d)}</span>, <span class="tab">{L(h.h)}</span>])}</div>
          </div>
          <div>
            <h4>{t.ftr.explore}</h4>
            <ul>
              <li><a class="lnk" href="#map">{t.nav.map}</a></li>
              <li><a class="lnk" href="#schedule">{t.nav.schedule}</a></li>
              <li><a class="lnk" href="#costs">{t.nav.costs}</a></li>
              <li><a class="lnk" href="#team">{t.nav.team}</a></li>
            </ul>
          </div>
          <div>
            <h4>{t.ftr.legal}</h4>
            <ul>
              <li><button type="button" class="lnk" onClick={() => openLegal('impressum')}>Impressum</button></li>
              <li><button type="button" class="lnk" onClick={() => openLegal('privacy')}>{t.ftr.privacy}</button></li>
              <li><button type="button" class="lnk" onClick={() => openLegal('terms')}>{t.ftr.terms}</button></li>
              <li><button type="button" class="lnk" onClick={openCookies}>{t.ftr.cookies}</button></li>
            </ul>
          </div>
        </div>
        <div class="ftr-bot">
          <span>© {new Date().getFullYear()} {c.legalName} · {t.ftr.chamber}</span>
          <span>{heroImage.credit} · {labImage.credit}</span>
          {CFG.credit.show && <span>{t.ftr.credit} {CFG.credit.name}</span>}
        </div>
      </div>
    </footer>
  );
}
