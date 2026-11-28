import { useEffect, useRef } from 'preact/hooks';
import { siteConfig as CFG } from '../../config/siteConfig.ts';
import { fill, find, fromIso, isOpen, slotsFor, toIso, validatePatient } from '../../lib/clinic.ts';
import Icon from '../Icon.tsx';
import { focusFirst, useDialog, type Drawer, type UI } from '../ui.ts';

type SetDrawer = (u: Drawer | ((d: Drawer) => Drawer)) => void;
interface ChipItem { v: string; l: string }

function Chips({ id, label, items, cur, onPick, describedBy }: { id: string; label: string; items: ChipItem[]; cur: string; onPick: (v: string) => void; describedBy?: string }) {
  return (
    <div class="fld">
      <span class="flab" id={id}>{label}</span>
      <div class="chips bk-chips" role="group" aria-labelledby={id} aria-describedby={describedBy}>
        {items.map((x) => <button type="button" class={`chip${x.v === cur ? ' on' : ''}`} aria-pressed={x.v === cur} onClick={() => onPick(x.v)}>{x.l}</button>)}
      </div>
    </div>
  );
}

/** Slide-out (bottom sheet on phones) 3-step booking: clinical selection → patient details → confirmation. */
export default function BookingDrawer({ ui, drw: d, setDrw, onConfirm }: { ui: UI; drw: Drawer; setDrw: SetDrawer; onConfirm: () => void }) {
  const { t, L, live } = ui;
  const panel = useRef<HTMLDivElement>(null);
  const set = (p: Partial<Drawer>) => setDrw((x) => ({ ...x, ...p }));
  const close = () => set({ open: false });
  const onKey = useDialog(d.open, panel, close, '.drw-b');
  const prevStep = useRef(d.step);
  useEffect(() => {
    const changed = prevStep.current !== d.step;
    prevStep.current = d.step;
    if (!d.open || !changed) return;
    const id = setTimeout(() => focusFirst(panel.current, '.drw-b'), 60);
    return () => clearTimeout(id);
  }, [d.step, d.open]);

  const thO = find(CFG.therapists, d.th) ?? CFG.therapists[0];
  const times = live && d.date ? slotsFor(fromIso(d.date), d.th, ui.taken, live.now).filter(isOpen) : [];
  const er = validatePatient(d);
  const show2 = d.tried2;
  const modName = L((find(CFG.modalities, d.mod) ?? CFG.modalities[0]).name);
  const zone = find(CFG.zones, d.zone), ins = find(CFG.insurance, d.ins);
  const prog = d.pkg ? find(CFG.programs, d.pkg.prog) : undefined;
  const pkgText = d.pkg ? fill(t.est.pkgChip, { prog: prog ? L(prog.name) : '', n: d.pkg.n, oop: ui.money(d.pkg.oop) }) : '';
  const whenText = d.time ? ui.when(d.date, d.time) : '—';
  const summary: [string, string][] = [
    [t.bk.sumZone, zone ? L(zone.name) : t.bk.general], [t.bk.sumMod, modName], [t.bk.sumTh, thO.name], [t.bk.sumWhen, whenText],
    ...(pkgText ? [[t.bk.sumPkg, pkgText] as [string, string]] : []), [t.bk.sumIns, ins ? L(ins.name) : ''],
  ];
  const c = CFG.clinic;
  const waHref = `https://wa.me/${c.wa}?text=${encodeURIComponent(fill(t.bk.waMsg, { ref: d.ref, mod: modName, th: thO.name, when: whenText }))}`;
  const stepNames = [t.bk.s1, t.bk.s2, t.bk.s3];

  const next1 = () => (d.time ? set({ step: 2, tried1: false }) : set({ tried1: true }));
  const submit2 = () => {
    if (er.name || er.email || er.phone || er.consent) {
      set({ tried2: true });
      setTimeout(() => panel.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 30);
      return;
    }
    onConfirm();
  };
  const field = (key: 'name' | 'email' | 'phone', type: 'text' | 'email' | 'tel', auto: string, inputMode: 'text' | 'email' | 'tel', placeholder?: string) => {
    const bad = show2 && er[key];
    const msg = key === 'name' ? t.bk.errName : key === 'email' ? t.bk.errEmail : t.bk.errPhone;
    return (
      <div class="fld">
        <label for={`bk-${key}`}>{t.bk[key]}</label>
        {/* cast: Preact's discriminated <input> types reject a union `type`; runtime value is still email/tel/text */}
        <input id={`bk-${key}`} class="inp" type={type as 'text'} autocomplete={auto} inputMode={inputMode} placeholder={placeholder} value={d[key]}
          aria-invalid={bad} aria-describedby={`bk-${key}-e`} onInput={(e) => set({ [key]: (e.currentTarget as HTMLInputElement).value } as Partial<Drawer>)} />
        <span class="err" id={`bk-${key}-e`}>{bad ? msg : ''}</span>
      </div>
    );
  };

  return (
    <div class={`drw${d.open ? ' open' : ''}`}>
      <button type="button" class="scrim" tabIndex={-1} aria-label={t.bk.close} onClick={close} />
      <div class="drw-p" role="dialog" aria-modal="true" aria-labelledby="drw-h" ref={panel} onKeyDown={onKey}>
        <div class="drw-h glass">
          <div><h2 id="drw-h">{t.bk.title}</h2><small>{fill(t.bk.step, { n: d.step })} · {stepNames[d.step - 1]}</small></div>
          <button type="button" class="x-btn" aria-label={t.bk.close} onClick={close}><Icon name="close" /></button>
        </div>
        <div class="steps" aria-hidden="true">{[1, 2, 3].map((n) => <i class={d.step >= n ? 'on' : ''} />)}</div>
        <div class="drw-b">
          {d.step === 1 && (
            <>
              <p class="step-t">{t.bk.s1}</p>
              {pkgText && <div class="pkg-chip"><Icon name="check" /><span>{pkgText}</span></div>}
              <Chips id="bk-zone-l" label={t.bk.zone} cur={d.zone} onPick={(v) => set({ zone: v })}
                items={[{ v: '', l: t.bk.general }, ...CFG.zones.map((z) => ({ v: z.id, l: L(z.short) }))]} />
              <Chips id="bk-mod-l" label={t.bk.mod} cur={d.mod} items={CFG.modalities.map((m) => ({ v: m.id, l: L(m.name) }))}
                onPick={(v) => set(thO.mods.includes(v) ? { mod: v } : { mod: v, th: CFG.therapists.find((x) => x.mods.includes(v))?.id ?? d.th, time: '' })} />
              <Chips id="bk-th-l" label={t.bk.th} cur={d.th} items={CFG.therapists.map((x) => ({ v: x.id, l: x.name }))}
                onPick={(v) => { const n = find(CFG.therapists, v); set(n && !n.mods.includes(d.mod) ? { th: v, mod: n.mods[0], time: '' } : { th: v, time: '' }); }} />
              <Chips id="bk-date-l" label={t.bk.date} cur={d.date} onPick={(v) => set({ date: v, time: '' })}
                items={(live?.days ?? []).map((x) => ({ v: toIso(x), l: `${ui.dow(x)} ${ui.fd(x, { day: '2-digit', month: '2-digit' })}` }))} />
              <Chips id="bk-time-l" label={t.bk.time} cur={d.time} describedBy="bk-time-e" onPick={(v) => set({ time: v })} items={times.map((s) => ({ v: s.time, l: s.time }))} />
              {times.length === 0 && <p class="ins-note" style="margin:-8px 0 12px">{t.bk.noTimes}</p>}
              <span class="err" id="bk-time-e">{d.tried1 && !d.time ? t.bk.errTime : ''}</span>
              <p class="ins-note">{t.bk.slotNote}</p>
            </>
          )}
          {d.step === 2 && (
            <>
              <p class="step-t">{t.bk.s2}</p>
              {field('name', 'text', 'name', 'text')}
              <div class="row2">
                {field('email', 'email', 'email', 'email')}
                {field('phone', 'tel', 'tel', 'tel', '+49 151 2345 6789')}
              </div>
              <Chips id="bk-ins-l" label={t.bk.ins} cur={d.ins} onPick={(v) => set({ ins: v })} items={CFG.insurance.map((x) => ({ v: x.id, l: L(x.name) }))} />
              <div class="fld">
                <label for="bk-note">{t.bk.note}</label>
                <textarea id="bk-note" class="inp" rows={3} placeholder={t.bk.notePh} value={d.note} onInput={(e) => set({ note: (e.currentTarget as HTMLTextAreaElement).value })} />
              </div>
              <label class="consent">
                <input type="checkbox" class="cbx" checked={d.consent} aria-invalid={show2 && er.consent} aria-describedby="bk-consent-e"
                  onChange={(e) => set({ consent: (e.currentTarget as HTMLInputElement).checked })} />
                <span>{t.bk.consent}</span>
              </label>
              <span class="err" id="bk-consent-e" style="display:block;margin-top:6px">{show2 && er.consent ? t.bk.errConsent : ''}</span>
              <div class="sumlist">{summary.map(([k, v]) => <div><span>{k}</span><b>{v}</b></div>)}</div>
            </>
          )}
          {d.step === 3 && (
            <>
              <div class="conf">
                <div class="conf-ok"><Icon name="check" style="width:26px;height:26px;color:#fff" /></div>
                <h3>{t.bk.done}</h3>
                <p>{t.bk.doneSub}</p>
                <span class="ref">{d.ref}</span>
              </div>
              <div class="sumlist">
                {summary.map(([k, v]) => <div><span>{k}</span><b>{v}</b></div>)}
                <div><span>{t.bk.addr}</span><b>{c.street}, {c.zip} {c.city}</b></div>
              </div>
              <div class="conf-act">
                {d.icsUrl && <a class="btn btn-ghost" href={d.icsUrl} download={`${d.ref}.ics`}><Icon name="calendar" /><span>{t.bk.ics}</span></a>}
                <a class="btn btn-clinical" href={waHref} target="_blank" rel="noopener noreferrer"><Icon name="chat" /><span>{t.bk.wa}</span></a>
              </div>
              <p class="conf-msg">{t.bk.mailNote}</p>
            </>
          )}
        </div>
        <div class="drw-f">
          {d.step === 1 && (<><button type="button" class="btn btn-ghost" onClick={close}><span>{t.bk.cancel}</span></button><button type="button" class="btn btn-liquid" onClick={next1}><span>{t.bk.next}</span></button></>)}
          {d.step === 2 && (<><button type="button" class="btn btn-ghost" onClick={() => set({ step: 1 })}><span>{t.bk.back}</span></button><button type="button" class="btn btn-liquid" onClick={submit2}><span>{t.bk.confirm}</span></button></>)}
          {d.step === 3 && <button type="button" class="btn btn-ghost" onClick={close}><span>{t.bk.close}</span></button>}
        </div>
      </div>
    </div>
  );
}
