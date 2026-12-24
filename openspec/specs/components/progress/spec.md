# Progress

## Purpose

A bar that shows how far a task has come, or that it is under way when how far is unknown, with an optional label and value, in a row or a column, in the colors and sizes of the theme.

## Requirements

### Requirement: Base

Every progress MUST render as a `div` announced as a progress bar, with a track and the indicator inside it.

#### Scenario: every progress

- **WHEN** the progress renders, whatever its props
- **THEN** the root is a `div` announced as a progress bar (`role="progressbar"`)
- **AND** the track is a `div` in the root, and the indicator is a `div` in the track
- **AND** there is a small gap between its rows (`gap-y-1.5`)
- **AND** the track is a rounded bar in the input color that hides what goes past it (`rounded-full bg-input overflow-hidden`)
- **AND** the indicator is rounded, in the color (`rounded-full bg-(--progress-color)`)

### Requirement: Prop value

The progress MUST fill its track up to where `value` sits between `min` and `max`, announce it, and set that percentage on its root as `--progress-value`. A `value` out of those bounds MUST count as the nearest one. It MUST be marked as in progress, or as complete once `value` reaches `max`. With `null`, the default, it MUST be indeterminate: it announces no value unless `getValueLabel` is given, and the indicator moves after `animation`.

#### Scenario: with value

- **WHEN** `value` is `60`
- **THEN** it is announced (`aria-valuenow="60"`)
- **AND** it sets `--progress-value` to `60%`
- **AND** the root, the label, the value, the track and the indicator are marked as in progress (`data-progressing`)
- **AND** the indicator takes 60% of the track, from its start

#### Scenario: with value max

- **WHEN** `value` is `max`
- **THEN** the root, the label, the value, the track and the indicator are marked as complete (`data-complete`)

#### Scenario: with value out of bounds

- **WHEN** `value` is `150` or `-20`
- **THEN** it is announced as `100` or `0`, and `--progress-value` is `100%` or `0%`

#### Scenario: with value null

- **WHEN** `value` is `null` or not given
- **THEN** it announces no value (`aria-valuenow` is left out, and `aria-valuetext` only when `getValueLabel` is given)
- **AND** it does not set `--progress-value`
- **AND** the root, the label, the value, the track and the indicator are marked as indeterminate (`data-indeterminate`)

### Requirement: Prop min

The progress MUST announce `min`, 0 by default, as its lowest value, and start filling from it.

#### Scenario: with min

- **WHEN** `min` is `50` and `value` is `75`
- **THEN** the lowest value is announced as `50` (`aria-valuemin="50"`)
- **AND** `--progress-value` is `50%`

#### Scenario: without min

- **WHEN** `min` is not given
- **THEN** the lowest value is announced as `0` (`aria-valuemin="0"`)

### Requirement: Prop max

The progress MUST announce `max`, 100 by default, as its highest value, and be full at it.

#### Scenario: with max

- **WHEN** `max` is `5` and `value` is `3`
- **THEN** the highest value is announced as `5` (`aria-valuemax="5"`)
- **AND** `--progress-value` is `60%`

#### Scenario: without max

- **WHEN** `max` is not given
- **THEN** the highest value is announced as `100` (`aria-valuemax="100"`)

### Requirement: Prop format

The progress MUST write its value for screen readers (`aria-valuetext`) and, when `showValue` is true, on screen, after `format`: options of `Intl.NumberFormat`, or a function of the value, a percentage by default. A percent style MUST write where the value sits between `min` and `max`, and any other style the value itself.

#### Scenario: without format

- **WHEN** `format` is not given, `showValue` is true, `value` is `3` and `max` is `5`
- **THEN** the value shows and is announced as 60% (`aria-valuetext="60%"`)

#### Scenario: with format percent

- **WHEN** `format` is a percent style with one decimal, `showValue` is true, `value` is `1` and `max` is `3`
- **THEN** the value shows and is announced as 33.3% (`aria-valuetext="33.3%"`)

#### Scenario: with format of another style

- **WHEN** `format` is a unit style in gigabytes, `showValue` is true, `value` is `2.4` and `max` is `8`
- **THEN** the value shows and is announced as 2.4 GB (`aria-valuetext="2.4 GB"`)

#### Scenario: with format function

- **WHEN** `format` is a function and `showValue` is true
- **THEN** the value shows and is announced as what the function returns for `value` (`aria-valuetext`)

### Requirement: Prop locale

