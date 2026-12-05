import type { CalendarEvent } from "@super-calendar/core/vanilla";

export const MONTH = new Date(2026, 5, 15);
export const RANGE = { start: new Date(2026, 5, 10), end: new Date(2026, 5, 20) };

/** `count` timed events on one day, overlapping in varied ways. */
export function dayEvents(count: number): CalendarEvent[] {
  return Array.from({ length: count }, (_, i) => {
    const start = new Date(MONTH);
    start.setHours(0, (i * 13) % (24 * 60 - 90), 0, 0);
    return { start, end: new Date(start.getTime() + (30 + (i % 6) * 20) * 60_000), title: `e${i}` };
  });
}

/** `count` events spread over a month; every seventh spans several days. */
export function monthEvents(count: number): CalendarEvent[] {
  return Array.from({ length: count }, (_, i) => {
    const start = new Date(2026, 5, 1 + (i % 30), (i % 12) + 8, 0, 0);
    const spanDays = i % 7 === 0 ? 3 : 0;
    return {
      start,
      end: new Date(start.getTime() + (spanDays * 24 + 1) * 3_600_000),
      title: `m${i}`,
    };
  });
}
