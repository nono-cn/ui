# Timeline

## Purpose

A list of events in order, like the steps of an order or an activity feed, each with a marker on a line, a label, a date and a description, that marks the events before and after the current one, in a column or a row, in the colors and sizes of the theme, with one tab stop and arrow keys between events.

## Requirements

### Requirement: Common

Every timeline MUST render its events in a list, each one a focusable item with a rail, which holds its marker and the line to the next event, beside its content. The markers and lines MUST be hidden from screen readers. The last event MUST have no line and no space after its content.

#### Scenario: every timeline

- **WHEN** the timeline renders, whatever its props
- **THEN** it is announced as a list (`role="list"`), each event a list item (`role="listitem"`)
- **AND** each event is a box with rounded corners and no outline, and keyboard focus shows a ring in the text tone around it (`rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-(--timeline-color-text)/30`)
- **AND** only one event is in the tab order (`tabindex="0"`), the others are not (`tabindex="-1"`), and the first and last are marked so (`data-first`, `data-last`)
- **AND** each rail lays its marker and its line out along the timeline (`flex shrink-0 items-center`)
- **AND** each marker is a circle whose background and ring change smoothly, unless the user prefers reduced motion (`rounded-full transition-[background-color,box-shadow] motion-reduce:transition-none`), hidden from screen readers (`aria-hidden="true"`)
- **AND** each line fills the space to the next marker with rounded ends, its color changing smoothly (`flex-1 rounded-full transition-colors`), hidden from screen readers (`aria-hidden="true"`)
- **AND** each content stacks its texts with a small gap (`flex min-w-0 flex-1 flex-col gap-0.5`)

### Requirement: Items

The timeline MUST render one event for each of its `items`, in order, with the item's `label`, `date`, `description` and `icon`, and no node for the ones it does not have. The label MUST name its event, and the date and description MUST describe it. The `date`, a Date, a timestamp or a date string, MUST show as a `time` formatted for the locale, and a string that is not a date MUST show as it is. An item's `status` MUST mark its event as complete, current or upcoming.

#### Scenario: with items label

- **WHEN** the items have a `label`
- **THEN** each label shows first in the content, in medium weight and the text color (`font-medium text-foreground`)
- **AND** it names its event (`aria-labelledby`)

#### Scenario: with items description

- **WHEN** the items have a `description`
- **THEN** each description shows muted, below the label (`text-muted-foreground`)
- **AND** it describes its event (`aria-describedby`)

#### Scenario: with items date

- **WHEN** the items have a `date`, like `2026-03-02T09:00:00Z`
- **THEN** each date shows between the label and the description as a `time`, muted, with figures of the same width (`text-muted-foreground tabular-nums`)
- **AND** it shows the numeric date of the locale, 3/2/2026, and its `datetime` is the moment in ISO 8601 (`2026-03-02T09:00:00.000Z`)
- **AND** it describes its event (`aria-describedby`)

#### Scenario: with items date not a date

- **WHEN** the items have a `date` that is not a date, like `Soon`
- **THEN** each date shows the text as it is, in a `time` without `datetime`

#### Scenario: with items icon

- **WHEN** the items have an `icon`
- **THEN** each marker is as big as the rail is wide, with the icon at half its size in its center (`size-(--timeline-box)`, `size-1/2`)
- **AND** without a status, the marker is the color at 10% with the icon in the text tone (`bg-(--timeline-color)/10 text-(--timeline-color-text)`)
- **AND** the icon is hidden from screen readers (`aria-hidden="true"`)

#### Scenario: with items status

- **WHEN** the items have a `status`, `complete`, `current` and `upcoming`, without `value`
- **THEN** each event and its nodes are marked with it (`data-complete`, `data-current`, `data-upcoming`)
- **AND** the complete and current markers are filled with the color (`bg-(--timeline-color)`), the current one with a ring of the color at 20% (`ring-4 ring-(--timeline-color)/20`), and the upcoming one is a dot in the border color (`bg-border`)
- **AND** the line after a complete event is in the color (`bg-(--timeline-color)`), and the others in the border color (`bg-border`)
- **AND** the current event is announced as the current step (`aria-current="step"`) and holds the tab stop

#### Scenario: with items empty

- **WHEN** `items` is empty or not given
- **THEN** the list renders without events

### Requirement: Value

