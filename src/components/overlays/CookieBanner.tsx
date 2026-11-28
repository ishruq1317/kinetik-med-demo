import type { Consent, UI } from '../ui.ts';

/** GDPR / TDDDG consent: necessary always on, analytics + booking preferences opt-in, choice persisted in localStorage. */
export default function CookieBanner({ ui, ck, setCk, save }: { ui: UI; ck: Consent; setCk: (u: (c: Consent) => Consent) => void; save: (a: boolean, p: boolean) => void }) {
  const { t } = ui;
  const row = (title: string, sub: string, checked: boolean, toggle?: () => void) => (
    <div class="ck-row">
      <div><strong>{title}</strong><span>{sub}</span></div>
      <button type="button" class="sw" role="switch" aria-checked={checked} aria-label={title} disabled={!toggle} onClick={toggle} />
    </div>
  );
  return (
    <section class={`ck glass${ck.show ? ' show' : ''}`} aria-labelledby="ck-h">
      <h2 id="ck-h">{t.ck.title}</h2>
      <p>{t.ck.body}</p>
      <div class={`ck-set${ck.set ? ' open' : ''}`}>
        <div>
          {row(t.ck.nec, t.ck.necSub, true)}
          {row(t.ck.ana, t.ck.anaSub, ck.a, () => setCk((c) => ({ ...c, a: !c.a })))}
          {row(t.ck.pref, t.ck.prefSub, ck.p, () => setCk((c) => ({ ...c, p: !c.p })))}
        </div>
      </div>
      <div class="ck-act">
        <button type="button" class="btn btn-ghost btn-sm" onClick={() => save(false, false)}><span>{t.ck.necBtn}</span></button>
        {ck.set
          ? <button type="button" class="btn btn-clinical btn-sm" onClick={() => save(ck.a, ck.p)}><span>{t.ck.save}</span></button>
          : <button type="button" class="btn btn-ghost btn-sm" aria-expanded={false} onClick={() => setCk((c) => ({ ...c, set: true }))}><span>{t.ck.settings}</span></button>}
        <button type="button" class="btn btn-liquid btn-sm" onClick={() => save(true, true)}><span>{t.ck.all}</span></button>
      </div>
    </section>
  );
}
