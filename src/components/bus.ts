/** Tiny cross-island event bus: sections hydrate independently, so booking / legal / cookie requests travel as DOM events. */
import { useEffect, useState } from 'preact/hooks';
import type { Taken } from '../lib/clinic.ts';
import type { BookingPre, LegalDoc } from './ui.ts';

let pending: BookingPre | null = null; // a click that lands before the overlay island hydrates is replayed on mount
const taken: Taken = {}; // slots booked this session — shared by every island (same module instance)
const emit = (name: string, detail?: unknown) => window.dispatchEvent(new CustomEvent(name, { detail }));

export const bus = {
  book(pre: BookingPre) { pending = pre; emit('km:book', pre); },
  takePending() { const p = pending; pending = null; return p; },
  legal(doc: LegalDoc) { emit('km:legal', doc); },
  cookies() { emit('km:cookies'); },
  markTaken(key: string) { taken[key] = true; emit('km:taken'); },
};

/** Current time, only after hydration (null during SSR so date-dependent markup never mismatches). Ticks every minute. */
export function useNow(): Date | null {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 60_000);
    return () => clearInterval(id);
  }, []);
  return now;
}

/** Shared booked-slot map; re-renders the caller whenever another island books a slot. */
export function useTaken(): Taken {
  const [, force] = useState(0);
  useEffect(() => {
    const h = () => force((n) => n + 1);
    window.addEventListener('km:taken', h);
    return () => window.removeEventListener('km:taken', h);
  }, []);
  return taken;
}
