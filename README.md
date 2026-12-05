<h1 align="center">super-calendar</h1>

<p align="center">A generic, themeable <strong>month / week / day</strong> calendar for React Native, React, and Solid 2.</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@super-calendar/native"><img alt="npm version" src="https://img.shields.io/npm/v/@super-calendar/native?style=flat-square&amp;color=1F6FEB" /></a>
  <a href="https://jsr.io/@super-calendar/native"><img alt="JSR version" src="https://img.shields.io/jsr/v/@super-calendar/native?style=flat-square&amp;label=JSR&amp;color=F7DF1E" /></a>
  <a href="https://npmx.dev/package/@super-calendar/native"><img alt="npmx" src="https://img.shields.io/badge/npmx-view-8A2BE2?style=flat-square" /></a>
  <a href="https://github.com/afonsojramos/super-calendar/actions/workflows/ci.yml"><img alt="CI status" src="https://img.shields.io/github/actions/workflow/status/afonsojramos/super-calendar/ci.yml?branch=main&amp;style=flat-square&amp;label=CI" /></a>
  <a href="https://app.codspeed.io/afonsojramos/super-calendar?utm_source=badge"><img src="https://img.shields.io/endpoint?url=https://codspeed.io/badge.json" alt="CodSpeed"/></a>
  <a href="#license"><img alt="MIT license" src="https://img.shields.io/npm/l/@super-calendar/native?style=flat-square" /></a>
</p>

<p align="center">
  <img alt="Month, week, 3-day, day and schedule views of super-calendar" src="./.github/assets/preview.png" />
</p>

<p align="center">
  <a href="https://super-calendar.afonsojramos.me"><strong>Documentation</strong></a> ·
  <a href="https://super-calendar.afonsojramos.me/quickstart">Quickstart</a> ·
  <a href="https://super-calendar.afonsojramos.me/demo">Live demo</a> ·
  <a href="https://super-calendar.afonsojramos.me/reference/api">API reference</a>
</p>

