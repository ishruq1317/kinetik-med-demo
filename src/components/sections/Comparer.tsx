import type { Lang } from '../../config/types.ts';
import { useRef, useState } from 'preact/hooks';
import { fill } from '../../lib/clinic.ts';
import Icon from '../Icon.tsx';
import { useUI } from '../ui.ts';

const GRID = 'M0 75H800M0 150H800M0 225H800M0 300H800M0 375H800M100 0V450M200 0V450M300 0V450M500 0V450M600 0V450M700 0V450';

/** Week-1 vs week-8 posture diagrams. Custom pointer drag (no re-render per frame) + an accessible range input for keyboards. */
export default function Comparer({ lang, page = false }: { lang: Lang; page?: boolean }) {
  const ui = useUI(lang);
  // On its own page the section sits above the fold: its heading is the page <h1> and nothing waits for a scroll reveal.
  const rv = page ? '' : 'rv';
  const H = page ? 'h1' : 'h2';
  const { t } = ui;
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const drag = useRef<{ on: boolean; v: number }>({ on: false, v: 50 });

  const move = (x: number) => {
    const el = box.current; if (!el) return;
    const r = el.getBoundingClientRect(); if (!r.width) return;
    const v = Math.max(0, Math.min(100, ((x - r.left) / r.width) * 100));
    drag.current.v = v;
    el.style.setProperty('--pos', `${v.toFixed(2)}%`);
    if (range.current) range.current.value = String(Math.round(v));
  };
  const down = (e: PointerEvent) => {
    if (e.button !== 0) return;
    drag.current.on = true;
    box.current?.classList.add('drag');
    try { (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId); } catch { /* old browsers */ }
    move(e.clientX);
  };
  const up = () => {
    if (!drag.current.on) return;
    drag.current.on = false;
    box.current?.classList.remove('drag');
    setPos(Math.round(drag.current.v));
  };

  return (
    <section id="recovery" class="sec dark" aria-labelledby="rec-h">
      <div class="wrap">
        <div class={`sec-head ${rv}`}>
          <div><span class="eyebrow">{t.rec.eyebrow}</span><H id="rec-h" class="h-sec">{t.rec.h1} <em>{t.rec.h2}</em></H></div>
          <p class="lead">{t.rec.lead}</p>
        </div>
        <div class={`cmp ${rv}`} ref={box} style={`--pos:${pos}%`} onPointerDown={down} onPointerMove={(e) => { if (drag.current.on) move(e.clientX); }} onPointerUp={up} onPointerCancel={up}>
          <div class="cmp-l">
            <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="800" height="450" style="fill:#151918" />
              <path class="svg-grid" d={GRID} />
              <path class="svg-dash" d="M400 30V440" style="stroke:rgba(246,244,239,.3)" />
              <circle cx="400" cy="70" r="22" class="svg-ink" />
              <path class="svg-ink" d="M400 94 L402 135 L406 250 M350 140 L452 126 M350 140 L334 228 L328 300 M452 126 L476 212 L486 290 M372 262 L436 248 M372 262 L388 350 L366 430 M436 248 L440 340 L448 430" />
              <path class="svg-dash svg-k" d="M330 140 H470 M352 262 H456" />
              <circle cx="350" cy="140" r="5" class="svg-joint" /><circle cx="452" cy="126" r="5" class="svg-joint" />
              <circle cx="372" cy="262" r="6" class="svg-joint svg-k" /><circle cx="436" cy="248" r="6" class="svg-joint" />
              <circle cx="388" cy="350" r="7" class="svg-joint svg-k" /><circle cx="440" cy="340" r="6" class="svg-joint" />
              <circle cx="366" cy="430" r="5" class="svg-joint" /><circle cx="448" cy="430" r="5" class="svg-joint" />
              <rect x="318" y="436" width="72" height="8" rx="4" class="svg-kf" style="opacity:.55" />
              <rect x="410" y="436" width="150" height="8" rx="4" class="svg-kf" />
              <text x="40" y="60" class="svg-txt">SHOULDER TILT 3.8°</text>
              <text x="40" y="82" class="svg-txt">PELVIC DROP 5.2°</text>
              <text x="40" y="104" class="svg-txt">KNEE VALGUS L 11°</text>
              <text x="40" y="420" class="svg-txt">LOAD L 32% · R 68%</text>
            </svg>
          </div>
          <div class="cmp-l cmp-after">
            <svg viewBox="0 0 800 450" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect width="800" height="450" style="fill:#13201C" />
              <path class="svg-grid" d={GRID} />
              <path class="svg-dash svg-g" d="M400 30V440" />
              <circle cx="400" cy="70" r="22" class="svg-ink" />
              <path class="svg-ink" d="M400 94 L400 135 L400 256 M350 132 L450 132 M350 132 L332 220 L326 296 M450 132 L468 220 L474 296 M370 256 L430 256 M370 256 L374 345 L370 430 M430 256 L426 345 L430 430" />
              <path class="svg-dash svg-g" d="M330 132 H470 M350 256 H450" />
              <circle cx="350" cy="132" r="5" class="svg-joint" /><circle cx="450" cy="132" r="5" class="svg-joint" />
              <circle cx="370" cy="256" r="6" class="svg-joint svg-g" /><circle cx="430" cy="256" r="6" class="svg-joint svg-g" />
              <circle cx="374" cy="345" r="6" class="svg-joint svg-g" /><circle cx="426" cy="345" r="6" class="svg-joint svg-g" />
              <circle cx="370" cy="430" r="5" class="svg-joint" /><circle cx="430" cy="430" r="5" class="svg-joint" />
              <rect x="282" y="436" width="110" height="8" rx="4" class="svg-gf" />
              <rect x="408" y="436" width="114" height="8" rx="4" class="svg-gf" />
              <text x="560" y="60" class="svg-txt">SHOULDER TILT 0.4°</text>
              <text x="560" y="82" class="svg-txt">PELVIC DROP 0.6°</text>
              <text x="560" y="104" class="svg-txt">KNEE ALIGNED 2°</text>
              <text x="560" y="420" class="svg-txt">LOAD L 49% · R 51%</text>
            </svg>
          </div>
          <span class="cmp-lab l glass-dark">{t.rec.before}</span>
          <span class="cmp-lab r glass-dark">{t.rec.after}</span>
          <input class="cmp-range" type="range" min={0} max={100} step={1} value={pos} ref={range} aria-label={t.rec.aria}
            aria-valuetext={fill(t.rec.valText, { p: 100 - pos })} onInput={(e) => setPos(Number((e.currentTarget as HTMLInputElement).value))} />
          <div class="cmp-handle"><span class="cmp-knob glass-dark"><Icon name="chevrons" /></span></div>
          <div class="cmp-badge glass-dark"><span>{t.rec.sym}</span><b class="k">68%</b><span aria-hidden="true">→</span><b class="g">97%</b></div>
        </div>
        <div class={`cmp-metrics ${rv}`}>
          <div><small>{t.rec.m1}</small><b>68%<i>→</i>97%</b></div>
          <div><small>{t.rec.m2}</small><b>94°<i>→</i>138°</b></div>
          <div><small>{t.rec.m3}</small><b>61%<i>→</i>95%</b></div>
          <div><small>{t.rec.m4}</small><b>{ui.lang === 'de' ? '6,5' : '6.5'}<i>→</i>{ui.lang === 'de' ? '0,5' : '0.5'}</b></div>
        </div>
      </div>
    </section>
  );
}
