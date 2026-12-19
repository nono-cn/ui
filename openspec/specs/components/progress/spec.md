# Progress

## Purpose

A bar that shows how far a task has come, like an upload or an export, or that it is under way when how far is unknown, with an optional label and formatted value.

## Requirements

### Requirement: Common

Every progress MUST render as a progress bar, a track with an indicator inside.

#### Scenario: every progress

- **WHEN** the progress renders, whatever its props
- **THEN** it is a progress bar (`role="progressbar"`) with its parts a little apart (`gap-1.5`)
- **AND** it is marked with its orientation (`data-orientation`)
- **AND** its track is a rounded bar in the input color that clips its indicator (`relative overflow-hidden rounded-full bg-input`)
- **AND** its indicator is a rounded bar in the color inside it (`absolute rounded-full bg-(--progress-color)`), whose size eases as the value changes, without easing under reduced motion (`transition-[width,height] duration-300 ease-out motion-reduce:transition-none`)

### Requirement: Value

The progress MUST fill its indicator to where `value` sits between `min` and `max`, setting that share on its root as `--progress-value`, and MUST mark it as progressing (`data-progressing`) or, once `value` reaches `max`, as complete (`data-complete`). A `null` value, the default, MUST make the bar indeterminate (`data-indeterminate`): the indicator fills the track and moves instead, or pulses under reduced motion.

#### Scenario: with value 60

- **WHEN** `value` is `60`
- **THEN** the indicator fills 60% of the track (`--progress-value: 60%`, `width: 60%`)
- **AND** it and each of its parts are marked as progressing (`data-progressing`)
- **AND** it reads 60% (`aria-valuenow="60"`, `aria-valuetext="60%"`)

#### Scenario: with value 100

- **WHEN** `value` is `100`
- **THEN** the indicator fills the whole track (`--progress-value: 100%`)
- **AND** it and each of its parts are marked as complete (`data-complete`)

#### Scenario: with value null

- **WHEN** `value` is `null` or not given
- **THEN** it is marked as indeterminate (`data-indeterminate`), with no value read (no `aria-valuenow` nor `aria-valuetext`)
- **AND** the indicator fills the track without easing (`data-indeterminate:inset-0 data-indeterminate:transition-none`) and pulses under reduced motion (`motion-reduce:data-indeterminate:animate-pulse`)

### Requirement: Min

The progress MUST count `value` from `min`, 0 by default.

#### Scenario: with min

- **WHEN** `min` is `20` and `value` is `60`
- **THEN** the indicator fills 50% of the track and the value shows 50%
- **AND** its lowest value is 20 (`aria-valuemin="20"`)

### Requirement: Max

The progress MUST count `value` up to `max`, 100 by default.

#### Scenario: with max

- **WHEN** `max` is `5` and `value` is `3`
- **THEN** the indicator fills 60% of the track and the value shows 60%
- **AND** its highest value is 5 (`aria-valuemax="5"`)

### Requirement: Format

The progress MUST format its value with `format`, `Intl.NumberFormat` options or a function, a percent by default, both on screen and for screen readers.

#### Scenario: with format

- **WHEN** `format` is `{ style: 'unit', unit: 'gigabyte', maximumFractionDigits: 1 }`, `value` is `2.4` and `max` is `8`
- **THEN** the value shows 2.4 GB and reads 2.4 GB (`aria-valuetext`)
- **AND** the indicator still fills 30% of the track

### Requirement: Locale

The progress MUST format its value in `locale`, a BCP 47 tag, and in the locale of the app when it is not given.

#### Scenario: with locale

- **WHEN** `locale` is `de-DE` and `value` is `60`
- **THEN** the value shows 60 %, the German percent, with a non-breaking space before the sign

### Requirement: Label

The progress MUST show `label` as a span before the track, naming the bar. An empty or missing `label` MUST render no label.

#### Scenario: with label

