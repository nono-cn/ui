# MeterGroup

## Purpose

A known total split into parts, like storage used by kind of file, drawn as one bar of colored segments that screen readers hear as a single meter of the sum, with a legend that names each part and its share, in the colors and sizes of the theme.

## Requirements

### Requirement: Common

Every meter group MUST render a meter of the sum of its items, from 0 to `max`, whose track holds the segments, and MUST mark its orientation on its root.

#### Scenario: every meter group

- **WHEN** the meter group renders, whatever its props
- **THEN** its root is a `div` laid out as a flex box, marked with its orientation (`flex`, `data-orientation`)
- **AND** it holds a meter (`role="meter"`), whose parts are a little apart (`gap-1.5`)
- **AND** the meter's track is a pill in the input color that clips its segments (`relative flex overflow-hidden rounded-full bg-input`)

### Requirement: Items

The meter group MUST draw one segment in the track for each of its `items` whose `value` is above 0, in order, each as long as its share of `max`, and when the items add up to more than `max`, as long as its share of their sum, so together they fill the track. A `value` below 0 or not a finite number MUST count as 0. The legend MUST list every item, in order, with a dot or its `icon`, its `label` when it has one, and its value as a percentage of `max`, capped at 100%. An empty or missing `items` MUST render an empty track and an empty legend.

#### Scenario: with items

- **WHEN** `items` are `Photos` 40, `Videos` 20 and `Music` 10
- **THEN** the track holds three `span` segments, 40%, 20% and 10% long, each filled with its color, as tall as the track, whose length changes smoothly unless motion is reduced (`h-full bg-(--meter-group-color) transition-[width] duration-300 ease-out motion-reduce:transition-none`)
- **AND** the legend has one `li` per item, a row of its parts a little apart (`flex min-w-0 items-center gap-1.5`)
- **AND** each item starts with a box in its text tone (`inline-flex shrink-0 items-center justify-center text-(--meter-group-color-text)`) that holds a dot in its color, half the box's size (`size-1/2 rounded-full bg-(--meter-group-color)`)
- **AND** then its label in the foreground color (`min-w-0 text-foreground`)
- **AND** then its value, 40%, 20% and 10%, muted with even digits (`text-muted-foreground tabular-nums`), in a box that does not shrink (`inline-flex shrink-0 items-center`)

#### Scenario: with items without label

- **WHEN** the items have no `label`
- **THEN** each legend item has no label node, only its dot and its value

#### Scenario: with items icon

- **WHEN** the first item has an `icon`
- **THEN** its icon fills the box in place of the dot (`size-full`), hidden from screen readers (`aria-hidden="true"`)
- **AND** the items without one keep their dot

#### Scenario: with items color

- **WHEN** the first item's `color` is `warning`
- **THEN** its segment and its legend item set `--meter-group-color` to `--warning`, and its `--meter-group-color-foreground` and `--meter-group-color-text`
- **AND** the others keep the meter group's color

#### Scenario: with items value zero

- **WHEN** an item's `value` is 0
- **THEN** it has no segment
- **AND** it stays in the legend, with 0%

#### Scenario: with items value invalid

- **WHEN** an item's `value` is below 0, like -20, or not a number
- **THEN** it counts as 0: it has no segment, shows 0% in the legend, and adds nothing to the sum

#### Scenario: with items over max

- **WHEN** `items` are 70 and 50, adding up to 120 of 100
- **THEN** the segments are 58.3333% and 41.6667% long, their shares of 120, and fill the track
- **AND** the legend shows 70% and 50%, each of `max`
- **AND** the meter's value is kept at 100 (`aria-valuenow="100"`)

#### Scenario: with items empty

- **WHEN** `items` is empty or not given
- **THEN** the track has no segments and the legend has no items
- **AND** the meter's value is 0 (`aria-valuenow="0"`)

### Requirement: Max

The meter group MUST measure its items and their sum against `max`, 100 by default, and show every percentage as a share of it. With a `max` of 0 or less, every percentage MUST be 0%, and the segments MUST share the track by their share of the sum.

#### Scenario: with max

- **WHEN** `max` is 200 and the items are 40, 20 and 10
- **THEN** the segments are 20%, 10% and 5% long
- **AND** the legend shows 20%, 10% and 5%, and the total 35%
- **AND** the meter goes up to 200 (`aria-valuemax="200"`)

#### Scenario: with max zero

- **WHEN** `max` is 0
- **THEN** the total and the legend show 0%
- **AND** the segments share the track by their share of the sum, 57.1429%, 28.5714% and 14.2857%

### Requirement: Locale

The meter group MUST format the total and the legend values as percentages in `locale`, a BCP 47 tag, or in the locale of the app without one.

#### Scenario: with locale

