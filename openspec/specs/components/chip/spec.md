# Chip

## Purpose

A dot or a small badge over a corner of its content, to flag it or count something on it, in the colors and sizes of the theme.

## Requirements

### Requirement: Base

Every chip MUST render as a box in a line of text, as big as its content and the positioning context of its indicator. It MUST keep that size in a flex or grid container that stretches its items, so the indicator stays on the corner of the content. The indicator MUST be a round `span` over the content, in the color, set off from it by a ring in the page background.

#### Scenario: every chip

- **WHEN** the chip renders, whatever its props
- **THEN** its root is `ChipRoot`, a `div`
- **AND** it sits in a line of text (`inline-flex`)
- **AND** it is as big as its content, not stretched by a flex or grid container (`size-fit`)
- **AND** it is a positioning context for the indicator (`relative`)
- **AND** the indicator is `ChipIndicator`, a `span`
- **AND** the indicator is placed over the content (`absolute`)
- **AND** the indicator is round (`rounded-full`)
- **AND** the indicator is filled with the color (`bg-(--chip-color)`)
- **AND** the indicator has a ring in the page background (`ring-2 ring-background`)

### Requirement: Prop text

The chip MUST show `text` in its indicator and grow it from a dot into a badge. Zero MUST count as a text; an empty or missing `text` MUST leave a plain dot.

#### Scenario: with text

- **WHEN** `text` is `99+`
- **THEN** the indicator shows 99+
- **AND** it is a badge a little taller than the dot (`h-[calc(var(--chip-dot-size)+0.5rem)]`)
- **AND** it is at least as wide as it is tall (`min-w-[calc(var(--chip-dot-size)+0.5rem)]`)
- **AND** its text is centered (`inline-flex items-center justify-center`)
- **AND** its text is in the color's foreground (`text-(--chip-color-foreground)`)
- **AND** its text is medium weight (`font-medium`)
- **AND** its text stays on one line (`whitespace-nowrap`)
- **AND** its figures all have the same width (`tabular-nums`)

#### Scenario: with text zero

- **WHEN** `text` is `0`
- **THEN** the indicator shows 0
- **AND** it is a badge, as with any other text

#### Scenario: with text empty

- **WHEN** `text` is empty or not given, without the indicator slot
- **THEN** the indicator is empty
- **AND** it is a plain dot, as big as the dot size (`size-(--chip-dot-size)`)

### Requirement: Prop color

The chip MUST take its color from the token named by `color`, primary by default, and set it on its root as `--chip-color` (the fill `--<color>`), `--chip-color-foreground` (`--<color>-foreground`) and `--chip-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; an empty value or one that is not a token name, like a CSS color, MUST fall back to primary.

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

- **WHEN** `color` is not given, empty, or is not a token of the theme, like `missing` or `#db2777`
- **THEN** it looks like primary

### Requirement: Prop size