The timeline MUST take `value` as the value of its current event: the events before it MUST be complete and the ones after it upcoming. Without `value`, or with one no item has, the events MUST have no status, unless their item gives one. An item's own `status` MUST win over the one `value` gives. Markers MUST be small dots, and with an icon as big as the rail is wide.

#### Scenario: with value

- **WHEN** `value` is the value of the second of three items
- **THEN** the first event is complete, the second current and the third upcoming, and marked so (`data-complete`, `data-current`, `data-upcoming`)
- **AND** the complete marker is a dot filled with the color (`size-(--timeline-dot) bg-(--timeline-color)`), centered on the first line of the content (`my-[calc((var(--timeline-box)-var(--timeline-dot))/2)]`)
- **AND** the current marker is filled like the complete one, with a ring of the color at 20% (`ring-4 ring-(--timeline-color)/20`)
- **AND** the upcoming marker is a dot in the border color (`bg-border`)
- **AND** the line after the complete event is in the color (`bg-(--timeline-color)`), and the line after the current event in the border color (`bg-border`)
- **AND** the current event is announced as the current step (`aria-current="step"`) and holds the tab stop (`tabindex="0"`)

#### Scenario: with value unknown

- **WHEN** `value` is not given, or no item has it, like `lost`
- **THEN** the events have no status: no `data-complete`, `data-current`, `data-upcoming` or `aria-current`
- **AND** every marker is a dot in the color (`bg-(--timeline-color)`) and every line is in the border color (`bg-border`)
- **AND** the first event holds the tab stop

#### Scenario: with value and items icon

- **WHEN** `value` is the value of the second of three items with an `icon`
- **THEN** the complete and current markers are filled with the color, with the icon in its foreground (`bg-(--timeline-color) text-(--timeline-color-foreground)`), and the current one has a ring
- **AND** the upcoming marker is on the page background, with a border and a muted icon (`border border-border bg-background text-muted-foreground`)

#### Scenario: with value and items status

- **WHEN** `value` is the value of the second of three items, and the third has `status` `complete`
- **THEN** the first event is complete and the second current, and the third is complete, not upcoming

### Requirement: Reverse

When `reverse` is true, the timeline MUST run its progress from the last event to the first: the events after the current one MUST be complete and the ones before it upcoming, and the line after the current event MUST be in the color. It is false by default.

#### Scenario: with reverse

- **WHEN** `reverse` is true and `value` is the value of the second of three items
- **THEN** the first event is upcoming, the second current and the third complete
- **AND** the line after the current event is in the color (`bg-(--timeline-color)`), and the line after the upcoming one in the border color (`bg-border`)

### Requirement: DateOptions

The timeline MUST format the date of each item with `dateOptions`, which takes any `Intl.DateTimeFormat` option and `locale`, and with the numeric date of the locale without it. `dateOptions` MUST NOT change the `datetime` of the dates.

#### Scenario: with dateOptions

- **WHEN** `dateOptions` is `{ dateStyle: 'long' }` and the first item's `date` is `2026-03-02T09:00:00Z`
- **THEN** its date shows March 2, 2026, in the time zone of the browser (UTC in the test browser)
- **AND** its `datetime` is still `2026-03-02T09:00:00.000Z`

### Requirement: Orientation

