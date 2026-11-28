import type { Lang } from '../../config/types.ts';
import { useState } from 'preact/hooks';
import { CONTENT } from '../../i18n/content.ts';
import Icon from '../Icon.tsx';
import { useUI } from '../ui.ts';

export default function Stories({ lang, page = false }: { lang: Lang; page?: boolean }) {
  const ui = useUI(lang);
  // On its own page the section sits above the fold: its heading is the page <h1> and nothing waits for a scroll reveal.
  const rv = page ? '' : 'rv';
  const H = page ? 'h1' : 'h2';
  const { t, L } = ui;
  const [open, setOpen] = useState(0);
  return (
    <section id="faq" class="sec" aria-labelledby="st-h">
      <div class="wrap">
        <div class={`sec-head ${rv}`}>
          <div><span class="eyebrow">{t.stories.eyebrow}</span><H id="st-h" class="h-sec">{t.stories.h1} <em>{t.stories.h2}</em></H></div>
          <p class="lead">{t.stories.lead}</p>
        </div>
        <div class="stories">
          {CONTENT.stories.map((s, i) => (
            <figure class={`story ${rv} st-${i % 3}`}>
              <blockquote>“{L(s.quote)}”</blockquote>
              <figcaption>
                <span class="av av-sm" aria-hidden="true">{s.ini}</span>
                <div><strong>{s.name}</strong><span>{L(s.sport)}</span></div>
                <span class="badge"><Icon name="check" small />{t.stories.verified}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div class="faq-grid">
          <div class={rv}>
            <span class="eyebrow">{t.faq.eyebrow}</span>
            <h2 class="h-sec">{t.faq.h1} <em>{t.faq.h2}</em></h2>
            <p class="lead">{t.faq.lead}</p>
            <button type="button" class="btn btn-clinical" style="margin-top:28px" onClick={() => ui.openBooking({})}><span>{t.faq.cta}</span></button>
          </div>
          <div class={`acc faq ${rv}`} style="--d:1">
            {CONTENT.faqs.map((q, i) => (
              <div class={`acc-i${open === i ? ' open' : ''}`}>
                <h3 style="margin:0">
                  <button type="button" class="acc-b" id={`km-fb${i}`} aria-expanded={open === i} aria-controls={`km-fp${i}`} onClick={() => setOpen(open === i ? -1 : i)}>
                    <span class="acc-t">{L(q.q)}</span><span class="acc-x" aria-hidden="true"><Icon name="plus" /></span>
                  </button>
                </h3>
                <div class="acc-p" id={`km-fp${i}`} role="region" aria-labelledby={`km-fb${i}`}><div><div class="acc-c"><p>{L(q.a)}</p></div></div></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