The chip MUST set the size of its dot, as `--chip-dot-size` on its indicator, and the side padding and text size of its badge after `size`: `3xs`, `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl` or `3xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size 3xs

- **WHEN** `size` is `3xs`
- **THEN** the dot is the smallest (`[--chip-dot-size:--spacing(1)]`)

#### Scenario: with size 2xs

- **WHEN** `size` is `2xs`
- **THEN** the dot is a step larger than 3xs (`[--chip-dot-size:--spacing(1.25)]`)

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** the dot is a step larger than 2xs (`[--chip-dot-size:--spacing(1.5)]`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** the dot is a step larger than xs (`[--chip-dot-size:--spacing(1.75)]`)

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** the dot is medium (`[--chip-dot-size:--spacing(2)]`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** the dot is a step larger than md (`[--chip-dot-size:--spacing(2.25)]`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** the dot is a step larger than lg (`[--chip-dot-size:--spacing(2.5)]`)

#### Scenario: with size 2xl

- **WHEN** `size` is `2xl`
- **THEN** the dot is a step larger than xl (`[--chip-dot-size:--spacing(2.75)]`)

#### Scenario: with size 3xl

- **WHEN** `size` is `3xl`
- **THEN** the dot is the largest (`[--chip-dot-size:--spacing(3)]`)

#### Scenario: with size unknown

- **WHEN** `size` is not given, or not a size, like `xxl`
- **THEN** it looks like md

#### Scenario: with size 3xs and text

- **WHEN** `size` is `3xs` and `text` is `3`
- **THEN** the side padding of the badge is the tightest (`px-0.5`)
- **AND** its text is the smallest (`text-[0.5rem]`)

#### Scenario: with size 2xs and text

- **WHEN** `size` is `2xs` and `text` is `3`
- **THEN** the side padding of the badge is the tightest (`px-0.5`)
- **AND** its text is the smallest (`text-[0.5rem]`)

#### Scenario: with size xs and text

- **WHEN** `size` is `xs` and `text` is `3`
- **THEN** the side padding of the badge is medium (`px-0.75`)
- **AND** its text is a step larger than 2xs (`text-[0.5625rem]`)

#### Scenario: with size sm and text

- **WHEN** `size` is `sm` and `text` is `3`
- **THEN** the side padding of the badge is medium (`px-0.75`)
- **AND** its text is a step larger than 2xs (`text-[0.5625rem]`)

#### Scenario: with size md and text

- **WHEN** `size` is `md` and `text` is `3`
- **THEN** the side padding of the badge is the widest (`px-1`)
- **AND** its text is medium (`text-[0.625rem]`)

#### Scenario: with size lg and text

- **WHEN** `size` is `lg` and `text` is `3`
- **THEN** the side padding of the badge is the widest (`px-1`)
- **AND** its text is medium (`text-[0.625rem]`)

#### Scenario: with size xl and text

- **WHEN** `size` is `xl` and `text` is `3`
- **THEN** the side padding of the badge is the widest (`px-1`)
- **AND** its text is a step larger than lg (`text-[0.6875rem]`)

#### Scenario: with size 2xl and text

- **WHEN** `size` is `2xl` and `text` is `3`
- **THEN** the side padding of the badge is the widest (`px-1`)
- **AND** its text is a step larger than lg (`text-[0.6875rem]`)

#### Scenario: with size 3xl and text

- **WHEN** `size` is `3xl` and `text` is `3`
- **THEN** the side padding of the badge is the widest (`px-1`)
- **AND** its text is the largest (`text-xs`)

### Requirement: Prop position

The chip MUST place its indicator over the corner of its content given by `position`: `top-right`, `bottom-right`, `top-left` or `bottom-left`, top-right by default. A dot and a badge MUST both overlap the content by half a dot, so a long text grows away from it. An unknown position MUST fall back to top-right.

#### Scenario: with position top-right

- **WHEN** `position` is `top-right`
- **THEN** the indicator sits over the top-right corner of the content (`bottom-(--chip-offset) left-(--chip-offset)`)

#### Scenario: with position bottom-right

- **WHEN** `position` is `bottom-right`
- **THEN** the indicator sits over the bottom-right corner of the content (`top-(--chip-offset) left-(--chip-offset)`)

#### Scenario: with position top-left

- **WHEN** `position` is `top-left`
- **THEN** the indicator sits over the top-left corner of the content (`right-(--chip-offset) bottom-(--chip-offset)`)

#### Scenario: with position bottom-left

- **WHEN** `position` is `bottom-left`
- **THEN** the indicator sits over the bottom-left corner of the content (`top-(--chip-offset) right-(--chip-offset)`)

#### Scenario: with position unknown

- **WHEN** `position` is not given, or not a position, like `center`
- **THEN** it looks like top-right

#### Scenario: with position and text

- **WHEN** `position` is any of its values and `text` is `99+`
- **THEN** the badge overlaps the content by half a dot, as much as the dot does (`[--chip-offset:calc(100%-var(--chip-dot-size)/2)]`)
- **AND** it grows away from the content

### Requirement: Prop show

`show`, true by default, MUST be passed to `ChipRoot`.

#### Scenario: with show

- **WHEN** `show` is false
- **THEN** `ChipRoot` receives it

#### Scenario: with show not given

- **WHEN** `show` is not given
- **THEN** `ChipRoot` receives `true`

### Requirement: Prop inset

The chip MUST place its indicator inside the corner given by `position`, against its edges, when `inset` is true, false by default. A long text MUST then grow over the content.

#### Scenario: with inset and position top-right

- **WHEN** `inset` is true and `position` is `top-right`
- **THEN** the indicator sits inside the top-right corner of the content (`top-0 right-0`)

#### Scenario: with inset and position bottom-right

- **WHEN** `inset` is true and `position` is `bottom-right`
- **THEN** the indicator sits inside the bottom-right corner of the content (`right-0 bottom-0`)

#### Scenario: with inset and position top-left

- **WHEN** `inset` is true and `position` is `top-left`
- **THEN** the indicator sits inside the top-left corner of the content (`top-0 left-0`)

#### Scenario: with inset and position bottom-left

- **WHEN** `inset` is true and `position` is `bottom-left`
- **THEN** the indicator sits inside the bottom-left corner of the content (`bottom-0 left-0`)

#### Scenario: with inset, position and text

- **WHEN** `inset` is true, `position` is any of its values and `text` is `99+`
- **THEN** the badge stays inside the corner, against its edges, as the dot does
- **AND** it grows over the content

#### Scenario: without inset

- **WHEN** `inset` is false or not given
- **THEN** the indicator sits over the corner, partly outside the content

### Requirement: Slot default

The `default` slot MUST render as the content of the chip, in a node that renders only when the slot is given. Content with a `z-index` MUST stay under the indicator.

#### Scenario: with default slot

- **WHEN** the default slot is given
- **THEN** the slot content shows in `ChipContent`, a `div` before the indicator
- **AND** what it holds sits in a row, centered vertically (`inline-flex items-center`)
- **AND** what it holds stays under the indicator, even with a `z-index`, like a focused Avatar (`isolate`)

#### Scenario: without default slot

- **WHEN** the default slot is not given
- **THEN** only the indicator shows, with no content node

### Requirement: Slot indicator

The `indicator` slot MUST render in the indicator, in place of `text`, and grow it into a badge.

#### Scenario: with indicator slot

- **WHEN** the indicator slot is given, with or without `text`
- **THEN** the slot content shows in the indicator, in place of the text
- **AND** the indicator is a badge, as with text

### Requirement: Behavior pointer

A press on the indicator MUST reach what is under it.

#### Scenario: pressing the indicator presses the content under it

- **WHEN** the content is a button and the user presses the indicator where it covers it
- **THEN** the button is clicked (`pointer-events-none` on the indicator)
