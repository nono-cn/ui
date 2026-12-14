# Chip

## Purpose

A dot or a small badge over a corner of its content, to flag it or count something on it, in the colors and sizes of the theme.

## Requirements

### Requirement: Common

Every chip MUST render its content in a box that is the positioning context of its indicator, a round dot in its color, set off from the content by a ring in the page background.

#### Scenario: every chip

- **WHEN** the chip renders with its content, whatever its props
- **THEN** it is a box that centers its content and does not shrink, a positioning context for the indicator (`relative inline-flex shrink-0 items-center justify-center`)
- **AND** the indicator is round, placed over the content, filled with the color and surrounded by a ring in the page background (`absolute rounded-full bg-(--chip-color) ring-2 ring-background`)
- **AND** it overlaps the content by half a dot, so a badge with a long text grows outwards (`[--chip-offset:calc(100%-var(--chip-dot-size)/2)]`)

### Requirement: Text

The chip MUST grow its dot into a badge that shows `text`, growing away from the content. Zero MUST count as a value; an empty or missing text MUST leave a plain dot.

#### Scenario: with text

- **WHEN** `text` is `99+`
- **THEN** the indicator is a badge with 99+, taller and at least as wide as the dot is tall plus a little room (`inline-flex h-[calc(var(--chip-dot-size)+0.5rem)] min-w-[calc(var(--chip-dot-size)+0.5rem)] items-center justify-center`)
- **AND** its text is in the color's foreground, medium weight, on one line, with figures of the same width (`text-(--chip-color-foreground) font-medium whitespace-nowrap tabular-nums`)

#### Scenario: with text zero

- **WHEN** `text` is `0`
- **THEN** the indicator is a badge with 0

#### Scenario: with text empty

- **WHEN** `text` is empty or not given
- **THEN** the indicator is a plain dot, as big as the dot size (`size-(--chip-dot-size)`)

### Requirement: Color

