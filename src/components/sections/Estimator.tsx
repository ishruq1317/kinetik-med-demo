import type { Lang } from '../../config/types.ts';
import { useState } from 'preact/hooks';
import { siteConfig as CFG } from '../../config/siteConfig.ts';
import { estimate, fill, find } from '../../lib/clinic.ts';
import Icon from '../Icon.tsx';
import { mag, useUI } from '../ui.ts';

export default function Estimator({ lang, page = false }: { lang: Lang; page?: boolean }) {
  const ui = useUI(lang);
  // On its own page the section sits above the fold: its heading is the page <h1> and nothing waits for a scroll reveal.
  const rv = page ? '' : 'rv';
  const H = page ? 'h1' : 'h2';
  const { t, L } = ui;
  const [prog, setProg] = useState('acute');
  const [pkgIdx, setPkgIdx] = useState(1);
  const [add, setAdd] = useState<Record<string, boolean>>({});
  const [ins, setIns] = useState('self');
  const e = estimate(prog, pkgIdx, add, ins);
  const last = CFG.packages.length - 1;
  const insNote = ins === 'pkv' ? t.est.insPkv : ins === 'gkv' ? t.est.insGkv : t.est.insSelf;
  const program = find(CFG.programs, prog) ?? CFG.programs[0];

  return (
    <section id="costs" class="sec" aria-labelledby="est-h">
      <div class="wrap">
        <div class={`sec-head ${rv}`}>
          <div><span class="eyebrow">{t.est.eyebrow}</span><H id="est-h" class="h-sec">{t.est.h1} <em>{t.est.h2}</em></H></div>
          <p class="lead">{t.est.lead}</p>
        </div>
        <div class="est">
          <div class={`est-in ${rv}`}>
            <div>
              <p class="flabel"><span>{t.est.program}</span></p>
              <div class="neu grid2" role="group" aria-label={t.est.program}>
                {CFG.programs.map((p) => (
                  <button type="button" class={`neu-opt tall${p.id === prog ? ' on' : ''}`} aria-pressed={p.id === prog} onClick={() => setProg(p.id)}>
                    <span>{L(p.name)}</span><small>{L(p.sub)}</small>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p class="flabel"><span>{t.est.sessions}</span><span class="disc">{e.discPct ? fill(t.est.disc, { p: e.discPct }) : t.est.noDisc}</span></p>
              <div class="stepper">
                <button type="button" class="step-btn" aria-label={t.est.fewer} disabled={pkgIdx === 0} onClick={() => setPkgIdx(Math.max(0, pkgIdx - 1))}><Icon name="minus" /></button>
                <div class="neu" role="group" aria-label={t.est.sessions}>
                  {CFG.packages.map((p, i) => (
                    <button type="button" class={`neu-opt${i === pkgIdx ? ' on' : ''}`} aria-pressed={i === pkgIdx} aria-label={fill(t.est.sessAria, { n: p.n })} onClick={() => setPkgIdx(i)}>
                      <span class="tab">{p.n}</span>
                    </button>
                  ))}
                </div>
                <button type="button" class="step-btn" aria-label={t.est.more} disabled={pkgIdx === last} onClick={() => setPkgIdx(Math.min(last, pkgIdx + 1))}><Icon name="plus" /></button>
              </div>
            </div>
            <div>
              <p class="flabel"><span>{t.est.addons}</span></p>
              <div class="addons">
                {CFG.addons.map((a) => (
                  <label class="addon">
                    <input type="checkbox" class="cbx" checked={!!add[a.id]} onChange={(ev) => { const c = (ev.currentTarget as HTMLInputElement).checked; setAdd((s) => ({ ...s, [a.id]: c })); }} />
                    <span>{L(a.name)}</span><span class="ap">+ {ui.money(a.price)}</span>
                  </label>
                ))}
              </div>
            </div>
            <div>
              <p class="flabel"><span>{t.est.coverage}</span></p>
              <div class="neu grid3" role="group" aria-label={t.est.coverage}>
                {CFG.insurance.map((x) => (
                  <button type="button" class={`neu-opt tall${x.id === ins ? ' on' : ''}`} aria-pressed={x.id === ins} onClick={() => setIns(x.id)}>
                    <span>{L(x.name)}</span><small>{L(x.sub)}</small>
                  </button>
                ))}
              </div>
              <p class="ins-note">{insNote}</p>
            </div>
          </div>
          <aside class={`est-out ${rv}`} style="--d:1" aria-live="polite">
            <span class="lbl">{t.est.oopLabel}</span>
            <div class="oop">{ui.money(e.oop)}</div>
            <div class="oop-sub tab">{fill(t.est.per, { v: ui.money2(e.per), n: e.n })}</div>
            <div class="obar" style={`--r:${e.ratio.toFixed(3)}`}><i /></div>
            <div class="obar-l"><span>{t.est.reimbShort} · {ui.pct(e.ratio)}</span><span>{t.est.youPay}</span></div>
            <div class="orows">
              <div class="orow"><span>{t.est.total}</span><b>{ui.money(e.total)}</b></div>
              <div class="orow"><span>{t.est.discount}</span><b>{e.disc ? `− ${ui.money(e.disc)}` : ui.money(0)}</b></div>
              <div class="orow"><span>{t.est.reimb}</span><b>{ui.money(e.reimb)}</b></div>
              <div class="orow"><span>{t.est.duration}</span><b>{e.weeks === 1 ? t.est.week1 : fill(t.est.weeks, { n: e.weeks })}</b></div>
            </div>
            <button type="button" class="btn btn-liquid btn-block" onClick={() => ui.openBooking({ mod: program.mod, ins, pkg: { prog, n: e.n, oop: e.oop } })} {...mag}>
              <span>{t.est.cta}</span>
            </button>
            <p class="fine">{t.est.fine}</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
