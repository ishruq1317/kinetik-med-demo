import type { Lang } from '../../config/types.ts';
import { siteConfig as CFG } from '../../config/siteConfig.ts';
import { labImage } from '../../config/media.ts';
import { CONTENT } from '../../i18n/content.ts';
import { fill } from '../../lib/clinic.ts';
import Icon from '../Icon.tsx';
import { tilt, useUI } from '../ui.ts';

const BIOS = CONTENT.bios as Record<string, { en: string; de: string }>;

/** Staggered magazine collage: 3D-tilt specialist cards + rehab-lab instrument cards. */
export default function Team({ lang, page = false }: { lang: Lang; page?: boolean }) {
  const ui = useUI(lang);
  // On its own page the section sits above the fold: its heading is the page <h1> and nothing waits for a scroll reveal.
  const rv = page ? '' : 'rv';
  const H = page ? 'h1' : 'h2';
  const Sub = page ? 'h2' : 'h3'; // keep heading levels sequential under the page h1
  const { t, L } = ui;
  return (
    <section id="team" class="sec" aria-labelledby="team-h" style="background:#ECE9E1">
      <div class="wrap">
        <div class={`sec-head ${rv}`}>
          <div><span class="eyebrow">{t.team.eyebrow}</span><H id="team-h" class="h-sec">{t.team.h1} <em>{t.team.h2}</em></H></div>
          <p class="lead">{t.team.lead}</p>
        </div>
        <div class="team">
          {CFG.therapists.map((th, i) => (
            <div class={`${['t1', 't2', 't3'][i % 3]} ${rv}`}>
              <article class="tilt tcard" {...tilt}>
                <div class={`portrait ${th.pcls}`}>
                  <svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                    {[120, 170, 220, 270, 320, 370].map((y, k) => (
                      <path class="p-line" d={`M-20 ${y} C${80 + k * 6} ${y - 60} ${170 + k * 8} ${y + 50} ${260 + k * 10} ${y - 10} S400 ${y - 60} 440 ${y - 30}`} />
                    ))}
                    <circle cx="300" cy="130" r="64" class="p-line" />
                    <circle cx="300" cy="130" r="96" class="p-line" />
                  </svg>
                  <span class="badge"><Icon name="check" small />{t.team.verified}</span>
                  <b aria-hidden="true">{th.ini}</b>
                </div>
                <div class="tcard-b">
                  <Sub>{th.name}</Sub>
                  <div class="cred">{L(th.cred)}</div>
                  <p>{BIOS[th.id] ? L(BIOS[th.id]) : ''}</p>
                  <div class="row">
                    <span class="langs">{th.langs}</span>
                    <button type="button" class="btn btn-ghost btn-sm" aria-label={fill(t.team.bookAria, { name: th.name })} onClick={() => ui.openBooking({ th: th.id, mod: th.mods[0] })}>
                      <span>{t.team.book}</span>
                    </button>
                  </div>
                </div>
              </article>
            </div>
          ))}
          {CONTENT.lab.map((l, i) => (
            <div class={`${['l1', 'l2', 'l3', 'l4'][i % 4]} ${rv}`}>
              <article class={l.cls} {...tilt}>
                {i === 2 && (
                  <div class="lmedia">
                    <img src={labImage.src} srcset={labImage.srcset} sizes={labImage.sizes} width={labImage.width} height={labImage.height} alt={L(labImage.alt)} loading="lazy" decoding="async" />
                  </div>
                )}
                <div><span class="mono">{L(l.tag)}</span><Sub>{L(l.title)}</Sub><p>{L(l.body)}</p></div>
                <div class="big tab">{L(l.big)}<small>{L(l.unit)}</small></div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
