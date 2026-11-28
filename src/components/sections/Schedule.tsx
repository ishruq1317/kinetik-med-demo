import type { Lang } from '../../config/types.ts';
import { useState } from 'preact/hooks';
import { siteConfig as CFG } from '../../config/siteConfig.ts';
import { fill, find, isOpen, slotsFor } from '../../lib/clinic.ts';
import { useUI } from '../ui.ts';
import { liveStats } from './live.ts';

export default function Schedule({ lang, page = false }: { lang: Lang; page?: boolean }) {
  const ui = useUI(lang);
  // On its own page the section sits above the fold: its heading is the page <h1> and nothing waits for a scroll reveal.
  const rv = page ? '' : 'rv';
  const H = page ? 'h1' : 'h2';
  const { t, L, live } = ui;
  const [modF, setModF] = useState('all');
  const [thF, setThF] = useState('all');
  const [dayIdx, setDayIdx] = useState(0);
  const stats = liveStats(ui);
  const ths = CFG.therapists.filter((th) => (thF === 'all' || th.id === thF) && (modF === 'all' || th.mods.includes(modF)));
  const tabs = (list: { id: string; label: string }[], cur: string, set: (v: string) => void) =>
    list.map((x) => <button type="button" class={`neu-opt${x.id === cur ? ' on' : ''}`} aria-pressed={x.id === cur} onClick={() => set(x.id)}>{x.label}</button>);
  const modName = (id: string) => { const m = find(CFG.modalities, id); return m ? L(m.name) : ''; };
  const day = live ? live.days[Math.min(dayIdx, live.days.length - 1)] : null;

  return (
    <section id="schedule" class="sec" aria-labelledby="sch-h" style="border-top:1px solid rgba(24,28,27,.08)">
      <div class="wrap">
        <div class={`sec-head ${rv}`}>
          <div><span class="eyebrow">{t.sch.eyebrow}</span><H id="sch-h" class="h-sec">{t.sch.h1} <em>{t.sch.h2}</em></H></div>
          <div>
            <p class="lead">{t.sch.lead}</p>
            <p class="pill pill-live" style="margin:18px 0 0"><span class="dot" />
              {live && stats ? <span class="tab">{fill(t.sch.live, { t: ui.fd(live.now, { hour: '2-digit', minute: '2-digit' }), n: stats.week })}</span> : <span class="sk" style="width:240px">&nbsp;</span>}
            </p>
          </div>
        </div>
        <div class={`sch-ctrl ${rv}`}>
          <div class="ctrl-g"><span>{t.sch.modality}</span>
            <div class="neu" role="group" aria-label={t.sch.modality}>{tabs([{ id: 'all', label: t.sch.all }, ...CFG.modalities.map((m) => ({ id: m.id, label: L(m.name) }))], modF, setModF)}</div>
          </div>
          <div class="ctrl-g"><span>{t.sch.therapist}</span>
            <div class="neu" role="group" aria-label={t.sch.therapist}>{tabs([{ id: 'all', label: t.sch.all }, ...CFG.therapists.map((th) => ({ id: th.id, label: th.name }))], thF, setThF)}</div>
          </div>
          <div class="ctrl-g"><span>{t.sch.date}</span>
            <div class="neu neu-sq" role="group" aria-label={t.sch.date}>
              {live
                ? live.days.map((d, i) => (
                  <button type="button" class={`neu-opt day${i === dayIdx ? ' on' : ''}`} aria-pressed={i === dayIdx} aria-label={ui.fd(d, { weekday: 'long', day: 'numeric', month: 'long' })} onClick={() => setDayIdx(i)}>
                    <small>{ui.dow(d)}</small><b>{ui.fd(d, { day: '2-digit', month: '2-digit' })}</b>
                  </button>
                ))
                : [0, 1, 2, 3, 4].map(() => <span class="neu-opt day" aria-hidden="true"><small class="sk">&nbsp;</small><b class="sk">&nbsp;</b></span>)}
            </div>
          </div>
        </div>
        <div class={`sch-box ${rv}`} style="--d:1">
          <div class="sch-grid" style={`--cols:${Math.max(1, ths.length)}`}>
            {ths.map((th) => (
              <div>
                <div class="th-h"><span class="av av-sm" aria-hidden="true">{th.ini}</span><div><strong>{th.name}</strong><span>{L(th.role)}</span></div></div>
                <div class="slots">
                  {day && live
                    ? slotsFor(day, th.id, ui.taken, live.now).map((sl) => {
                      const short = L((find(CFG.modalities, sl.mod) ?? CFG.modalities[0]).short);
                      const other = modF !== 'all' && sl.mod !== modF && isOpen(sl);
                      const st = other ? 'other' : sl.state;
                      const open = st === 'avail' || st === 'last';
                      const label = st === 'avail' ? `${short} · ${t.sch.stAvail}` : st === 'last' ? `${short} · ${t.sch.stLast}` : st === 'closed' ? t.sch.stClosed : st === 'other' ? short : t.sch.stBooked;
                      const stText = st === 'avail' ? t.sch.stAvail : st === 'last' ? t.sch.stLast : st === 'closed' ? t.sch.stClosed : t.sch.stBooked;
                      return (
                        <button type="button" class={`slot ${st === 'avail' ? 's-av' : st === 'last' ? 's-last' : 's-bk'}`} aria-disabled={!open}
                          aria-label={fill(t.sch.slotAria, { time: sl.time, th: th.name, mod: modName(sl.mod), state: stText })}
                          onClick={open ? () => ui.openBooking({ th: th.id, mod: sl.mod, date: sl.iso, time: sl.time }) : undefined}>
                          <b>{sl.time}</b><span>{label}</span>
                        </button>
                      );
                    })
                    : Array.from({ length: CFG.slots.end - CFG.slots.start + 1 }, () => <span class="slot sk-slot" aria-hidden="true" />)}
                </div>
              </div>
            ))}
          </div>
          {ths.length === 0 && <p style="margin:0;padding:24px 0;color:#4E5855">{t.sch.empty}</p>}
        </div>
        <div class="legend">
          <span><i class="lg-a" />{t.sch.lgA}</span>
          <span><i class="lg-l" />{t.sch.lgL}</span>
          <span><i class="lg-b" />{t.sch.lgB}</span>
          <span class="mono">{t.sch.tz}</span>
        </div>
      </div>
    </section>
  );
}
