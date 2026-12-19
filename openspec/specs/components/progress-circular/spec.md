# ProgressCircular

## Purpose

A ring that fills clockwise from the top as a task advances between a minimum and a maximum, or spins while how far it has come is unknown, with an optional value in its middle and a label under it.

## Requirements

### Requirement: Common

Every progress circular MUST render as a progress bar, a grid that does not shrink, holding a square ring drawn as an SVG hidden from screen readers: a track circle and, over it, an indicator circle in its color. The ring MUST start at the top. The root, the track and the indicator MUST be marked with the status of the progress.

#### Scenario: every progress circular

- **WHEN** the progress circular renders, whatever its props
- **THEN** it is a `div` with the role of a progress bar (`role="progressbar"`), a grid that centers its items, slightly apart, and does not shrink (`inline-grid shrink-0 justify-items-center gap-1.5`)
- **AND** it tells its minimum and maximum (`aria-valuemin`, `aria-valuemax`)
- **AND** the root, the track and the indicator are marked with its status (`data-indeterminate`, `data-progressing` or `data-complete`)
- **AND** the ring is an SVG in the first cell of the grid, hidden from screen readers (`aria-hidden="true"`), turned so it starts at the top and free to draw past its box (`col-start-1 row-start-1 -rotate-90 overflow-visible`)
- **AND** the track is an unfilled circle stroked in the input color (`fill-none stroke-input`)
- **AND** the indicator is an unfilled circle over it, stroked in the color (`fill-none stroke-(--progress-circular-color)`), measured as 100 units around (`pathLength="100"`)

### Requirement: Value

The progress circular MUST fill its indicator to where `value` sits between `min` and `max`, and tell it to screen readers. With `value` `null`, the default, it MUST be indeterminate: no value for screen readers, and a short arc that spins instead of filling, a still arc that pulses with reduced motion. At 0 the indicator MUST have flat ends, so no dot of it shows; otherwise its ends MUST be round. Changes of the fill MUST animate, except with reduced motion.

#### Scenario: with value 60

- **WHEN** `value` is `60`
- **THEN** the indicator covers 60% of the ring (`[stroke-dasharray:100_200]`, `stroke-dashoffset: 40`), with round ends (`stroke-linecap="round"`)
- **AND** the fill animates as it changes, without motion when reduced (`transition-[stroke-dashoffset] duration-300 ease-out motion-reduce:transition-none`)
- **AND** it tells its value and its text (`aria-valuenow="60"`, `aria-valuetext="60%"`)
- **AND** it is marked as progressing (`data-progressing`) and sets `--progress-value` to `60%`

#### Scenario: with value 0

- **WHEN** `value` is `0`
- **THEN** the indicator is empty (`stroke-dashoffset: 100`), with flat ends (`stroke-linecap="butt"`)

#### Scenario: with value 100

- **WHEN** `value` is `100`
- **THEN** the indicator covers the whole ring (`stroke-dashoffset: 0`)
- **AND** it is marked as complete (`data-complete`)

#### Scenario: with value null

- **WHEN** `value` is `null` or not given
- **THEN** it is marked as indeterminate (`data-indeterminate`), with no `aria-valuenow` nor `aria-valuetext`
- **AND** the indicator is a short arc, with no animated fill (`data-indeterminate:[stroke-dasharray:25_200] data-indeterminate:transition-none`), and no `stroke-dashoffset`
- **AND** the ring spins and the arc grows and shrinks (`motion-safe:group-data-indeterminate/progress-circular:animate-progress-circular-spin`, `motion-safe:data-indeterminate:animate-progress-circular-dash`)
- **AND** with reduced motion, the arc pulses in place (`motion-reduce:data-indeterminate:animate-pulse`)

### Requirement: Min

The progress circular MUST take `min` as the lowest value, 0 by default, and fill from it.

#### Scenario: with min 20

