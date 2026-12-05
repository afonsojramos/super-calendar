import { test } from "vitest";
import {
  type ICalEvent,
  eventsInTimeZone,
  parseICalendar,
  toICalendar,
} from "@super-calendar/core/vanilla";
import { monthEvents } from "./fixtures";

const icalEvents: ICalEvent[] = monthEvents(200).map((event, i) => ({
  ...event,
  uid: `event-${i}@super-calendar`,
  description: `Description for event ${i}, long enough to fold across several iCal lines when written.`,
  location: `Room ${i % 12}`,
  ...(i % 10 === 0
    ? { recurrence: { freq: "weekly" as const, weekdays: [1, 3] as (1 | 3)[] } }
    : {}),
}));
const now = new Date(2026, 5, 1);

test("iCalendar", async ({ bench }) => {
  const ics = toICalendar(icalEvents, { now });

  await bench("toICalendar 200 events", () => {
    toICalendar(icalEvents, { now });
  }).run();

  await bench("parseICalendar 200 events", () => {
    parseICalendar(ics);
  }).run();
});

test("eventsInTimeZone", async ({ bench }) => {
  const events = monthEvents(500);

  await bench("500 events to Asia/Tokyo", () => {
    eventsInTimeZone(events, "Asia/Tokyo");
  }).run();
});