The timeline MUST lay its events out after `orientation`: `vertical` in a column, with the line running down, or `horizontal` in a row as wide as its container, with the line running across, vertical by default. An unknown orientation MUST fall back to vertical. The arrow keys MUST follow it.

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical` or not given
- **THEN** the events are in a column (`flex flex-col`), each a row with its rail before its content (`flex flex-row`), and marked as vertical (`data-orientation="vertical"`)
- **AND** each rail is as wide as a marker with an icon, and runs down (`w-(--timeline-box) flex-col`), its line thin and at least a little long, with a small gap to each marker (`my-1 min-h-4 w-0.5`)
- **AND** each content starts with its first line centered on the marker (`pt-[max(0px,calc((var(--timeline-box)-1lh)/2))]`), with space below it, except the last one (`pb-6`)

#### Scenario: with orientation horizontal

- **WHEN** `orientation` is `horizontal`
- **THEN** the events are in a row as wide as the container (`w-full flex flex-row`), each taking an equal part of it, with its rail above its content (`flex flex-1 flex-col`), and marked as horizontal (`data-orientation="horizontal"`)
- **AND** each rail is as tall as a marker with an icon, and runs across (`h-(--timeline-box) flex-row`), its line thin and at least a little long, with a small gap to each marker (`mx-1 min-w-4 h-0.5`)
- **AND** each content has space after it, except the last one (`pe-4`)

#### Scenario: with orientation unknown

- **WHEN** `orientation` is not an orientation, like `diagonal`
- **THEN** it looks like vertical

### Requirement: Align

The timeline MUST place the content of each event after `align`: on the `start` side of the line, on the `end` side, or `alternate` from one event to the next, starting on the start side, start by default. With `alternate`, each event MUST have an opposite node on the other side of the line, so the line sits in the middle. An unknown align MUST fall back to start.

#### Scenario: with align start

- **WHEN** `align` is `start` or not given
- **THEN** each content is after the line, aligned to the start

#### Scenario: with align end

- **WHEN** `align` is `end`
- **THEN** each content is before the line (`flex-row-reverse`), aligned to the end (`items-end text-end`)

#### Scenario: with align alternate

- **WHEN** `align` is `alternate`
- **THEN** each event has an opposite node, an empty content on the other side of the line, with the same padding (`flex min-w-0 flex-1 flex-col gap-0.5`)
- **AND** the first and third contents are after the line, with the opposite before it aligned to the end (`items-end text-end`)
- **AND** the second content is before the line, aligned to the end (`flex-row-reverse`, `items-end text-end`), with the opposite after it

#### Scenario: with align unknown

- **WHEN** `align` is not a side, like `middle`
- **THEN** it looks like start

#### Scenario: with align end and orientation horizontal

- **WHEN** `align` is `end` and `orientation` is `horizontal`
- **THEN** each content is above the line (`flex-col-reverse`), pushed against it (`justify-end`)

#### Scenario: with align alternate and orientation horizontal

- **WHEN** `align` is `alternate` and `orientation` is `horizontal`
- **THEN** the events are columns of equal width that share three rows (`grid auto-cols-fr grid-flow-col grid-rows-[auto_auto_auto]`, `row-span-3 grid grid-rows-subgrid`), so every rail is on the middle row (`row-start-2`)
- **AND** the first and third contents are below the line (`row-start-3`), with the opposite above it (`row-start-1 justify-end`)
- **AND** the second content is above the line (`row-start-1 justify-end`), with the opposite below it (`row-start-3`)

### Requirement: Feed

When `feed` is true, the timeline MUST be announced as a feed of articles, each with its position and the count.

#### Scenario: with feed

- **WHEN** `feed` is true
- **THEN** it is announced as a feed (`role="feed"`), each event an article (`role="article"`)
- **AND** each article has its position and the count (`aria-posinset`, `aria-setsize`)

### Requirement: Busy

When `busy` is true, a feed MUST be announced as busy, so screen readers wait for its new articles.

#### Scenario: with busy

- **WHEN** `busy` and `feed` are true
- **THEN** the feed is announced and marked as busy (`aria-busy="true"`, `data-busy`)

### Requirement: Color

The timeline MUST take its color, used for the markers, the lines between complete events and focus, from the token named by `color`, primary by default, and set it on its root as `--timeline-color` (the fill `--<color>`), `--timeline-color-foreground` (`--<color>-foreground`) and `--timeline-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** `--timeline-color`, `--timeline-color-foreground` and `--timeline-color-text` are `--primary`, `--primary-foreground` and `--primary-text`

#### Scenario: with color neutral

- **WHEN** `color` is `neutral`
- **THEN** it uses the `--neutral` tokens

#### Scenario: with color info

- **WHEN** `color` is `info`
- **THEN** it uses the `--info` tokens

#### Scenario: with color success

- **WHEN** `color` is `success`
- **THEN** it uses the `--success` tokens

#### Scenario: with color warning

- **WHEN** `color` is `warning`
- **THEN** it uses the `--warning` tokens

#### Scenario: with color error

- **WHEN** `color` is `error`
- **THEN** it uses the `--error` tokens

#### Scenario: with color custom token

- **WHEN** `color` names a token of the user's own, like `custom`
- **THEN** it uses `--custom`, `--custom-foreground` and `--custom-text`
- **AND** where the theme does not define `--custom`, it is primary

#### Scenario: with color not a token

- **WHEN** `color` is a CSS color, like `#db2777`
- **THEN** it is primary

### Requirement: Size