- **WHEN** `locale` is `de-DE`
- **THEN** the total shows 70 %, with the German space before the sign, and so does what the meter announces (`aria-valuetext`)

### Requirement: Label

The meter group MUST show `label` above the track, at the start of the meter, naming the meter. An empty or missing `label` MUST render no label.

#### Scenario: with label

- **WHEN** `label` is `Storage`
- **THEN** a `span` shows Storage, truncated to one line, medium weight in the foreground color (`min-w-0 truncate font-medium text-foreground`)
- **AND** it names the meter (`aria-labelledby`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no label and the meter has no name

### Requirement: ShowValue

When `showValue` is true, the meter group MUST show the sum of its items as a percentage of `max`, at the end of the line of the label, hidden from screen readers, which hear it from the meter. It is false by default.

#### Scenario: with showValue

- **WHEN** `showValue` is true and the items add up to 70
- **THEN** a `span` shows 70%, muted with even digits, at the end of the second column (`text-muted-foreground tabular-nums col-start-2 text-end`)
- **AND** it is hidden from screen readers (`aria-hidden="true"`)

### Requirement: Legend

The meter group MUST lay its legend out after `legend`: `list` stacks the items with their values at the end, `inline` wraps them in a row with their values right after their labels, and `none` renders no legend, list by default. An unknown legend MUST fall back to list. A vertical meter group MUST use list for inline.

#### Scenario: with legend list

- **WHEN** `legend` is `list` or not given
- **THEN** the legend is a `ul` column, its items a little apart (`flex min-w-0 flex-col gap-1`)
- **AND** each value is pushed to the end of its item, apart from the label (`ms-auto ps-2`)

#### Scenario: with legend inline

- **WHEN** `legend` is `inline`
- **THEN** the legend is a row that wraps, its items apart (`flex-wrap gap-x-4 gap-y-1`)
- **AND** each value follows its label

#### Scenario: with legend none

- **WHEN** `legend` is `none`
- **THEN** there is no legend

#### Scenario: with legend unknown

- **WHEN** `legend` is not a legend, like `table`
- **THEN** it looks like list

#### Scenario: with legend inline and orientation vertical

- **WHEN** `legend` is `inline` and `orientation` is `vertical`
- **THEN** it looks like list

### Requirement: Separated

When `separated` is true, the meter group MUST draw a thin line in the page background between neighboring segments. It is false by default.

#### Scenario: with separated

- **WHEN** `separated` is true
- **THEN** every segment but the first has a border in the background color at its start (`not-first:border-s-2 border-background`)

#### Scenario: with separated and orientation vertical

- **WHEN** `separated` is true and `orientation` is `vertical`
- **THEN** every segment but the first has the border at its bottom, toward the segment below (`not-first:border-b-2`)

### Requirement: Color

The meter group MUST take the color of the items without their own `color` from the token named by `color`, primary by default, and set it on its root, on each segment and on each legend item as `--meter-group-color` (the fill `--<color>`), `--meter-group-color-foreground` (`--<color>-foreground`) and `--meter-group-color-text` (`--<color>-text`). An item's `color` MUST win over it. A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** `--meter-group-color`, `--meter-group-color-foreground` and `--meter-group-color-text` are `--primary`, `--primary-foreground` and `--primary-text`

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

#### Scenario: with color and items color

- **WHEN** `color` is `success` and the first item's `color` is `warning`
- **THEN** the first item's segment and legend item use the `--warning` tokens, and the second's the `--success` tokens

### Requirement: Size

The meter group MUST set the thickness of its track, the text of its label, value and legend, and the box of each item's dot or icon after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it has the thinnest track and extra small text, with the smallest boxes (`h-1`, `text-xs`, `size-3`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it has a thin track and extra small text, with small boxes (`h-1.5`, `text-xs`, `size-3.5`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it has a medium track and small text, with medium boxes (`h-2`, `text-sm`, `size-4`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it has a thick track and small text, with large boxes (`h-3`, `text-sm`, `size-4.5`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it has the thickest track and base text, with the largest boxes (`h-4`, `text-base`, `size-5`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

#### Scenario: with size xs and orientation vertical

- **WHEN** `size` is `xs` and `orientation` is `vertical`
- **THEN** its track is the thinnest, in width (`w-1`)

#### Scenario: with size sm and orientation vertical

- **WHEN** `size` is `sm` and `orientation` is `vertical`
- **THEN** its track is thin, in width (`w-1.5`)

#### Scenario: with size md and orientation vertical

- **WHEN** `size` is `md` and `orientation` is `vertical`
- **THEN** its track is medium, in width (`w-2`)

#### Scenario: with size lg and orientation vertical

- **WHEN** `size` is `lg` and `orientation` is `vertical`
- **THEN** its track is thick, in width (`w-3`)

#### Scenario: with size xl and orientation vertical

- **WHEN** `size` is `xl` and `orientation` is `vertical`
- **THEN** its track is the thickest, in width (`w-4`)

### Requirement: Orientation

The meter group MUST lay itself out after `orientation`: `horizontal`, a full-width bar with the label and the value above it and the legend below, or `vertical`, a full-height bar that fills from the bottom with the label and the value above it and the legend beside it, horizontal by default. An unknown orientation MUST fall back to horizontal.

#### Scenario: with orientation horizontal

- **WHEN** `orientation` is `horizontal` or not given
- **THEN** the root is a full-width column, its meter and legend apart (`w-full flex-col gap-3`, `data-orientation="horizontal"`)
- **AND** the meter is a full-width grid with the label in the first column and the value in the second (`grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2`)
- **AND** the track spans both columns, full width, and does not shrink (`col-span-2 w-full flex-row shrink-0`)
- **AND** the segments fill it from the start, by width (`h-full transition-[width]`)

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical`
- **THEN** the root is a full-height row, its meter and legend further apart (`h-full flex-row gap-4`, `data-orientation="vertical"`)
- **AND** the meter is a full-height column, centered (`flex h-full flex-col items-center`), with the value under the label, not pushed to the end
- **AND** the track takes the height left and fills from the bottom (`min-h-0 flex-1 flex-col-reverse`)
- **AND** the segments fill it by height, as wide as the track (`w-full transition-[height]`)

#### Scenario: with orientation unknown

- **WHEN** `orientation` is not an orientation, like `diagonal`
- **THEN** it looks like horizontal

### Requirement: Slots

The `label` and `value` slots MUST render in place of the label's text and the total, in the same node, and that node MUST render when either the slot or its prop (`label`, `showValue`) is given. The `item` slot MUST render in each legend item in place of its whole content. The `item-leading`, `item-label` and `item-trailing` slots MUST render in each legend item in place of its dot or icon, its label and its value, inside the same box, and the label's node MUST render when either the slot or the item's `label` is given.

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the label, which still names the meter

#### Scenario: with value slot

- **WHEN** the value slot is given, with or without `showValue`
- **THEN** the slot content shows in the value, in place of the total

#### Scenario: with item slot

- **WHEN** the item slot is given
- **THEN** the slot content shows in each legend item, in place of its dot or icon, its label and its value

#### Scenario: with item-leading slot

- **WHEN** the item-leading slot is given
- **THEN** the slot content shows in each item's leading box, in place of its dot or icon

#### Scenario: with item-label slot

- **WHEN** the item-label slot is given, with or without the item's `label`
- **THEN** the slot content shows in each item's label, in place of its text

#### Scenario: with item-trailing slot

- **WHEN** the item-trailing slot is given
- **THEN** the slot content shows in each item's trailing box, in place of its value

### Requirement: Slot props

The `label` and `value` slots MUST receive the state of the meter: the sum of the items, `value`, where it sits between 0 and `max` from 0 to 100, `percent`, `max`, and the formatted percentage, `text`. The `item`, `item-leading`, `item-label` and `item-trailing` slots MUST receive the state of their item: the `item`, its `index`, the length of its segment, `percent`, and its formatted share of `max`, `text`.

#### Scenario: the label and value slots receive the total

- **WHEN** the items are 40, 20 and 10, and `max` is 200
- **THEN** the label and value slots receive `value` 70, `percent` 35, `max` 200 and `text` 35%

#### Scenario: the item slots receive each item's share

- **WHEN** the items are 40, 20 and 10, and `max` is 200
- **THEN** the item slots receive, for each item, the item, its index, `percent` 20, 10 and 5, and `text` 20%, 10% and 5%

### Requirement: Announcements

The meter group MUST be heard as one meter of the sum of its items, from 0 to `max` (`aria-valuemin="0"`, `aria-valuemax`), its value kept between them (`aria-valuenow`), and announced as the percentage it shows (`aria-valuetext`), or as what `getValueLabel` returns for the sum and its details when it is given. The segments MUST NOT be announced on their own: each part is heard from the legend.

#### Scenario: the meter announces the total

- **WHEN** the items add up to 70 of 100
- **THEN** screen readers hear a meter at 70, announced as 70%

#### Scenario: getValueLabel sets what is announced

- **WHEN** `getValueLabel` is `` (value, { max }) => `${value} of ${max}` ``, the items add up to 70 and `max` is 200
- **THEN** the meter is announced as 70 of 200 (`aria-valuetext`)

### Requirement: Localization

The meter group MUST format its percentages in the locale given to `provideLocale`, region included, when it has no `locale` of its own.

#### Scenario: formats in the locale of the app

- **WHEN** the locale given to `provideLocale` is `de-DE`
- **THEN** the total shows 70 % and the first item 40 %, with the German space before the sign
