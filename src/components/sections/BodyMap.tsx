import type { Lang } from '../../config/types.ts';
import { useState } from 'preact/hooks';
import { siteConfig as CFG } from '../../config/siteConfig.ts';
import { fill, find } from '../../lib/clinic.ts';
import Icon from '../Icon.tsx';
import { mag, useUI } from '../ui.ts';

/** Hand-drawn symmetric anatomical silhouette (viewBox 240×520); hotspots are positioned in % of this box. */
const BODY = 'M110 84 C110 92 104 96 94 98 C82 101 72 104 68 114 C62 128 60 150 58 172 C56 190 52 206 50 222 C46 244 44 262 42 282 C40 292 38 302 42 310 C46 316 54 314 54 304 C54 296 56 288 58 280 C62 258 66 240 70 222 C74 204 78 186 80 168 C82 156 84 146 86 140 C88 168 90 200 92 232 C90 246 86 258 86 272 C86 300 90 330 94 360 C96 380 94 400 94 420 C94 440 98 460 100 474 C100 486 90 494 86 502 C84 508 92 510 104 508 C110 506 112 498 110 488 C108 470 110 450 112 430 C114 410 114 390 112 372 C112 340 116 310 118 286 C119 282 121 282 122 286 C124 310 128 340 128 372 C126 390 126 410 128 430 C130 450 132 470 130 488 C128 498 130 506 136 508 C148 510 156 508 154 502 C150 494 140 486 140 474 C142 460 146 440 146 420 C146 400 144 380 146 360 C150 330 154 300 154 272 C154 258 150 246 148 232 C150 200 152 168 154 140 C156 146 158 156 160 168 C162 186 166 204 170 222 C174 240 178 258 182 280 C184 288 186 296 186 304 C186 314 194 316 198 310 C202 302 200 292 198 282 C196 262 194 244 190 222 C188 206 184 190 182 172 C180 150 178 128 172 114 C168 104 158 101 146 98 C136 96 130 92 130 84 Z';
const FRONT_LINES = 'M92 106 Q106 112 118 107 M148 106 Q134 112 122 107 M90 138 Q106 152 120 146 Q134 152 150 138 M120 150 L120 232 M106 176 H134 M106 200 H134 M98 262 Q110 280 120 284 Q130 280 142 262 M96 384 Q103 392 110 384 M130 384 Q137 392 144 384 M64 196 Q66 202 72 204 M176 196 Q174 202 168 204';
const BACK_LINES = 'M94 118 Q100 146 112 150 M146 118 Q140 146 128 150 M100 214 Q110 222 120 222 Q130 222 140 214 M96 268 Q108 288 120 278 Q132 288 144 268 M100 410 Q104 430 108 444 M140 410 Q136 430 132 444 M104 456 L106 470 M136 456 L134 470';

function Figure({ on, back }: { on: boolean; back?: boolean }) {
  return (
    <svg class={`fig ${back ? 'fig-back' : 'fig-front'}${on ? ' on' : ''}`} viewBox="0 0 240 520" aria-hidden="true">
      <ellipse cx="120" cy="48" rx="24" ry="31" class="body-fill" />
      <path class="body-fill" d={BODY} />
      {back && <path class="body-line body-dash" d="M120 88 L120 258" />}
      <path class="body-line" d={back ? BACK_LINES : FRONT_LINES} />
    </svg>
  );
}