- **WHEN** `min` is `20` and `value` is `60`
- **THEN** the indicator covers half the ring (`stroke-dashoffset: 50`) and its text is 50%
- **AND** it tells its minimum (`aria-valuemin="20"`)

### Requirement: Max

The progress circular MUST take `max` as the highest value, 100 by default, and be complete once `value` reaches it.

#### Scenario: with max 5

- **WHEN** `max` is `5` and `value` is `3`
- **THEN** the indicator covers 60% of the ring (`stroke-dashoffset: 40`) and its text is 60%
- **AND** it tells its value and maximum (`aria-valuenow="3"`, `aria-valuemax="5"`)

### Requirement: Format

The progress circular MUST format the text of its value, on screen and for screen readers, after `format`: `Intl.NumberFormat` options, a percent of where the value sits between `min` and `max` by default, or a function that returns the text. A style other than percent MUST show the value itself.

#### Scenario: with format style decimal

- **WHEN** `format` is `{ style: 'decimal' }`, `value` is `60` and `showValue` is true
- **THEN** its text is 60, in the middle and for screen readers (`aria-valuetext="60"`)

#### Scenario: with format function

- **WHEN** `format` is a function that returns `60 files` for `60`, and `showValue` is true
- **THEN** its text is 60 files, in the middle and for screen readers (`aria-valuetext="60 files"`)

### Requirement: Locale

The progress circular MUST format its text in `locale`, a BCP 47 tag, over the locale of the app.

#### Scenario: with locale de-DE

- **WHEN** `locale` is `de-DE`, `value` is `60` and `showValue` is true
- **THEN** its text is the German percent, 60 %, with a no-break space, in the middle and for screen readers

### Requirement: Label

The progress circular MUST show `label` under the ring, naming it. An empty or missing `label` MUST render no label.

#### Scenario: with label

