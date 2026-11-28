import type { Lang } from '../../config/types.ts';
import { heroImage } from '../../config/media.ts';
import { href } from '../../config/routes.ts';
import Icon from '../Icon.tsx';
import { mag, useUI } from '../ui.ts';
import { liveStats } from './live.ts';

export default function Hero({ lang }: { lang: Lang }) {
  const ui = useUI(lang);
  const { t, L } = ui;
  const stats = liveStats(ui);
  const bookSameDay = () => {
    const sl = stats?.firstToday;
    ui.openBooking(sl ? { th: sl.th, mod: sl.mod, date: sl.iso, time: sl.time } : {});
  };
  return (
    <section class="hero" aria-labelledby="hero-h">
      <div class="wrap hero-grid">
        <div>
          <span class="eyebrow">{t.hero.eyebrow}</span>
          <h1 id="hero-h" class="h-display">
            <span class="ln">{t.hero.h1a}</span><span class="ln"><em>{t.hero.h1b}</em></span><span class="ln">{t.hero.h1c}</span>
          </h1>
          <p class="lead">{t.hero.lead}</p>
          <div class="hero-cta">
            <a href={href('map', lang)} class="btn btn-ghost"><span>{t.hero.ctaMap}</span><Icon name="body" /></a>
            <button type="button" class="btn btn-liquid" onClick={bookSameDay} {...mag}><span>{t.hero.ctaBook}</span><Icon name="arrow" /></button>
          </div>
          <div class="hero-stats">
            <div><b class="tab">{t.hero.n1}</b><span>{t.hero.s1}</span></div>
            <div><b class="tab">48 h</b><span>{t.hero.s2}</span></div>
            <div><b class="tab">97 %</b><span>{t.hero.s3}</span></div>
          </div>
        </div>
        <div class="hero-art">
          <div class="hero-frame" aria-hidden="true" />
          <figure class="media" style="margin:0">
            <picture>
              <source type="image/webp" srcset={heroImage.srcset} sizes={heroImage.sizes} />
              <img class="ph" src={heroImage.src} srcset={heroImage.srcset} sizes={heroImage.sizes} width={heroImage.width} height={heroImage.height}
                alt={L(heroImage.alt)} loading="eager" fetchpriority="high" />
            </picture>
            <span class="media-chip glass-dark">ISOKINETIC 180°/s · LSI 97 %</span>
            <figcaption class="art-tag">{t.hero.artTag}</figcaption>
          </figure>
          <div class="float-card glass fc-trust">
            <div class="stars"><b class="tab">4.9</b><span aria-hidden="true">★★★★★</span></div>
            <p><strong>{t.hero.trust1}</strong> · {t.hero.trust2}</p>
          </div>
          <div class="float-card glass-dark fc-live">
            <p class="fc-title">{t.hero.liveTitle}</p>
            <ul>
              {stats
                ? stats.next.map(({ sl, th, day }) => (
                  <li><span><span class={`slot-dot${sl.state === 'last' ? ' k' : ''}`} />{th.name.split(',')[0]}</span><span class="mono">{ui.dow(day)} {sl.time}</span></li>
                ))
                : [0, 1, 2].map(() => <li aria-hidden="true"><span class="sk" style="width:120px">&nbsp;</span><span class="sk" style="width:64px">&nbsp;</span></li>)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
