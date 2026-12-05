import { test } from "vitest";
import {
  buildMonthGrid,
  buildMonthWeeks,
  buildMultiWeekGrid,
  layoutMonthWeek,
} from "@super-calendar/core/vanilla";
import { MONTH, RANGE, monthEvents } from "./fixtures";

test("month grid", async ({ bench }) => {
  await bench("buildMonthWeeks", () => {
    buildMonthWeeks(MONTH, 1);
  }).run();

  await bench("buildMonthGrid with range", () => {
    buildMonthGrid(MONTH, { weekStartsOn: 1, selectedRange: RANGE });
  }).run();

  // The pager keeps the previous, current, and next month mounted.
  await bench("buildMonthGrid pager window", () => {
    buildMonthGrid(new Date(2026, 4, 15), { selectedRange: RANGE });
    buildMonthGrid(MONTH, { selectedRange: RANGE });
    buildMonthGrid(new Date(2026, 6, 15), { selectedRange: RANGE });
  }).run();

  await bench("buildMultiWeekGrid 4 weeks", () => {
    buildMultiWeekGrid(MONTH, { numberOfWeeks: 4, selectedRange: RANGE });
  }).run();
});

test("month week layout", async ({ bench }) => {
  const weeks = buildMonthWeeks(MONTH, 1);
  const events = monthEvents(500);

  await bench("layoutMonthWeek every week, 500 events", () => {
    for (const week of weeks) layoutMonthWeek(week, events);
  }).run();
});