export default function BodyMap({ lang, page = false }: { lang: Lang; page?: boolean }) {
  const ui = useUI(lang);
  // On its own page the section sits above the fold: its heading is the page <h1> and nothing waits for a scroll reveal.
  const rv = page ? '' : 'rv';
  const H = page ? 'h1' : 'h2';
  const Sub = page ? 'h2' : 'h3'; // keep heading levels sequential under the page h1
  const { t, L } = ui;
  const [view, setView] = useState<'front' | 'back'>('front');
  const [zoneId, setZoneId] = useState('knee');
  const [swap, setSwap] = useState(0);
  const front = view === 'front';
  const z = find(CFG.zones, zoneId) ?? CFG.zones[0];
  const sp = find(CFG.therapists, z.th) ?? CFG.therapists[0];
  const pick = (id: string) => { if (id !== zoneId) { setZoneId(id); setSwap((s) => s + 1); } };

  return (
    <section id="map" class="sec" aria-labelledby="map-h" style="padding-top:0">
      <div class="wrap">
        <div class={`sec-head ${rv}`}>
          <div><span class="eyebrow">{t.map.eyebrow}</span><H id="map-h" class="h-sec">{t.map.h1} <em>{t.map.h2}</em></H></div>
          <p class="lead">{t.map.lead}</p>
        </div>
        <div class="bm-grid">
          <div class={`bm-card ${rv}`}>
            <div class="neu" role="group" aria-label={t.map.viewLabel}>
              <button type="button" class={`neu-opt${front ? ' on' : ''}`} aria-pressed={front} onClick={() => setView('front')}><span class="neu-k" />{t.map.front}</button>
              <button type="button" class={`neu-opt${!front ? ' on' : ''}`} aria-pressed={!front} onClick={() => setView('back')}><span class="neu-k" />{t.map.back}</button>
            </div>
            <div class="bm-fig">
              <span class="fig-tag l" aria-hidden="true">{front ? t.map.tagR : t.map.tagL}</span>
              <span class="fig-tag r" aria-hidden="true">{front ? t.map.tagL : t.map.tagR}</span>
              <Figure on={front} />
              <Figure on={!front} back />
              {CFG.zones.map((zz) => {
                const on = zz.id === zoneId, pos = zz[view];
                return (
                  <button type="button" class={`hs${on ? ' on' : ''}`} style={`left:${pos.x}%;top:${pos.y}%`} aria-pressed={on} aria-label={L(zz.short)} onClick={() => pick(zz.id)}>
                    <i /><span class="tip" aria-hidden="true">{L(zz.short)}</span>
                  </button>
                );
              })}
            </div>
            <div class="chips" role="group" aria-label={t.map.zonesLabel}>
              {CFG.zones.map((zz) => (
                <button type="button" class={`chip${zz.id === zoneId ? ' on' : ''}`} aria-pressed={zz.id === zoneId} onClick={() => pick(zz.id)}>{L(zz.short)}</button>
              ))}
            </div>
          </div>
          <div class={`bm-detail ${rv}`} style="--d:1" aria-live="polite">
            <div class={`bm-body ${swap % 2 ? 'zb' : 'za'}`}>
              <div><span class="lbl">{L(z.region)}</span><Sub>{L(z.name)}</Sub><p class="sub">{L(z.sub)}</p></div>
              <div class="bm-cols">
                <div><span class="lbl">{t.map.conditions}</span><ul class="cond">{L(z.conds).map((c) => <li>{c}</li>)}</ul></div>
                <div>
                  <div class="kv"><span class="lbl">{t.map.timeline}</span><b class="tab">{L(z.time)}</b></div>
                  <div class="kv"><span class="lbl">{t.map.protocol}</span><p>{L(z.proto)}</p></div>
                </div>
              </div>
              <div class="spec">
                <span class="av" aria-hidden="true">{sp.ini}</span>
                <div><span class="lbl">{t.map.specLabel}</span><strong>{sp.name}</strong><span>{L(sp.cred)}</span></div>
              </div>
              <div class="bm-foot">
                <div class="price"><small>{t.map.from}</small><b class="tab">{ui.money(z.price)}</b></div>
                <button type="button" class="btn btn-liquid" onClick={() => ui.openBooking({ zone: z.id, th: z.th, mod: z.mod })} {...mag}>
                  <span>{fill(t.map.cta, { zone: L(z.short) })}</span><Icon name="arrow" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
