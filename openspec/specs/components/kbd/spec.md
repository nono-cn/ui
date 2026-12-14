# Kbd

## Purpose

A keyboard key or shortcut, written the way the user's platform names its keys, in the variants, colors and sizes of the theme.

## Requirements

### Requirement: Common

Every kbd MUST render as a `kbd` as wide as its content, with a border and rounded corners, showing its text centered, monospace and uppercase.

#### Scenario: every kbd

- **WHEN** the kbd renders, whatever its props
- **THEN** it is a `kbd`
- **AND** it is as wide as its content, with its text centered (`inline-flex w-fit items-center justify-center gap-1`)
- **AND** it has a border and rounded corners (`rounded-md border`)
- **AND** its text is monospace, medium weight and uppercase (`font-mono font-medium uppercase`)

### Requirement: Shortcut

The kbd MUST show `shortcut` with `mod` as the modifier key of the platform, isolated so it reads left to right on right-to-left pages. An empty or missing `shortcut` MUST render an empty kbd.

#### Scenario: with shortcut

- **WHEN** `shortcut` is `k`
- **THEN** it shows K, isolated so it reads left to right on right-to-left pages (U+2066…U+2069)

#### Scenario: with shortcut mod+k

- **WHEN** `shortcut` is `mod+k`
- **THEN** mod shows as the platform's modifier: Ctrl+K in the test browser

#### Scenario: with shortcut empty

- **WHEN** `shortcut` is empty or not given
- **THEN** it is an empty kbd, with no text

### Requirement: Variant

The kbd MUST style its border, background and text after `variant`: `solid`, `outline`, `soft` or `subtle`, subtle by default. An unknown variant MUST fall back to subtle.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it is filled with the color, with its text in the color's foreground (`bg-(--kbd-color) text-(--kbd-color-foreground)`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the text tone at 40% (`border-(--kbd-color-text)/40`)
- **AND** it has no background, with its text in the text tone (`bg-transparent text-(--kbd-color-text)`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border (`border-transparent`)
- **AND** its background is the color at 10%, with its text in the text tone (`bg-(--kbd-color)/10 text-(--kbd-color-text)`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle` or not given
- **THEN** it has a border in the text tone at 20% (`border-(--kbd-color-text)/20`)
- **AND** its background is the color at 10%, with its text in the text tone (`bg-(--kbd-color)/10 text-(--kbd-color-text)`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like subtle

### Requirement: Color

The kbd MUST take its color from the token named by `color`, neutral by default, and set it on its root as `--kbd-color` (the fill `--<color>`), `--kbd-color-foreground` (`--<color>-foreground`) and `--kbd-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to neutral for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to neutral.

#### Scenario: with color primary

- **WHEN** `color` is `primary`
- **THEN** it uses the `--primary` tokens

#### Scenario: with color neutral

- **WHEN** `color` is `neutral` or not given
- **THEN** `--kbd-color`, `--kbd-color-foreground` and `--kbd-color-text` are `--neutral`, `--neutral-foreground` and `--neutral-text`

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
- **AND** where the theme does not define `--custom`, it is neutral

#### Scenario: with color not a token

- **WHEN** `color` is a CSS color, like `#db2777`
- **THEN** it is neutral

### Requirement: Size

The kbd MUST set its height, minimum width, side padding and text size after `size`: `sm`, `md` or `lg`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it is the smallest, with tiny text (`h-4 min-w-4 px-1 text-[10px]`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it is medium, with tiny text (`h-5 min-w-5 px-1 text-[11px]`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it is the largest, with extra small text (`h-6 min-w-6 px-1 text-xs`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Slots

The `default` slot MUST render in place of the shortcut text.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `shortcut`
- **THEN** the slot content shows in place of the shortcut text

### Requirement: Slot props

The kbd MUST pass the `default` slot the shortcut as it would show it, `text`.

#### Scenario: default slot receives the text

- **WHEN** the default slot is given and `shortcut` is `mod+k`
- **THEN** the slot receives `text`, the same text the kbd shows without the slot

### Requirement: Reactivity

The kbd MUST update its text when `shortcut` changes.

#### Scenario: shortcut changes after mounting

- **WHEN** `shortcut` changes from `k` to `j`
- **THEN** it shows J

### Requirement: Anatomy

The kbd anatomy MUST have one part, the root, rendered as a `kbd`.

#### Scenario: root is a kbd

- **WHEN** the root part renders
- **THEN** it is a `kbd`
