import type { Lang } from '../../config/types.ts';
import { useState } from 'preact/hooks';
import { CONTENT } from '../../i18n/content.ts';
import Icon from '../Icon.tsx';
import { useUI } from '../ui.ts';

/** Sticky clinical summary (left) + scrolling protocol accordion (right). */
export default function Method({ lang }: { lang: Lang }) {
  const ui = useUI(lang);
  const { t, L } = ui;
  const [open, setOpen] = useState(0);
  return (
    <section id="method" class="sec" aria-labelledby="mth-h" style="border-top:1px solid rgba(24,28,27,.08)">
      <div class="wrap method">
        <div class="method-aside rv">
          <span class="eyebrow">{t.mth.eyebrow}</span>
          <h2 id="mth-h" class="h-sec">{t.mth.h1} <em>{t.mth.h2}</em></h2>
          <p class="lead">{t.mth.lead}</p>
          <div class="sum">
            <div><b class="tab">1:1</b><span>{t.mth.k1}</span></div>
            <div><b class="tab">60′</b><span>{t.mth.k2}</span></div>
            <div><b class="tab">3D</b><span>{t.mth.k3}</span></div>
            <div><b class="tab">≤ 48 h</b><span>{t.mth.k4}</span></div>
          </div>
        </div>
        <div class="acc rv" style="--d:1">
          {CONTENT.protos.map((p, i) => (
            <div class={`acc-i${open === i ? ' open' : ''}`}>
              <h3 style="margin:0">
                <button type="button" class="acc-b" id={`km-pb${i}`} aria-expanded={open === i} aria-controls={`km-pp${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                  <span class="acc-n" aria-hidden="true">{p.n}</span>
                  <span class="acc-t">{L(p.title)}<small>{L(p.week)}</small></span>
                  <span class="acc-x" aria-hidden="true"><Icon name="plus" /></span>
                </button>
              </h3>
              <div class="acc-p" id={`km-pp${i}`} role="region" aria-labelledby={`km-pb${i}`}>
                <div><div class="acc-c"><p>{L(p.body)}</p><div class="tags">{L(p.tags).map((tg) => <span class="badge">{tg}</span>)}</div></div></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