- **WHEN** `label` is `Exporting video`
- **THEN** a span shows Exporting video in medium foreground text, cut with an ellipsis when it does not fit (`min-w-0 truncate font-medium text-foreground`)
- **AND** it names the bar (`aria-labelledby`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no label and the bar has no name

### Requirement: ShowValue

The progress MUST show its formatted value when `showValue` is true, false by default, hidden from screen readers, which already read it from the bar.

#### Scenario: with showValue

- **WHEN** `showValue` is true
- **THEN** a span shows 60% in muted text with figures of the same width (`tabular-nums text-muted-foreground`)
- **AND** it is hidden from screen readers (`aria-hidden="true"`)

#### Scenario: without showValue

- **WHEN** `showValue` is false or not given
- **THEN** there is no value

### Requirement: ValuePosition

The progress MUST show its value where `valuePosition` says: `outside`, next to the label, by default, or `inside`, over the track, which grows to fit it. Without a value shown, `inside` MUST change nothing. A vertical bar MUST always show it outside. An unknown position MUST fall back to outside.

#### Scenario: with valuePosition outside

- **WHEN** `valuePosition` is `outside` or not given
- **THEN** the value shows at the end of the label's row, aligned to the end (`col-start-2 text-end`)

#### Scenario: with valuePosition inside

- **WHEN** `valuePosition` is `inside` and `showValue` is true
- **THEN** the value shows inside the track, centered over it, in medium text that clicks go through (`pointer-events-none absolute inset-0 flex items-center justify-center px-2 font-medium`)
- **AND** its text is the color's foreground over the fill and the foreground over the rest, split where the fill ends (`bg-clip-text text-transparent`, `bg-[linear-gradient(to_right,var(--progress-color-foreground)_var(--progress-fill),var(--foreground)_var(--progress-fill))]`, the other way in right to left)
- **AND** the split eases as the value changes, without easing under reduced motion (`[--progress-fill:var(--progress-value)] transition-[--progress-fill] duration-300 ease-out motion-reduce:transition-none`)
- **AND** the track grows to fit it (`h-5`)

#### Scenario: with valuePosition inside without showValue

- **WHEN** `valuePosition` is `inside` and `showValue` is false
- **THEN** there is no value and the track keeps its height (`h-2`)

#### Scenario: with valuePosition unknown

- **WHEN** `valuePosition` is not a position, like `below`
- **THEN** it looks like outside

#### Scenario: with valuePosition inside and orientation vertical

- **WHEN** `valuePosition` is `inside` and `orientation` is `vertical`
- **THEN** the value shows outside, above the track, and the track keeps its width (`w-2`)

### Requirement: Color

The progress MUST take its color from the token named by `color`, primary by default, and set it on its root as `--progress-color` (the fill `--<color>`), `--progress-color-foreground` (`--<color>-foreground`) and `--progress-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** `--progress-color`, `--progress-color-foreground` and `--progress-color-text` are `--primary`, `--primary-foreground` and `--primary-text`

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

The progress MUST set the text size of its label and value and the thickness of its track after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. A track with the value inside MUST be thicker, and its value MUST be smaller than outside. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** the label and value are extra small (`text-xs`) and the track is the thinnest (`h-1`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** the label and value are extra small (`text-xs`) and the track is thin (`h-1.5`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** the label and value are small (`text-sm`) and the track is medium (`h-2`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** the label and value are small (`text-sm`) and the track is thick (`h-3`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** the label and value are base size (`text-base`) and the track is the thickest (`h-4`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

#### Scenario: with size xs and valuePosition inside

- **WHEN** `size` is `xs` and the value shows inside
- **THEN** the value is extra small (`text-xs`) and the track fits it (`h-4`)

#### Scenario: with size sm and valuePosition inside

- **WHEN** `size` is `sm` and the value shows inside
- **THEN** the value is extra small (`text-xs`) and the track fits it (`h-4.5`)

#### Scenario: with size md and valuePosition inside

- **WHEN** `size` is `md` and the value shows inside
- **THEN** the value is extra small (`text-xs`) and the track fits it (`h-5`)

#### Scenario: with size lg and valuePosition inside

- **WHEN** `size` is `lg` and the value shows inside
- **THEN** the value is small (`text-sm`) and the track fits it (`h-6`)

#### Scenario: with size xl and valuePosition inside

- **WHEN** `size` is `xl` and the value shows inside
- **THEN** the value is small (`text-sm`) and the track fits it (`h-7`)

#### Scenario: with size xs and orientation vertical

- **WHEN** `size` is `xs` and `orientation` is `vertical`
- **THEN** the track is the thinnest (`w-1`)

#### Scenario: with size sm and orientation vertical

- **WHEN** `size` is `sm` and `orientation` is `vertical`
- **THEN** the track is thin (`w-1.5`)

#### Scenario: with size md and orientation vertical

- **WHEN** `size` is `md` and `orientation` is `vertical`
- **THEN** the track is medium (`w-2`)

#### Scenario: with size lg and orientation vertical

- **WHEN** `size` is `lg` and `orientation` is `vertical`
- **THEN** the track is thick (`w-3`)

#### Scenario: with size xl and orientation vertical

- **WHEN** `size` is `xl` and `orientation` is `vertical`
- **THEN** the track is the thickest (`w-4`)

### Requirement: Orientation

The progress MUST lay out after `orientation`: `horizontal`, a full-width bar that fills from the start, by default, or `vertical`, a bar that takes the height of its container and fills from the bottom. An unknown orientation MUST fall back to horizontal.

#### Scenario: with orientation horizontal

- **WHEN** `orientation` is `horizontal` or not given
- **THEN** it is a full-width grid, the label and value in a row above the track, which spans it (`grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2`, `col-span-2 w-full`)
- **AND** the track does not shrink (`shrink-0`) and its indicator fills it from the start, top to bottom (`inset-y-0`)
- **AND** the indeterminate indicator runs along the bar (`motion-safe:data-indeterminate:animate-progress-carousel-inline`)

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical` and the progress is given a height, like `h-32`
- **THEN** it is a centered column, the label, value and track one under the other, as tall as its container (`flex flex-col items-center`, with `h-32` in place of its own `h-full`)
- **AND** the track takes the height left (`min-h-0 flex-1`) and its indicator fills it from the bottom, side to side, up to the value (`inset-x-0 h-(--progress-value) w-full! bottom-0`)
- **AND** the indeterminate indicator runs up and down the bar (`motion-safe:data-indeterminate:animate-progress-carousel-block`)

#### Scenario: with orientation unknown

- **WHEN** `orientation` is not an orientation, like `diagonal`
- **THEN** it looks like horizontal

### Requirement: Inverted

The progress MUST fill from the other end when `inverted` is true, false by default: the end, or the top when vertical. The value inside MUST split its colors from that end too.

#### Scenario: with inverted

- **WHEN** `inverted` is true
- **THEN** the indicator fills from the end (`not-data-indeterminate:start-auto! end-0`)

#### Scenario: without inverted

- **WHEN** `inverted` is false or not given
- **THEN** the indicator fills from the start

#### Scenario: with inverted and orientation vertical

- **WHEN** `inverted` is true and `orientation` is `vertical`
- **THEN** the indicator fills from the top (`top-0`)

#### Scenario: with inverted and valuePosition inside

- **WHEN** `inverted` is true and the value shows inside
- **THEN** the value's colors split from the end (`bg-[linear-gradient(to_left,var(--progress-color-foreground)_var(--progress-fill),var(--foreground)_var(--progress-fill))]`, the other way in right to left)

### Requirement: Animation

While indeterminate, and only when motion is allowed, the indicator MUST move after `animation`: `carousel`, the way the bar fills, by default, `carousel-inverse`, the opposite way, `swing` or `elastic`. An inverted bar MUST run `carousel`, `swing` and `elastic` backwards and `carousel-inverse` forwards, so each keeps its way relative to the end the bar fills from. An unknown animation MUST fall back to carousel.

#### Scenario: with animation carousel

- **WHEN** `animation` is `carousel` or not given
- **THEN** the indicator runs along the bar (`motion-safe:data-indeterminate:animate-progress-carousel-inline`)

#### Scenario: with animation carousel-inverse

- **WHEN** `animation` is `carousel-inverse`
- **THEN** the indicator runs along the bar backwards (`motion-safe:data-indeterminate:animate-progress-carousel-inline motion-safe:data-indeterminate:[animation-direction:reverse]`)

#### Scenario: with animation swing

- **WHEN** `animation` is `swing`
- **THEN** the indicator swings along the bar (`motion-safe:data-indeterminate:animate-progress-swing-inline`)

#### Scenario: with animation elastic

- **WHEN** `animation` is `elastic`
- **THEN** the indicator stretches along the bar (`motion-safe:data-indeterminate:animate-progress-elastic-inline`)

#### Scenario: with animation unknown

- **WHEN** `animation` is not an animation, like `bounce`
- **THEN** it looks like carousel

#### Scenario: with animation carousel and orientation vertical

- **WHEN** `animation` is `carousel` and `orientation` is `vertical`
- **THEN** the indicator runs up and down the bar (`motion-safe:data-indeterminate:animate-progress-carousel-block`)

#### Scenario: with animation carousel-inverse and orientation vertical

- **WHEN** `animation` is `carousel-inverse` and `orientation` is `vertical`
- **THEN** the indicator runs up and down the bar backwards (`motion-safe:data-indeterminate:animate-progress-carousel-block motion-safe:data-indeterminate:[animation-direction:reverse]`)

#### Scenario: with animation swing and orientation vertical

- **WHEN** `animation` is `swing` and `orientation` is `vertical`
- **THEN** the indicator swings up and down the bar (`motion-safe:data-indeterminate:animate-progress-swing-block`)

#### Scenario: with animation elastic and orientation vertical

- **WHEN** `animation` is `elastic` and `orientation` is `vertical`
- **THEN** the indicator stretches up and down the bar (`motion-safe:data-indeterminate:animate-progress-elastic-block`)

#### Scenario: with animation carousel and inverted

- **WHEN** `animation` is `carousel` and `inverted` is true
- **THEN** the indicator runs backwards (`motion-safe:data-indeterminate:[animation-direction:reverse]`)

#### Scenario: with animation carousel-inverse and inverted

- **WHEN** `animation` is `carousel-inverse` and `inverted` is true
- **THEN** the indicator runs forwards, with no reverse direction

#### Scenario: with animation swing and inverted

- **WHEN** `animation` is `swing` and `inverted` is true
- **THEN** the indicator swings backwards (`motion-safe:data-indeterminate:[animation-direction:reverse]`)

#### Scenario: with animation elastic and inverted

- **WHEN** `animation` is `elastic` and `inverted` is true
- **THEN** the indicator stretches backwards (`motion-safe:data-indeterminate:[animation-direction:reverse]`)

### Requirement: Slots

The `label` and `value` slots MUST render in place of the label's text and the formatted value, in the same node, and that node MUST render when either the slot or its prop is given.

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the label, which still names the bar

#### Scenario: with value slot

- **WHEN** the value slot is given, with or without `showValue`
- **THEN** the slot content shows in the value, still hidden from screen readers

### Requirement: Slot props

The progress MUST pass the `label` and `value` slots its state: `value`, `percent`, `status` (`indeterminate`, `progressing` or `complete`), `min` and `max`, and the `value` slot also `text`, the formatted value.

#### Scenario: slots receive the state

- **WHEN** the slots are given, `value` is `30`, `min` is `10` and `max` is `50`
- **THEN** both receive `value` 30, `percent` 50, `status` `progressing`, `min` 10 and `max` 50
- **AND** the value slot also receives `text` 50%

### Requirement: Announcements

Screen readers MUST hear the bar's value as its formatted text, or as what `getValueLabel` returns for it when given, and its name from the label.

#### Scenario: getValueLabel sets what screen readers hear

- **WHEN** `getValueLabel` returns `3 of 12 files` for `value` 3 and `max` 12
- **THEN** the bar reads 3 of 12 files (`aria-valuetext`)

### Requirement: Localization

The progress MUST format its value in the locale given to `provideLocale` when `locale` is not given, and in `en` when none is given.

#### Scenario: formats in the locale of the app

- **WHEN** the locale given to `provideLocale` is `de-DE` and `locale` is not given
- **THEN** the value shows 60 %, the German percent
