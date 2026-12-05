import { test } from "vitest";
import { groupEventsByDay, layoutDayEvents } from "@super-calendar/core/vanilla";
import { MONTH, dayEvents, monthEvents } from "./fixtures";

test("layoutDayEvents", async ({ bench }) => {
  for (const count of [10, 50, 200]) {
    const events = dayEvents(count);
    await bench(`${count} events`, () => {
      layoutDayEvents(events, MONTH);
    }).run();
  }
});

test("groupEventsByDay", async ({ bench }) => {
  for (const count of [100, 500]) {
    const events = monthEvents(count);
    await bench(`${count} month events`, () => {
      groupEventsByDay(events);
    }).run();
  }
});
