import { siteConfig as CFG } from '../../config/siteConfig.ts';
import type { Therapist } from '../../config/types.ts';
import { isOpen, slotsFor, type Slot } from '../../lib/clinic.ts';
import type { UI } from '../ui.ts';

/** Snapshot of the rolling 5-day availability (null before hydration). */
export function liveStats(ui: UI) {
  if (!ui.live) return null;
  const { days, now, todayIso } = ui.live;
  let week = 0, todayPhysio = 0;
  let firstToday: Slot | null = null;
  const next: { sl: Slot; th: Therapist; day: Date }[] = [];
  for (const day of days) {
    const lists = CFG.therapists.map((th) => slotsFor(day, th.id, ui.taken, now));
    for (let i = 0; i < lists[0].length; i++) {
      lists.forEach((list, ti) => {
        const sl = list[i];
        if (!isOpen(sl)) return;
        week++;
        if (sl.iso === todayIso) { if (sl.mod === 'physio') todayPhysio++; firstToday ??= sl; }
        if (next.length < 3) next.push({ sl, th: CFG.therapists[ti], day });
      });
    }
  }
  return { week, todayPhysio, firstToday: firstToday as Slot | null, next };
}
