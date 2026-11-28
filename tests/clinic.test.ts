import { test } from 'node:test';
import assert from 'node:assert/strict';
import { estimate, rollingDays, slotsFor, validatePatient, buildIcs, toIso, isOpen } from '../src/lib/clinic.ts';

test('estimate: self-pay, 5 acute sessions, 5 % package discount', () => {
  const e = estimate('acute', 1, {}, 'self');
  assert.equal(e.gross, 445);
  assert.equal(e.disc, 22);
  assert.equal(e.total, 423);
  assert.equal(e.reimb, 0);
  assert.equal(e.oop, 423);
  assert.equal(e.weeks, 3);
});

test('estimate: PKV reimburses ~80 % incl. add-ons', () => {
  const e = estimate('acute', 1, { gait: true }, 'pkv');
  assert.equal(e.total, 603);
  assert.equal(e.reimb, 482);
  assert.equal(e.oop, 121);
});

test('estimate: GKV pays statutory rate minus co-pay, never more than total', () => {
  const e = estimate('postop', 2, {}, 'gkv');
  assert.equal(e.total, 945);
  assert.equal(e.reimb, 268); // 10 × 32 × 0.9 − 2 prescriptions × €10
  assert.equal(e.oop, 677);
  const single = estimate('acute', 0, {}, 'gkv');
  assert.ok(single.reimb <= single.total && single.reimb >= 0);
});

test('rollingDays skips Sundays and starts today', () => {
  const sunday = new Date(2026, 10, 29); // 29 Nov 2026 is a Sunday
  const days = rollingDays(sunday);
  assert.equal(days.length, 5);
  assert.equal(toIso(days[0]), '2026-11-30');
  assert.ok(days.every((d) => d.getDay() !== 0));
});

test('slots: deterministic, Saturday hours respected, booked slots stay booked', () => {
  const sat = new Date(2026, 11, 5), earlier = new Date(2026, 10, 1);
  const a = slotsFor(sat, 'weber', {}, earlier), b = slotsFor(sat, 'weber', {}, earlier);
  assert.deepEqual(a, b);
  assert.equal(a.find((s) => s.h === 8)?.state, 'closed');
  assert.equal(a.find((s) => s.h === 15)?.state, 'closed');
  const open = a.find(isOpen);
  assert.ok(open);
  const after = slotsFor(sat, 'weber', { [open.key]: true }, earlier);
  assert.equal(after.find((s) => s.key === open.key)?.state, 'booked');
});

test('validatePatient flags bad input and accepts good input', () => {
  assert.deepEqual(validatePatient({ name: 'Anna Huber', email: 'anna@example.de', phone: '+49 151 2345 6789', consent: true }),
    { name: false, email: false, phone: false, consent: false });
  const bad = validatePatient({ name: 'A', email: 'nope', phone: '12', consent: false });
  assert.ok(bad.name && bad.email && bad.phone && bad.consent);
});

test('buildIcs produces a valid CRLF calendar event in Europe/Berlin', () => {
  const ics = buildIcs({ ref: 'KM-2026-1234', date: '2026-12-01', time: '14:00', title: 'KINETIK MED, Physio', desc: 'x', location: 'Leopoldstraße 42; München' }, new Date(Date.UTC(2026, 10, 29)));
  assert.match(ics, /DTSTART;TZID=Europe\/Berlin:20261201T140000\r\n/);
  assert.match(ics, /DTEND;TZID=Europe\/Berlin:20261201T150000/);
  assert.match(ics, /SUMMARY:KINETIK MED\\, Physio/);
  assert.match(ics, /LOCATION:Leopoldstraße 42\\; München/);
});