- **WHEN** `label` is `Exporting`
- **THEN** a `span` shows Exporting in the second row, in one line cut with an ellipsis, in medium weight and the foreground color (`row-start-2 max-w-full truncate font-medium text-foreground`)
- **AND** it names the progress (`aria-labelledby`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no label and the progress has no name of its own

### Requirement: ShowValue

The progress circular MUST show the text of its value in the middle of the ring when `showValue` is true, false by default, hidden from screen readers, which already hear it from the progress.

#### Scenario: with showValue

- **WHEN** `showValue` is true and `value` is `60`
- **THEN** a `span` shows 60% centered over the ring, in medium weight, the foreground color and figures of equal width (`col-start-1 row-start-1 self-center font-medium text-foreground tabular-nums`)
- **AND** it is hidden from screen readers (`aria-hidden="true"`)

#### Scenario: without showValue

- **WHEN** `showValue` is false or not given
- **THEN** there is no value in the middle

### Requirement: Color

The progress circular MUST take the color of its indicator from the token named by `color`, primary by default, and set it on its root as `--progress-circular-color` (the fill `--<color>`), `--progress-circular-color-foreground` (`--<color>-foreground`) and `--progress-circular-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** `--progress-circular-color`, `--progress-circular-color-foreground` and `--progress-circular-color-text` are `--primary`, `--primary-foreground` and `--primary-text`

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

The progress circular MUST set the diameter of its ring, the default width of its stroke, as a percentage of the diameter, and the size of its value and label text after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. The larger the ring, the thinner its stroke in proportion. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** the ring is the smallest (`size-8`), with a stroke of 12 (`stroke-width="12"`, `r="44"`)
- **AND** the value is tiny (`text-[0.5625rem]`) and the label extra small (`text-xs`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** the ring is small (`size-10`), with a stroke of 11 (`stroke-width="11"`, `r="44.5"`)
- **AND** the value is tiny (`text-[0.625rem]`) and the label extra small (`text-xs`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** the ring is medium (`size-12`), with a stroke of 10 (`stroke-width="10"`, `r="45"`)
- **AND** the value is extra small (`text-xs`) and the label small (`text-sm`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** the ring is large (`size-16`), with a stroke of 9 (`stroke-width="9"`, `r="45.5"`)
- **AND** the value and the label are small (`text-sm`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** the ring is the largest (`size-20`), with a stroke of 8 (`stroke-width="8"`, `r="46"`)
- **AND** the value and the label are base size (`text-base`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Thickness

The progress circular MUST set the stroke width of its track and indicator to `thickness`, a percentage of the diameter, kept between 1 and 25, and shrink their radius so the stroke stays inside the ring. Without `thickness`, or with one that is not a finite number, it MUST use the stroke of its size.

#### Scenario: with thickness 4

- **WHEN** `thickness` is `4`
- **THEN** the track and the indicator have a stroke of 4 (`stroke-width="4"`, `r="48"`)

#### Scenario: with thickness above 25

- **WHEN** `thickness` is above 25, like `40`
- **THEN** the stroke is 25 (`stroke-width="25"`, `r="37.5"`)

#### Scenario: with thickness below 1

- **WHEN** `thickness` is below 1, like `0`
- **THEN** the stroke is 1 (`stroke-width="1"`, `r="49.5"`)

#### Scenario: with thickness not a number

- **WHEN** `thickness` is `NaN` and `size` is `xl`
- **THEN** the stroke is the one of xl (`stroke-width="8"`, `r="46"`)

### Requirement: Inverted

The progress circular MUST fill counterclockwise when `inverted` is true, false by default.

#### Scenario: with inverted

- **WHEN** `inverted` is true
- **THEN** the ring is flipped, so it fills counterclockwise from the top (`-scale-y-100`)

#### Scenario: without inverted

- **WHEN** `inverted` is false or not given
- **THEN** the ring is not flipped and fills clockwise

### Requirement: Slots

The `label` and `value` slots MUST render in place of the label's text and the formatted value, in the same nodes, and each node MUST render when its slot is given, without `label` or `showValue`.

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the label, which still names the progress

#### Scenario: with value slot

- **WHEN** the value slot is given, with or without `showValue`
- **THEN** the slot content shows in the middle of the ring, in place of the formatted value, still hidden from screen readers

### Requirement: Slot props

The `label` slot MUST receive the state of the progress: its `value`, its `percent` between `min` and `max` (`null` while indeterminate), its `status` (`indeterminate`, `progressing` or `complete`), `min` and `max`. The `value` slot MUST receive the same state and `text`, the formatted value.

#### Scenario: label slot receives the state

- **WHEN** the label slot renders with `value` `3` and `max` `5`
- **THEN** it receives `value` 3, `percent` 60, `status` `progressing`, `min` 0 and `max` 5

#### Scenario: value slot receives the state and the text

- **WHEN** the value slot renders with `value` `3` and `max` `5`
- **THEN** it receives the same state and `text` 60%

### Requirement: Announcements

The progress circular MUST be announced as a progress bar with its minimum, maximum and value, read as its formatted text, or as what `getValueLabel` returns for it when given. It MUST be named by its label when it has one, or else by an `aria-label` passed to it. The ring and the value in its middle MUST be hidden from screen readers.

#### Scenario: getValueLabel sets what screen readers hear

- **WHEN** `getValueLabel` returns `60 of 100 files` for `60`
- **THEN** the progress reads it as its value (`aria-valuetext="60 of 100 files"`), while the value in the middle keeps the formatted text

### Requirement: Localization

The progress circular MUST format its text in the locale given to `provideLocale`, and in `en` when none is given, unless `locale` is set.

#### Scenario: formats in the locale of the app

- **WHEN** the locale given to `provideLocale` is `de-DE`
- **THEN** its text is the German percent, 60 %

#### Scenario: its own locale wins

- **WHEN** the locale of the app is `de-DE` and `locale` is `en`
- **THEN** its text is 60%