The progress MUST format its value in `locale`, or in the locale of the app without it.

#### Scenario: with locale

- **WHEN** `locale` is `en` in an app in German
- **THEN** the value is formatted in English

#### Scenario: without locale

- **WHEN** `locale` is not given in an app in German
- **THEN** the value is formatted in German

### Requirement: Prop getValueLabel

Screen readers MUST hear what `getValueLabel` returns in place of the formatted value, which stays the same on screen. It MUST receive the value, `null` while indeterminate, and its details: `formatted`, `percent`, `min` and `max`.

#### Scenario: with getValueLabel

- **WHEN** `getValueLabel` is given, `value` is `3` and `max` is `12`
- **THEN** the value is announced as what it returns (`aria-valuetext`)
- **AND** the value on screen does not change
- **AND** it receives `3` and `formatted` `25%`, `percent` `25`, `min` `0` and `max` `12`

#### Scenario: with getValueLabel and value null

- **WHEN** `getValueLabel` is given and `value` is `null`
- **THEN** it receives `null`, with `formatted` empty and `percent` `null`
- **AND** what it returns is announced (`aria-valuetext`)

### Requirement: Prop label

The progress MUST show `label` before the track and take its name from it, unless it has an `aria-label`. An empty or missing `label` MUST render no label node.

#### Scenario: with label

- **WHEN** `label` is `Uploading`
- **THEN** it shows in a `span`, before the track
- **AND** it names the progress (`aria-labelledby`)
- **AND** with no value next to it, it can be as wide as the track
- **AND** it is medium, in the text color, and cut with an ellipsis when it does not fit (`font-medium text-foreground min-w-0 truncate`)

#### Scenario: with label and aria-label

- **WHEN** `label` and an `aria-label` are given
- **THEN** the `aria-label` names the progress

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no label
- **AND** an `aria-label` names the progress

### Requirement: Prop showValue

The progress MUST show its formatted value before the track when `showValue` is true, hidden from screen readers, since the bar already announces it.

#### Scenario: with showValue

- **WHEN** `showValue` is true
- **THEN** the formatted value shows in a `span`
- **AND** it is hidden from screen readers (`aria-hidden="true"`)
- **AND** it is between the label and the track
- **AND** it is muted (`text-muted-foreground`)

#### Scenario: with showValue and orientation horizontal

- **WHEN** `showValue` is true and `orientation` is `horizontal`
- **THEN** it is at the end of the row of the label (`col-start-2 text-end`)
- **AND** there is a gap between the label and it (`ms-2`)

#### Scenario: with showValue and orientation vertical

- **WHEN** `showValue` is true and `orientation` is `vertical`
- **THEN** it is centered in the column with them, without `col-start-2`, `ms-2` or `text-end`

#### Scenario: with showValue and value null

- **WHEN** `showValue` is true and `value` is `null`
- **THEN** the value renders, empty

#### Scenario: without showValue

- **WHEN** `showValue` is false or not given
- **THEN** there is no value

### Requirement: Prop color

The progress MUST take its color from the token named by `color`, primary by default, and set it on its root as `--progress-color` (the fill `--<color>`), `--progress-color-foreground` (`--<color>-foreground`) and `--progress-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; an empty value or one that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary`
- **THEN** it uses the `--primary` tokens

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

- **WHEN** `color` names a token the user adds to the theme, like `custom`
- **THEN** it uses `--custom`, `--custom-foreground` and `--custom-text`

#### Scenario: with color unknown

- **WHEN** `color` is not given, empty, or is not a token of the theme, like `missing` or a CSS color, like `#db2777`
- **THEN** it looks like primary

### Requirement: Prop size

