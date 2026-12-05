import { test } from "vitest";
import { type CalendarEvent, expandRecurringEvents } from "@super-calendar/core/vanilla";

const yearStart = new Date(2026, 0, 1);
const yearEnd = new Date(2026, 11, 31);
const twoYearsEnd = new Date(2027, 11, 31);

const daily: CalendarEvent[] = [
  { start: new Date(2026, 0, 1, 9), end: new Date(2026, 0, 1, 10), recurrence: { freq: "daily" } },
];
const weeklyMwf: CalendarEvent[] = [
  {
    start: new Date(2026, 0, 1, 9),
    end: new Date(2026, 0, 1, 10),
    recurrence: { freq: "weekly", weekdays: [1, 3, 5] },
  },
];
const monthlyThirdMonday: CalendarEvent[] = [
  {
    start: new Date(2026, 0, 19, 14),
    end: new Date(2026, 0, 19, 15),
    recurrence: { freq: "monthly", nthWeekday: { week: 3, weekday: 1 } },
  },
];

test("expandRecurringEvents", async ({ bench }) => {
  await bench("daily over 1 year", () => {
    expandRecurringEvents(daily, yearStart, yearEnd);
  }).run();

  await bench("weekly MWF over 2 years", () => {
    expandRecurringEvents(weeklyMwf, yearStart, twoYearsEnd);
  }).run();

  await bench("monthly 3rd Monday over 2 years", () => {
    expandRecurringEvents(monthlyThirdMonday, yearStart, twoYearsEnd);
  }).run();

  await bench("daily over 1 year in America/New_York", () => {
    expandRecurringEvents(daily, yearStart, yearEnd, { timeZone: "America/New_York" });
  }).run();
});