- 📆 Month grid plus day / 3-day / week / custom-N time-grids
- 🤏 Zoomable week/day grid: pinch on iOS & Android (UI thread, no re-renders), Ctrl/Cmd + scroll or pinch on web
- ♾️ Virtualized views. React renderers use [`@legendapp/list`](https://legendapp.com/open-source/list/); Solid measures and windows its month and agenda rows.
- 🧩 Bring-your-own event type (`CalendarEvent<T>`) and a `renderEvent` escape hatch
- 🗓️ Date selection (single / multiple / range via `useDateRange` or Solid's `createDateRange`), disabled days, and a scrolling `MonthList`
- 🪝 Headless month grids through `useMonthGrid`, Solid's `createMonthGrid`, or the pure `buildMonthGrid`
- 🎨 Fully themeable, with sensible defaults (no styling library required)
- 🌐 Runs on iOS, Android and the web: a pure react-dom renderer for React apps, or the React Native package on [react-native-web](https://necolas.github.io/react-native-web/) (see [Web](#web))

## Packages

Pick the renderer for your app. The renderers share calendar types and logic.

| Package                                                                          | Use it for                                                                                                     |
| -------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| [`@super-calendar/native`](https://www.npmjs.com/package/@super-calendar/native) | React Native apps on iOS and Android, plus the web through react-native-web                                    |
| [`@super-calendar/dom`](https://www.npmjs.com/package/@super-calendar/dom)       | React web apps (react-dom), with no React Native runtime; see [React DOM](#react-dom-web-without-react-native) |
| `@super-calendar/solid`                                                          | Solid 2 web apps, with no React runtime; see [Solid 2](#solid-2)                                               |
| [`@super-calendar/core`](https://www.npmjs.com/package/@super-calendar/core)     | Pure logic through `@super-calendar/core/vanilla`, plus React hooks through the root entry                     |

See the [quickstart](https://super-calendar.afonsojramos.me/quickstart) for React, or the [Solid 2 guide](https://super-calendar.afonsojramos.me/guides/solid).

## Relationship to react-native-big-calendar

This is a ground-up reimagining inspired by the excellent
[`react-native-big-calendar`](https://github.com/acro5piano/react-native-big-calendar).
It keeps the familiar month/week/day model but is built around Reanimated and
modern list virtualization — trading framework-agnosticism for a richer,
gesture-driven experience. It's **not a fork**; the API differs, and the name is
an homage. 🙇

**Already using react-native-big-calendar?** The [migration guide](https://super-calendar.afonsojramos.me/migrating-from-big-calendar) has a copy-paste prompt for your coding agent plus a manual prop mapping.

### At a glance

| Capability                                   | super-calendar                             | react-native-big-calendar       |
| -------------------------------------------- | ------------------------------------------ | ------------------------------- |
| Month / week / day / 3-day / custom / agenda | ✅                                         | ✅                              |
| Generic event typing (`CalendarEvent<T>`)    | ✅                                         | ✅                              |
| Virtualized, snap-paged views                | ✅                                         | ❌ renders all dates            |
| Pinch-to-zoom (native) / Ctrl-scroll (web)   | ✅                                         | ❌                              |
| Drag to move & resize events                 | ✅                                         | ❌ (declined upstream)          |
| Date selection (single / range / multiple)   | ✅ `useDateRange` + disabled days          | ❌                              |
| Headless grid hook (`useMonthGrid`)          | ✅                                         | ❌                              |
| Overlapping events                           | ✅ side-by-side columns                    | ⚠️ stacked / indented           |
| Month paging fires `onChangeDate`            | ✅                                         | ⚠️ known gaps                   |
| Recurring events                             | ✅ `expandRecurringEvents`                 | ❌ expand them yourself         |
| Time-zone display                            | ✅ `eventsInTimeZone`                      | ❌                              |
| Dark mode                                    | ✅ `darkTheme` preset                      | ❌ bring your own palette       |
| `renderEvent` across every mode & event type | ✅                                         | ⚠️ breaks for all-day/multi-day |
| Web                                          | ✅ arrow-key paging, Ctrl-scroll zoom      | ⚠️ partial                      |
| Runtime dependencies                         | Reanimated + Gesture Handler + Legend List | dayjs + calendarize (lighter)   |

Legend: ✅ supported · ⚠️ partial or with known issues · ❌ not available. The
last row is the honest trade-off: big-calendar has a smaller footprint and fewer
native peers, so it can be the simpler choice when you don't need the gestures,
virtualization, or the helpers above.

For a feature-by-feature matrix across the other React Native calendar libraries
(calendar-kit, react-native-calendars, flash-calendar), and porting guides for
FullCalendar and react-big-calendar, see the
[comparison](https://super-calendar.afonsojramos.me/comparison).

**What it adds over react-native-big-calendar**

- 🤏 **Pinch-to-zoom** time grid — row height is a Reanimated shared value, so
  zooming runs on the UI thread with zero React re-renders.
- ♾️ **Virtualized, snap-paged** views (via `@legendapp/list`) — swipe across
  years of dates, with native one-page paging (or opt into `freeSwipe`).
- 🧩 **Generic events + render-prop _component_** — `CalendarEvent<T>` carries your
  own fields, and `renderEvent` is a component (so it may use hooks) that receives
  the event box's live pixel height for progressive disclosure as the grid zooms.

**Feature parity.** It also covers the rest of react-native-big-calendar's
surface: month / day / 3-day / week / **custom N-day** (and `weekEndsOn`
partial-weeks) / **agenda (`schedule`)** modes, **all-day events** (lane +
`allDay` flag, toggle the lane with `showAllDayEventCell`, or move timed events
lasting 24 hours or longer into the lane with
`multiDayTimedEventPlacement="all-day"`), multi-day clipping,
`minHour`/`maxHour`, `ampm` (hour axis and event times), `showTime`, `timeslots`,
`hideHours`, `showWeekNumber`, `weekNumberPrefix`, `hourComponent`,
`sortedMonthView`, `moreLabel`, `showAdjacentMonths`, `showSixWeeks`,
`showTitle` (hide the built-in month label when your own header shows it),
`disableMonthEventCellPress`, a default month weekday header
(`renderHeaderForMonthView`), a custom month date badge
(`renderCustomDateForMonth`), `activeDate`, per-event
`disabled`, `onPress`/`onLongPress` for events, cells and date headers,
`onChangeDateRange`, `resetPageOnPressCell`, `swipeEnabled`,
`verticalScrollEnabled`, `showVerticalScrollIndicator`, an agenda
`itemSeparatorComponent`, `eventCellStyle`, `calendarCellStyle`, a
`headerComponent` slot, date-fns `locale`, right-to-left column order (`isRTL`),
and theming. Text styling that big-calendar exposes via `calendarCellTextStyle`
is covered by `CalendarTheme.text`; overlapping events are laid out in
side-by-side columns automatically.

**Trade-offs (where react-native-big-calendar may suit you better)**

- It's **opinionated about peers**: Reanimated, Gesture Handler and
  `@legendapp/list` are required. `react-native-big-calendar` is more
  self-contained (no Reanimated/Gesture Handler).

## Relationship to flash-calendar

The date-picker surface (`MonthList`, `useDateRange`, and the headless
`useMonthGrid`) is inspired by
[`flash-calendar`](https://github.com/MarceloPrado/flash-calendar), an excellent
headless date picker for React Native. If you only need date selection,
flash-calendar is the lighter, more focused choice: a dedicated, FlashList-based
picker with no event model. super-calendar folds picking into a
full gesture calendar, so one library covers events and date selection, at the
cost of the Reanimated, Gesture Handler, and Legend List peers. Pick
flash-calendar for a standalone picker; pick this when you also need the event
views.

## Install

```sh
npm install @super-calendar/native
```

Also published on [JSR](https://jsr.io/@super-calendar/native): `deno add jsr:@super-calendar/native` (or `npx jsr add @super-calendar/native`).

### Peer dependencies

The full calendar relies on the following being installed in your app:

```sh
npm install react-native-reanimated react-native-worklets react-native-gesture-handler @legendapp/list date-fns
```

Make sure Reanimated and Gesture Handler are set up per their own docs (Babel
plugin, `GestureHandlerRootView` at the root of your app).

These are declared as optional peers so web-only installs (`@super-calendar/dom`)
and the picker (the `@super-calendar/native/picker` subpath) aren't asked to
install React Native packages they don't use. The full calendar still needs them:
because its components import Reanimated
and Gesture Handler directly, a missing one surfaces as a clear Metro
`Unable to resolve "react-native-reanimated"` build error rather than a silent
failure, so install the line above when you use `Calendar` or the time grid.

### Picker only? Skip Reanimated

If you only need date selection, import it from the
`@super-calendar/native/picker` subpath. It contains the month grid,
selection, and the headless `useMonthGrid`, with **none of the timetable code and
no Reanimated dependency**, so it works on every bundler (Metro included) without
shipping the week/day grid. A picker-only app installs just:

```sh
npm install react-native-gesture-handler @legendapp/list date-fns
```

```tsx
import { MonthList, useDateRange } from "@super-calendar/native/picker";
```

`react-native-reanimated` and `react-native-worklets` are declared as optional
peers, so this subpath won't pull them in. (Metro doesn't tree-shake the
`@super-calendar/native` barrel, so the subpath is what guarantees the timetable
code is left out.)

### Solid 2

`@super-calendar/solid` provides the calendar views, virtualized month list and
agenda, resource timeline, and date pickers as Solid components. It uses Solid
signals and the React-free `@super-calendar/core/vanilla` entry.

```sh
pnpm add @super-calendar/solid solid-js@^2 @solidjs/web@^2 date-fns
```

The package needs Solid 2 (`solid-js` and `@solidjs/web` 2.x). Solid 1 is not
supported. Use `createDateRange`, `createMonthGrid`, and `createNow` for reactive
state, and `darkSolidTheme` or partial theme tokens for styling. See the
[Solid package README](packages/solid/README.md) for compiler setup, examples, and
server rendering.

The React packages retain their existing imports and APIs. For pure calendar
logic without any UI framework, import `@super-calendar/core/vanilla`.

### React DOM (web without React Native)

For a plain react-dom app (no React Native, no react-native-web), install the
`@super-calendar/dom` package. It ships real DOM components,
`MonthView`, `MonthList` (the date picker), and `TimeGrid` (day/week/N-day, with
Ctrl/⌘-scroll and pinch zoom plus drag to move and resize), built on the same
pure core and Legend List's DOM renderer. A web app installs just:

```sh
npm install @super-calendar/dom react react-dom @legendapp/list date-fns
```

```tsx
import { MonthList, TimeGrid, useDateRange } from "@super-calendar/dom";
```

The React Native peers (`react-native`, `react-native-gesture-handler`,
`react-native-reanimated`, `react-native-worklets`) are all optional, so a web
install pulls none of them. Styling is plain inline styles driven by a `theme`
prop (`defaultDomTheme` / `darkDomTheme`), no stylesheet import required.

A selected range renders as a centered rounded "pill" band by default (its
height and colour are the `rangeBandHeight` / `rangeBackground` theme tokens).
Pass `fillCellOnSelection` to `MonthView` / `MonthList` to fill the whole cell
edge to edge instead.

### Headless core (any renderer)

Use `@super-calendar/core/vanilla` for date math, selection helpers, event layout,
recurrence, and time-zone conversion without a rendering framework. This entry
does not import React, React Native, Reanimated, or Legend List.

```sh
npm install @super-calendar/core date-fns
```

```tsx
import { buildMonthGrid, nextDateRange } from "@super-calendar/core/vanilla";
```

The root `@super-calendar/core` entry also exports React hooks such as
`useMonthGrid` and `useDateRange`. Install React when you use that entry.
Solid apps can use `createMonthGrid` and `createDateRange` from
`@super-calendar/solid` for reactive state.

## Usage

```tsx
import { useState } from "react";
import { Calendar, type CalendarEvent } from "@super-calendar/native";

type MyEvent = { id: string; color: string };

const events: CalendarEvent<MyEvent>[] = [
  {
    id: "1",
    color: "#1F6FEB",
    title: "Lecture",
    start: new Date(2026, 5, 19, 10, 0),
    end: new Date(2026, 5, 19, 11, 30),
  },
];

export function MyCalendar() {
  const [mode, setMode] = useState<"month" | "week" | "day">("week");
  const [date, setDate] = useState(new Date());

  return (
    <Calendar
      mode={mode}
      date={date}
      events={events}
      weekStartsOn={1}
      onChangeDate={setDate}
      onPressEvent={(event) => console.log(event.id)}
      onPressDay={(day) => {
        setDate(day);
        setMode("day");
      }}
    />
  );
}
```

### Custom events

The built-in renderer draws a simple titled box. Pass `renderEvent` — **a React
component**, not a callback — to take full control. Because it's rendered as a
component, it may use hooks. The same renderer is used in **every** mode — month
chips, the all-day lane, the timed grid and the schedule list — and always
receives `isAllDay` (plus `continuesBefore`/`continuesAfter` for clipped
multi-day segments on the grid), so one component covers them all. On the
week/day grid you also receive `boxHeight`, a Reanimated shared value tracking
the live pixel height of the box (driven by pinch-zoom), so you can reveal
detail progressively without re-rendering:

```tsx
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import { Pressable, Text } from "react-native";
import type { RenderEventArgs } from "@super-calendar/native";

// Define the component once (don't inline it, or it remounts every render).
function MyEvent({ event, boxHeight, onPress }: RenderEventArgs<MyEvent>) {
  const detailStyle = useAnimatedStyle(() => ({
    display: (boxHeight?.value ?? Infinity) >= 84 ? "flex" : "none",
  }));
  return (
    <Pressable style={{ flex: 1, backgroundColor: event.color }} onPress={onPress}>
      <Text>{event.title}</Text>
      <Animated.View style={detailStyle}>
        <Text>{event.start.toLocaleTimeString()}</Text>
      </Animated.View>
    </Pressable>
  );
}

<Calendar /* ... */ renderEvent={MyEvent} />;
```

The built-in renderer hard-clips a title that overflows its box. Pass
`ellipsizeTitle` to `<Calendar>` for a trailing ellipsis (…) instead.

### Drag to move and resize

Pass `onDragEvent` to make events draggable on the week/day grid. Move an event
(**long-press** it on native, **click-drag** it on web) — drag **vertically to
change the time, horizontally to move it to another day** (within the visible
range) — or **drag the grip at its top or bottom edge** to change the start or the
end. Dragging past the end of the day lets an event's end run into the next one,
previewed at the top of the next column. Dragging above the start of the day lets
its start run into the previous one, previewed at the bottom of the previous
column, when `minHour` is 0. The handler receives
the new `start`/`end`, snapped to `dragStepMinutes` (default 15) — update your own
event state in response. On web a plain click still selects and right-click still
fires, so drag coexists with both:

```tsx
<Calendar
  /* ... */
  onDragEvent={(event, start, end) =>
    setEvents((prev) => prev.map((e) => (e.id === event.id ? { ...e, start, end } : e)))
  }
/>
```

**Reject a drop.** Return `false` from `onDragEvent` to refuse the new placement
— the event snaps back to where it started. Use it to forbid overlaps,
out-of-bounds slots, or locked events:

```tsx
onDragEvent={(event, start, end) => {
  if (event.locked || overlapsAnother(event, start, end)) return false;
  setEvents((prev) => prev.map((e) => (e.id === event.id ? { ...e, start, end } : e)));
}}
```

**Declarative limits.** Common rules are built in, so you don't have to check them
in `onDragEvent`. Set `eventOverlap={false}` to reject any drag or resize that
would land an event on top of another. Split move from resize with
`eventStartEditable` / `eventDurationEditable` grid-wide (or `startEditable` /
`durationEditable` per event). Lock a single event in place with
`draggable: false`, keeping it tappable and normal-looking. See the
[drag guide](https://super-calendar.afonsojramos.me/guides/dragging) for details.

**Haptics on grab.** `onDragStart` fires the instant an event is picked up for a
move or resize, before anything is committed. The library stays expo-free, so
bring your own haptics, e.g. [`expo-haptics`](https://docs.expo.dev/versions/latest/sdk/haptics/):

```tsx
import * as Haptics from "expo-haptics";

<Calendar
  /* ... */
  onDragStart={() => {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  }}
/>;
```

**Drag to create.** Pass `onCreateEvent` to sweep out a new event on empty grid
space: **long-press and drag** on native, **click-drag** on web. The handler
receives the snapped `start`/`end` on release (a stationary press yields a
one-step range) — create your own event in response. On native it supersedes
`onLongPressCell` on empty space; on web, dragging empty space creates instead of
scrolling (use the wheel to scroll), matching desktop calendars, and **Escape**
cancels an in-progress sweep before it commits.
On the web, the time-grid preview stays within the visible hours, with its border
inside the column.

```tsx
<Calendar
  /* ... */
  onCreateEvent={(start, end) =>
    setEvents((prev) => [...prev, { id: makeId(), title: "New event", start, end }])
  }
/>
```

`MonthView`, `MultiWeekView`, and `Calendar` in month and multi-week modes also
support `renderCreateGhost` in every renderer. The content receives the full
all-day range with an exclusive end, once per covered row. It uses the
`createGhost` slot and chip dimensions, and requires `onCreateEvent`.

To show a draft in the preview while it is swept, pass a `renderCreateGhost`
component. It receives `start` and `end`, the range `onCreateEvent` would get if
released now, and the calendar clips it to the preview. It needs
`onCreateEvent`, applies to the time grid and `ResourceTimeline` (which adds the
lane's `resource`), and is not used by month or year sweeps.

```tsx
import { Calendar, type CreateGhostArgs } from "@super-calendar/native";
import { format } from "date-fns";
import { Text } from "react-native";

function DraftPreview({ start, end }: CreateGhostArgs) {
  return <Text>{`New event ${format(start, "HH:mm")} - ${format(end, "HH:mm")}`}</Text>;
}

<Calendar mode="week" /* ... */ onCreateEvent={createEvent} renderCreateGhost={DraftPreview} />;
```

**On the month grid.** Both handlers also work in `mode="month"`, on both
renderers. `onCreateEvent` sweeps across day cells to create an **all-day** span
(`start` at midnight of the first day, `end` at midnight after the last), and
`onDragEvent` drops an event bar on another day, shifting both ends by the days
dragged so the **time of day and duration are preserved**. Grab with a
**long-press** on native, a **press-drag** on web. The same locks apply
(`draggable`, `startEditable`, `eventStartEditable`, `eventOverlap`, and
returning `false` to reject); there is no resize on the month grid.

**On the year grid.** The mini months take the same sweep: `onSelectDrag` reports
the ordered inclusive `[start, end]` days as you drag (pair it with
`useDateRange`'s `selectRange`), and `onCreateEvent` reports the all-day range
once on release. `onSelectDrag` works on the month grid too, so a selection
highlight can follow a sweep instead of appearing only on release. The year view
shows dots rather than bars, so it has nothing to pick up: `onDragEvent` is
month-mode only.

```tsx
<Calendar
  mode="month"
  /* ... */
  selectedRange={range ?? undefined}
  onSelectDrag={selectRange}
  onCreateEvent={(start, end) =>
    setEvents((prev) => [...prev, { id: makeId(), title: "New", start, end, allDay: true }])
  }
  onDragEvent={(event, start, end) =>
    setEvents((prev) => prev.map((e) => (e.id === event.id ? { ...e, start, end } : e)))
  }
/>
```

### Recurring events

Give an event a `recurrence` rule and expand it into concrete occurrences for the
range you're showing with `expandRecurringEvents`. The calendar doesn't expand
recurrences itself, so you control the window (and can memoize it):

```tsx
import { Calendar, expandRecurringEvents } from "@super-calendar/native";

const events = [
  // Every weekday standup, 20 occurrences:
  {
    title: "Standup",
    start,
    end,
    recurrence: { freq: "weekly", weekdays: [1, 2, 3, 4, 5], count: 20 },
  },
];

const visible = expandRecurringEvents(events, rangeStart, rangeEnd);
<Calendar /* ... */ events={visible} />;
```

Rules support `freq` (`daily`/`weekly`/`monthly`/`yearly`), `interval`, `count`,
`until`, and `weekdays` (for `weekly`). Each occurrence keeps the original
duration and fields; non-recurring events pass through unchanged.

### Date selection

Date picking lives on `MonthList`, the vertically-scrolling month list. A range's
endpoints get a filled badge (the `selectedBackground` token) and the span gets
a centered rounded "pill" band behind it; today keeps its own badge. `Calendar`
takes the same props in `month` and `year` modes, so an events calendar can carry
a selection too. For ranges, the `useDateRange` hook
owns the state machine: the first press sets the start, the second sets the end
(auto-swapping if earlier), a third press starts over. Tap two days, or
long-press and drag to sweep a range (the list auto-scrolls at the edges, so a
range can span months):

```tsx
import { MonthList, useDateRange } from "@super-calendar/native";

function RangePicker() {
  const [date, setDate] = useState(new Date());
  const { range, onPressDate, selectRange } = useDateRange();

  return (
    <MonthList
      date={date}
      weekStartsOn={1}
      selectedRange={range ?? undefined}
      onPressDay={onPressDate}
      onSelectDrag={selectRange}
      onChangeVisibleMonth={setDate}
    />
  );
}
```

Use `selectedDates` to mark discrete days instead of a range. The band's colour
and height are the `rangeBackground` / `rangeBandHeight` theme tokens; pass
`fillCellOnSelection` to `MonthList` to fill the whole cell edge to edge instead
of the pill.

**In the calendar.** `Calendar` accepts `selectedDates`, `selectedRange`,
`minDate`, `maxDate`, `isDateDisabled`, and `onSelectDrag` in `month` and `year`
modes, so the same model works on a grid that also shows events
(`fillCellOnSelection` applies to the month grid only). On the month grid a sweep starts from empty day space (dragging a chip
moves the event instead); on the year grid any day starts one.

**Disabled days.** `minDate`, `maxDate` and `isDateDisabled` render days dimmed,
ignore taps, and keep them out of any selection (drag included). Hand the same
constraints to `useDateRange` so a blocked day never opens a range:

```tsx
const minDate = useMemo(() => new Date(), []); // no past dates
const { range, onPressDate, selectRange } = useDateRange({ minDate });

<MonthList
  date={date}
  weekStartsOn={1}
  selectedRange={range ?? undefined}
  minDate={minDate}
  isDateDisabled={(d) => d.getDay() === 0} // also block Sundays
  onPressDay={onPressDate}
  onSelectDrag={selectRange}
/>;
```

### Month list

`MonthList` is the continuous, virtualized vertical scroll of months behind the
picker above (a month title then its grid, under a fixed weekday header), sized
per month with no adjacent-month fill. It also renders events: pass `events`,
and optionally a `renderEvent` and a `getEventId`. An events-free picker needs
neither:

```tsx
import { MonthList } from "@super-calendar/native";

<MonthList
  date={new Date()}
  events={events}
  weekStartsOn={1}
  renderEvent={MyEvent}
  getEventId={(event) => event.id}
  onChangeVisibleMonth={setDate}
/>;
```

### Headless month grid

Want your own day-cell markup but not the date maths? `useMonthGrid(month,
options)` returns the weeks, the weekday headers, and per-day state
(`isToday`/`isSelected`/`isInRange`/`isDisabled`/`isCurrentMonth`/…) for you to
render however you like:

```tsx
import { useMonthGrid } from "@super-calendar/native";

const { weeks, weekdays } = useMonthGrid(month, { weekStartsOn: 1, selectedRange: range });
// weekdays -> header cells; weeks[].days -> your own <DayCell />
```

Need it outside React (tests, exports)? Call the pure `buildMonthGrid(month,
options)`; the hook is just a memoized wrapper. `buildMonthWeeks(month,
weekStartsOn)` returns the raw `Date[][]`.

### Time zones

Events lay out from their local wall-clock time. To display them in a specific
IANA zone regardless of the device, run them through `eventsInTimeZone` (or a
single date through `toZonedTime`). It's DST-correct via `Intl`:

```tsx
import { Calendar, eventsInTimeZone } from "@super-calendar/native";

// Render every event at its New York wall-clock time.
<Calendar /* ... */ events={eventsInTimeZone(events, "America/New_York")} />;
```

The returned dates are for display only — they carry the zone's wall clock, not
the original instant, so keep your source events around for editing/saving.
All-day events name calendar days and are not shifted. `Calendar` also takes a
`timeZone` prop that does this for you and reports your own events and real
instants in its callbacks.

### Theming

```tsx
<Calendar
  // ...
  theme={{
    colors: { todayBackground: "#E5484D", nowIndicator: "#E5484D" },
    text: { dayNumber: { fontSize: 24, fontWeight: "800" } },
  }}
/>
```

See `CalendarTheme` for the full set of tokens. Anything you omit falls back to
`defaultTheme`.

For dark mode, pass the built-in `darkTheme` (switch on the system scheme with
`useColorScheme()`):

```tsx
import { Calendar, darkTheme, defaultTheme } from "@super-calendar/native";
import { useColorScheme } from "react-native";

const scheme = useColorScheme();
<Calendar /* ... */ theme={scheme === "dark" ? darkTheme : defaultTheme} />;
```

### Modes

`mode` is one of `month`, `multiweek`, `week`, `day`, `3days`, `custom`, `year`, or `schedule`. For
`custom`, set `numberOfDays` (e.g. `mode="custom" numberOfDays={5}` for a
work-week). Day/3-day/custom views page by their column count; `week` pages by
the calendar week. `schedule` is a vertical, day-grouped agenda list of the
events you pass (no time grid).

### Multi-week view

Set `mode="multiweek" numberOfWeeks={3}` on `Calendar` in React DOM, Solid, or
native to show three stacked full weeks without hour slots. The first week
contains `date` and starts on `weekStartsOn` (Sunday by default). The default is
two weeks. Previous/next moves by that many calendar weeks; hidden weekdays
shorten the rows without changing the step. Existing `custom` views stay hourly.

Use `MultiWeekView` for one standalone window, with the month view's event bars,
overflow, selection, drag interactions, and styling. Custom event renderers
receive `mode: "multiweek"`. `Calendar` expands recurrence; standalone views take
expanded events. Rows scroll vertically in a short container. Large counts
materialize more rows, so this is not an infinite calendar. Invalid counts or
dates throw `RangeError`; `numberOfWeeks` must be a positive safe integer whose
span fits JavaScript's date range.

The pure `buildMultiWeekGrid` in `@super-calendar/core/vanilla` returns rows,
weekday headers, the full `period`, and the chronological `visibleRange` after
hidden weekdays, with exclusive end dates. It preserves month-grid day state
without a month-membership flag.

In the multi-week web grid, a quick touch swipe scrolls. Hold a day or event for
400 ms, then drag to create or move. Mouse input starts immediately. Cancelling
the pointer or changing the displayed window cancels the hold or drag.

Keep `events` stable during unrelated UI updates. With recurrence or `timeZone`,
replacing the array rebuilds displayed events and cancels a held web move. See
[keep event data stable](https://super-calendar.afonsojramos.me/guides/events#keep-event-data-stable).

### Month view

A single-day event shows as a chip in its day; a multi-day event draws as one
continuous bar spanning the days it covers (squared off and continued on the next
row when it crosses a week edge), so a trip reads as a single block. Each week row
stacks events into lanes and shows as many as the cell height allows, collapsing
the rest of a day into a `+N more` label (tap it via `onPressMore`). The fit is
measured at runtime, so taller grids (fewer week rows, larger screens) show more.

```tsx
<Calendar mode="month" /* ... */ />          // auto-fit (default)
<Calendar mode="month" maxVisibleEventCount={3} /* ... */ /> // fixed cap
```

Pass `maxVisibleEventCount` for a fixed cap instead — recommended when you pass a
custom `renderEvent`, since auto-fit assumes the built-in chip height. Customize
the overflow text with `moreLabel` (e.g. `"+{moreCount}"`).

### Localization

Pass a date-fns [`Locale`](https://date-fns.org/docs/I18n) to localize weekday and
date labels:

```tsx
import { fr } from "date-fns/locale";

<Calendar /* ... */ locale={fr} weekStartsOn={1} />;
```

`locale` formats dates only. Screen-reader labels also add words such as
"today", "selected", "3 events" and "09:00 to 10:00", draggable events offer
actions such as "Move 15 minutes later", and the time grid shows "all-day" beside
the lane. Pass `labels` to translate them. Keys you omit fall back to English
(`defaultCalendarLabels`):

```tsx
import { pl } from "date-fns/locale";

const labels = {
  today: "dzisiaj",
  selected: "wybrany",
  unavailable: "niedostępny",
  hasEvents: "ma wydarzenia",
  eventCount: (count: number) => `wydarzenia: ${count}`,
  moreEvents: (count: number) => `jeszcze ${count}`,
  allDay: "cały dzień",
  allDayEvent: "cały dzień",
  timeRange: (start: string, end: string) => `${start}–${end}`,
  close: "Zamknij",
};

<Calendar /* ... */ locale={pl} labels={labels} />;
```

`MonthView`, `MonthPager`, `MonthList`, `TimeGrid`, `YearView` and the native
`ResourceTimeline` take the same `labels` prop. The
[accessibility guide](https://super-calendar.afonsojramos.me/guides/accessibility#translating-the-labels)
lists every key. Define the object outside the render, or memoize it, so the
views do not re-render on every pass.

Pass `isRTL` to lay every view out right to left on all three renderers. Days,
weekday headers and year months run right to left, the hour gutter and week
number sit on the right, and drags, edge paging and arrow keys follow the screen.
On native, a right swipe pages to the next period without `I18nManager`. On the
web, each view root gets `dir="rtl"`. See
[right-to-left layout](https://super-calendar.afonsojramos.me/guides/views#right-to-left-layout).

```tsx
<Calendar /* ... */ isRTL locale={ar} weekStartsOn={6} />
```

### Week/day grid options

```tsx
<Calendar
  mode="week"
  // ...
  minHour={7} // window the grid to 07:00–21:00
  maxHour={21}
  ampm // 12-hour hour labels ("7 AM")
  onPressCell={(date) => createEventAt(date)} // tap empty space -> date+time
/>
```

- `minHour` / `maxHour` clamp the visible hours (defaults `0` / `24`); events and
  the now-line outside the window are hidden, and the initial scroll is adjusted.
- `ampm` switches hour labels to 12-hour AM/PM (default 24h).
- `onPressCell(date)` fires when empty grid space is tapped, with the date+time
  under the touch — handy for "create event". (Event taps still go to `onPressEvent`.)
  In `month` mode it fires for a day cell too, with that day at midnight, so one
  handler covers every view; `onPressDay` still fires alongside it for drill-down.
- **Long-press** mirrors every tap: `onLongPressEvent(event)`, `onLongPressCell(date)`
  (week/day), and `onLongPressDay(date)` (month). All optional.
- **All-day events** render as one bar across their covered visible dates in a
  lane above the time grid, with overlapping bars on separate rows (and as chips or
  spanning bars in month cells), excluded from the timed columns. Mark an event `allDay: true`, or it's
  inferred when it spans whole days (midnight-to-midnight). `renderEvent` receives
  `isAllDay` so you can style the chip. The lane is hidden when there are none.
- `freeSwipe` (default `false`) controls paging: by default one day/week/month
  moves per swipe; set it to allow a fling to carry across several pages (still
  snapping to a page boundary). Applies to all modes.

### Business hours

Pass `businessHours` to tint the closed hours on the week/day grid. It's a
function of the day, so open hours can vary (and weekends can read as closed) —
return `{ start, end }` (hours, fractions allowed) to shade outside that range,
or `null` to shade the whole day. The tint colour is the theme's
`outsideHoursBackground`.

```tsx
<Calendar
  /* ... */
  businessHours={(date) => {
    const weekday = date.getDay();
    if (weekday === 0 || weekday === 6) return null; // weekends closed
    return { start: 9, end: 17 };
  }}
/>
```

### Web

The calendar runs on [react-native-web](https://necolas.github.io/react-native-web/);
its dependencies (`@legendapp/list` 3.7.1 or later, Reanimated and Gesture
Handler) all support web. Add the web peers to your app:

```sh
npx expo install react-dom react-native-web @expo/metro-runtime
```

All modes render and navigate. Two touch gestures are remapped for web:
horizontal swipe paging becomes **←** / **→** arrow-key paging (previous / next
page), and pinch-to-zoom on the week/day grid becomes **Ctrl/Cmd + scroll**. The
runnable [`example/`](./example) builds with `expo start --web`.

If a `renderEvent` wraps events in a portaling overlay (a context menu, popover,
etc.) from a UI library, portal it into your app's React root, not
`document.body`. react-native-web registers React's event delegation on the root
element (`#root` under Expo), so an overlay mounted outside it renders correctly
but its click handlers never fire. Most libraries take a `container` prop for
this; the example's context menu portals into `#root` for exactly this reason.

## Components

`<Calendar>` is the batteries-included entry point. The building blocks it wraps
are also exported for advanced layouts:

| Export             | Description                                                     |
| ------------------ | --------------------------------------------------------------- |
| `Calendar`         | Top-level component; switches between month/week/day.           |
| `MultiWeekView`    | Consecutive full week rows with event bars and no hourly slots. |
| `MonthView`        | A single month grid.                                            |
| `MonthPager`       | Horizontally-paged, virtualized months.                         |
| `MonthList`        | Vertically-scrolling, continuous list of months.                |
| `TimeGrid`         | Paged, pinch-zoomable week/day time-grid.                       |
| `DefaultEvent`     | The built-in event renderer.                                    |
| `useDateRange`     | Range-selection state machine for the month view.               |
| `useMonthGrid`     | Headless grid data (weeks + per-day state) for custom UIs.      |
| `useCalendarTheme` | Read the active theme inside a custom renderer.                 |

## Notes & limitations

- **Multi-day events** are supported: pass one event and it appears on every day
  it spans. On the week/day grid each timed event shows a clipped segment per day (so a
  23:00→01:00 event renders 23:00–24:00, then 00:00–01:00), and `renderEvent`
  receives `continuesBefore`/`continuesAfter` so you can draw continuation hints.
  All-day events (an explicit `allDay` flag or a midnight-to-midnight span) render
  once as a spanning bar in a dedicated lane above the time grid. Their
  continuation hints describe clipping at the visible range edges.
- **`weekStartsOn` defaults to `0` (Sunday).** Pass `1` for Monday-first.
- **Controlled `date`.** The calendar is controlled: echo `onChangeDate` back
  into the `date` prop, or paging and the "today" realign won't track.
- **External `cellHeight`.** If you own `cellHeight`, drive zoom through the
  pinch gesture. Programmatic writes outside a pinch won't propagate to
  off-screen pages until the next gesture settles.
- **Stable props.** Pass stable `renderEvent`/`getEventId`/`on*` references
  (module scope or `useCallback`) so the memoized inner views can skip renders.

## Example app

A runnable Expo demo lives in [`example/`](./example) — month/week/day modes, a
multi-day event, drill-into-day on tap, and one-page paging.

```sh
cd example
pnpm install
pnpm expo run:ios   # or: pnpm expo run:android
```

It consumes the library straight from `../src` (via the example's
`metro.config.js`), so edits to the package hot-reload into the demo. A custom
dev build is required (Reanimated worklets aren't available in Expo Go).

## License

MIT