The progress MUST set the thickness of its bar and the size of its label and value after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it has the thinnest bar, with extra small text (`h-1`, or `w-1` when vertical, and `text-xs`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it has a thin bar, with extra small text (`h-1.5`, or `w-1.5` when vertical, and `text-xs`)

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** it has a medium bar, with small text (`h-2`, or `w-2` when vertical, and `text-sm`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it has a thick bar, with small text (`h-3`, or `w-3` when vertical, and `text-sm`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it has the thickest bar, with base text (`h-4`, or `w-4` when vertical, and `text-base`)

#### Scenario: with size unknown

- **WHEN** `size` is not given, or not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Prop orientation

The progress MUST lay itself out after `orientation`: `horizontal`, as wide as its container and filled from the start, or `vertical`, as tall as its container and filled from the bottom, horizontal by default, and mark it. An unknown orientation MUST fall back to horizontal.

#### Scenario: with orientation horizontal

- **WHEN** `orientation` is `horizontal`
- **THEN** it is marked as horizontal (`data-orientation="horizontal"`)
- **AND** it is as wide as its container, with the track in a row of its own (`grid w-full grid-cols-[minmax(0,1fr)_auto]`, `col-span-2 w-full` on the track)

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical`
- **THEN** it is marked as vertical (`data-orientation="vertical"`)
- **AND** it is a centered column as tall as its container, where the track takes the height left (`flex h-full flex-col items-center`, `min-h-0 flex-1` on the track)
- **AND** it fills from the bottom (`bottom-0 h-(--progress-value)`)

#### Scenario: with orientation unknown

- **WHEN** `orientation` is not given, or not an orientation, like `diagonal`
- **THEN** it looks like horizontal

### Requirement: Prop inverted

The progress MUST fill from the other end when `inverted` is true.

#### Scenario: with inverted

- **WHEN** `inverted` is true
- **THEN** it fills from the end (`end-0`)

#### Scenario: with inverted and orientation vertical

- **WHEN** `inverted` is true and `orientation` is `vertical`
- **THEN** it fills from the top (`top-0`)

### Requirement: Prop animation

While indeterminate, the progress MUST move its indicator after `animation`: `carousel`, `carousel-inverse`, `swing` or `elastic`, carousel by default. With reduced motion the indicator MUST cover the track and pulse instead. An unknown animation MUST fall back to carousel.

#### Scenario: with animation carousel

- **WHEN** `animation` is `carousel` and the bar is indeterminate
- **THEN** the indicator crosses the track the way it fills, over and over (`animate-progress-carousel-inline`, or `animate-progress-carousel-block` when vertical)
- **AND** with `inverted` it runs the other way (`[animation-direction:reverse]`)

#### Scenario: with animation carousel-inverse

- **WHEN** `animation` is `carousel-inverse` and the bar is indeterminate
- **THEN** the indicator crosses the track against the way it fills, over and over (`animate-progress-carousel-inline`, or `animate-progress-carousel-block` when vertical)
- **AND** it runs the other way without `inverted`, and not with it (`[animation-direction:reverse]`)

#### Scenario: with animation swing

- **WHEN** `animation` is `swing` and the bar is indeterminate
- **THEN** the indicator takes half the track, and goes from one end to the other and back (`animate-progress-swing-inline`, or `animate-progress-swing-block` when vertical)
- **AND** with `inverted` it runs the other way (`[animation-direction:reverse]`)

#### Scenario: with animation elastic

- **WHEN** `animation` is `elastic` and the bar is indeterminate
- **THEN** the indicator grows from the end it fills from and shrinks into the other (`animate-progress-elastic-inline`, or `animate-progress-elastic-block` when vertical)
- **AND** with `inverted` it runs the other way (`[animation-direction:reverse]`)

#### Scenario: with animation and reduced motion

- **WHEN** the bar is indeterminate and the user prefers reduced motion
- **THEN** the indicator pulses instead of moving (`motion-reduce:data-indeterminate:animate-pulse`)
- **AND** it covers the track (`data-indeterminate:inset-0`)

#### Scenario: with animation unknown

- **WHEN** `animation` is not given, or not an animation, like `bounce`
- **THEN** it looks like carousel

### Requirement: Slot label

The `label` slot MUST render in the label node, in place of `label`, and the node MUST render when either is given. It MUST receive the state of the progress: its `value`, its `percent` from 0 to 100, both `null` while indeterminate, its `status`, `indeterminate`, `progressing` or `complete`, its `min` and its `max`.

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** its content shows in the label, in place of the text
- **AND** it names the progress

#### Scenario: state of the progress

- **WHEN** the label slot renders with `value` `3` and `max` `5`, with `value` `5` and `max` `5`, or with `value` `null`
- **THEN** it receives the `value`, the `percent`, the `status`, the `min` and the `max` of each one

### Requirement: Slot value

The `value` slot MUST render in the value node, in place of the formatted value, and the node MUST render when the slot or `showValue` is given. It MUST receive the same state as `label`, and the formatted value as `text`.

#### Scenario: with value slot

- **WHEN** the value slot is given, with or without `showValue`
- **THEN** its content shows in the value, in place of the formatted one
- **AND** it receives the state of the progress and the formatted value (`text`)