The chip MUST take its color from the token named by `color`, primary by default, and set it on its root as `--chip-color` (the fill `--<color>`), `--chip-color-foreground` (`--<color>-foreground`) and `--chip-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** `--chip-color`, `--chip-color-foreground` and `--chip-color-text` are `--primary`, `--primary-foreground` and `--primary-text`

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

The chip MUST set the size of its dot after `size`, from `3xs` to `3xl`, md by default, as `--chip-dot-size`, and with text, the side padding and text size of its badge. An unknown size MUST fall back to md.

#### Scenario: with size 3xs

- **WHEN** `size` is `3xs`
- **THEN** the dot is the smallest (`[--chip-dot-size:--spacing(1)]`)

#### Scenario: with size 2xs

- **WHEN** `size` is `2xs`
- **THEN** the dot is a step larger (`[--chip-dot-size:--spacing(1.25)]`)

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** the dot is a step larger (`[--chip-dot-size:--spacing(1.5)]`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** the dot is a step larger (`[--chip-dot-size:--spacing(1.75)]`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** the dot is medium (`[--chip-dot-size:--spacing(2)]`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** the dot is a step larger (`[--chip-dot-size:--spacing(2.25)]`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** the dot is a step larger (`[--chip-dot-size:--spacing(2.5)]`)

#### Scenario: with size 2xl

- **WHEN** `size` is `2xl`
- **THEN** the dot is a step larger (`[--chip-dot-size:--spacing(2.75)]`)

#### Scenario: with size 3xl

- **WHEN** `size` is `3xl`
- **THEN** the dot is the largest (`[--chip-dot-size:--spacing(3)]`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

#### Scenario: with size 3xs and text

- **WHEN** `size` is `3xs` and `text` is set
- **THEN** the badge has the tightest padding and the smallest text (`px-0.5 text-[0.5rem]`)

#### Scenario: with size 2xs and text

- **WHEN** `size` is `2xs` and `text` is set
- **THEN** the badge has the tightest padding and the smallest text (`px-0.5 text-[0.5rem]`)

#### Scenario: with size xs and text

- **WHEN** `size` is `xs` and `text` is set
- **THEN** the badge has a tight padding and tiny text (`px-0.75 text-[0.5625rem]`)

#### Scenario: with size sm and text

- **WHEN** `size` is `sm` and `text` is set
- **THEN** the badge has a tight padding and tiny text (`px-0.75 text-[0.5625rem]`)

#### Scenario: with size md and text

- **WHEN** `size` is `md` and `text` is set
- **THEN** the badge has a small padding and tiny text (`px-1 text-[0.625rem]`)

#### Scenario: with size lg and text

- **WHEN** `size` is `lg` and `text` is set
- **THEN** the badge has a small padding and tiny text (`px-1 text-[0.625rem]`)

#### Scenario: with size xl and text

- **WHEN** `size` is `xl` and `text` is set
- **THEN** the badge has a small padding and small text (`px-1 text-[0.6875rem]`)

#### Scenario: with size 2xl and text

- **WHEN** `size` is `2xl` and `text` is set
- **THEN** the badge has a small padding and small text (`px-1 text-[0.6875rem]`)

#### Scenario: with size 3xl and text

- **WHEN** `size` is `3xl` and `text` is set
- **THEN** the badge has a small padding and extra small text (`px-1 text-xs`)

### Requirement: Position

The chip MUST place its indicator on the corner of the content given by `position`: `top-right`, `bottom-right`, `top-left` or `bottom-left`, top-right by default, overlapping the content by half a dot. An unknown position MUST fall back to top-right.

#### Scenario: with position top-right

- **WHEN** `position` is `top-right` or not given
- **THEN** the indicator sits on the top-right corner, half outside the content (`bottom-(--chip-offset) left-(--chip-offset)`)

#### Scenario: with position bottom-right

- **WHEN** `position` is `bottom-right`
- **THEN** the indicator sits on the bottom-right corner, half outside the content (`top-(--chip-offset) left-(--chip-offset)`)

#### Scenario: with position top-left

- **WHEN** `position` is `top-left`
- **THEN** the indicator sits on the top-left corner, half outside the content (`right-(--chip-offset) bottom-(--chip-offset)`)

#### Scenario: with position bottom-left

- **WHEN** `position` is `bottom-left`
- **THEN** the indicator sits on the bottom-left corner, half outside the content (`top-(--chip-offset) right-(--chip-offset)`)

#### Scenario: with position unknown

- **WHEN** `position` is not a position, like `center`
- **THEN** it looks like top-right

### Requirement: Show

The chip MUST render its indicator only while `show` is true, true by default.

#### Scenario: with show

- **WHEN** `show` is true or not given
- **THEN** the indicator shows

#### Scenario: without show

- **WHEN** `show` is false
- **THEN** only the content shows, with no indicator

### Requirement: Inset

The chip MUST place its indicator inside the corner of the content given by `position` when `inset` is true, false by default, instead of half outside it.

#### Scenario: with inset and position top-right

- **WHEN** `inset` is true and `position` is `top-right`
- **THEN** the indicator sits inside the top-right corner (`top-0 right-0`)

#### Scenario: with inset and position bottom-right

- **WHEN** `inset` is true and `position` is `bottom-right`
- **THEN** the indicator sits inside the bottom-right corner (`right-0 bottom-0`)

#### Scenario: with inset and position top-left

- **WHEN** `inset` is true and `position` is `top-left`
- **THEN** the indicator sits inside the top-left corner (`top-0 left-0`)

#### Scenario: with inset and position bottom-left

- **WHEN** `inset` is true and `position` is `bottom-left`
- **THEN** the indicator sits inside the bottom-left corner (`bottom-0 left-0`)

### Requirement: Slots

The `default` slot MUST render as the content, with no content node without it. The `indicator` slot MUST render in the indicator, in place of `text`, and grow it into a badge.

#### Scenario: with default slot

- **WHEN** the default slot is given
- **THEN** the slot content shows in a centered box (`inline-flex items-center justify-center`)

#### Scenario: without default slot

- **WHEN** the default slot is not given
- **THEN** only the indicator shows, with no content node

#### Scenario: with indicator slot

- **WHEN** the indicator slot is given, with or without `text`
- **THEN** the slot content shows in the indicator, a badge, in place of the text

### Requirement: Reactivity

The chip MUST remove its indicator when `show` turns false and add it back when `show` turns true.

#### Scenario: show changes after mounting

- **WHEN** `show` turns false and then true again
- **THEN** the indicator is removed and then shows again

### Requirement: Anatomy

The chip anatomy MUST have three parts: the root and the content, rendered as a `div`, and the indicator, rendered as a `span`. It MUST hold `show` in its state, true by default, and render the indicator only while `show` is true.

#### Scenario: indicator shows by default

- **WHEN** the chip anatomy is created without the `show` option
- **THEN** its state has `show` true

#### Scenario: indicator is not present when show is false

- **WHEN** the `show` option is false
- **THEN** the indicator part is not present