The timeline MUST set the size of its markers, the width of its rail, the gap between rail and content, the text of its contents, dates and descriptions, and the space between events after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. It MUST set the size of a marker with an icon and of the rail as `--timeline-box`, and of a dot as `--timeline-dot`. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it has the smallest markers and gap, extra small text, and the least space between events (`[--timeline-box:--spacing(6)] [--timeline-dot:--spacing(2)]`, `gap-2`, `text-xs` with a `text-xs` date and description, `pb-4`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it has small markers and gap, small text, and little space between events (`[--timeline-box:--spacing(7)] [--timeline-dot:--spacing(2.5)]`, `gap-2.5`, `text-sm` with a `text-xs` date and description, `pb-5`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it has medium markers and gap, small text, and medium space between events (`[--timeline-box:--spacing(8)] [--timeline-dot:--spacing(3)]`, `gap-3`, `text-sm` with a `text-xs` date and a `text-sm` description, `pb-6`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it has large markers and gap, base text, and large space between events (`[--timeline-box:--spacing(10)] [--timeline-dot:--spacing(3.5)]`, `gap-3.5`, `text-base` with a `text-sm` date and description, `pb-7`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it has the largest markers and gap, base text, and the most space between events (`[--timeline-box:--spacing(12)] [--timeline-dot:--spacing(4)]`, `gap-4`, `text-base` with a `text-sm` date and a `text-base` description, `pb-8`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Slots

The `marker`, `label`, `date` and `description` slots MUST render in each event in place of its icon, `label`, formatted date and `description`. The marker MUST take the size of a marker with an icon with the `marker` slot. The label and description nodes MUST render when either the slot or the item's text is given, and the date node only when the item has a `date`. The `content` slot MUST render in each content after the description, and the `opposite` slot on the other side of the line, which MUST then sit in the middle.

#### Scenario: with marker slot

- **WHEN** the marker slot is given, with or without the item's `icon`
- **THEN** its content shows in each marker, as big as the rail is wide (`size-(--timeline-box)`)

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without the item's `label`
- **THEN** its content shows in each label, in place of its text, and names the event

#### Scenario: with date slot

- **WHEN** the date slot is given and the items have a `date`
- **THEN** its content shows in each `time`, in place of the formatted date, which keeps its `datetime`

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without the item's `description`
- **THEN** its content shows in each description, in place of its text, and describes the event

#### Scenario: with content slot

- **WHEN** the content slot is given
- **THEN** its content shows in each content, after the description

#### Scenario: with opposite slot

- **WHEN** the opposite slot is given, with `align` `start`
- **THEN** its content shows in an opposite node before the line of each event, aligned to the end (`items-end text-end`), as with `alternate`

### Requirement: Slot props

Every slot MUST receive the context of its event: its `item`, its `index`, its `status`, from the item or from `value`, or `undefined` without both, and whether it is the `last` one. The `date` slot MUST also receive `formatted`, the date as it would show.

#### Scenario: context of each event

- **WHEN** a slot renders in a timeline whose `value` is the second of three items
- **THEN** it receives `status` `complete`, `current` and `upcoming` for the three events, and `last` true only for the third

#### Scenario: date slot receives the formatted date

- **WHEN** the date slot is given, with `dateOptions` `{ dateStyle: 'long' }`, and the last item's `date` is `2026-03-04T08:15:00Z`
- **THEN** it receives `formatted` March 4, 2026 for that event

### Requirement: Expose

The timeline MUST expose `focus`, which moves focus to the event with that value, or to the one that holds the tab stop without one.

#### Scenario: expose focuses an event

- **WHEN** `focus` is called with the value of the third event
- **THEN** focus is on the third event

### Requirement: Keyboard

The timeline MUST be a single tab stop, on the current event, or on the first one without one. The arrow keys of its orientation, Up and Down in a column and Left and Right in a row, following the direction of the text, MUST move focus to the next or previous event, and wrap at the ends unless `loop` is false. Home and End MUST move to the first and last event. Links and buttons inside an event MUST stay in the tab order. In a feed, Page Down and Page Up MUST move between articles from inside one.

#### Scenario: arrow keys wrap

- **WHEN** focus is on the last event and the user presses the down arrow
- **THEN** focus is on the first event

#### Scenario: arrow keys stop at the ends

- **WHEN** `loop` is false, focus is on the last event and the user presses the down arrow
- **THEN** focus stays on the last event
