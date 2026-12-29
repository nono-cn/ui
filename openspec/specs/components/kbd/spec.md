# Kbd

## Purpose

A keyboard key or shortcut, written the way the user's platform names its keys, in the variants, colors and sizes of the theme.

## Requirements

### Requirement: Base

Every kbd MUST render as a `kbd` as wide as its content, with a border, rounded corners and a small side padding, showing its text centered, on one line, in the code font, medium weight and uppercase. It MUST NOT shrink, and page translators MUST leave its text as it is.

#### Scenario: every kbd

- **WHEN** the kbd renders, whatever its props
- **THEN** it is a `kbd`
- **AND** page translators leave its text as it is (`translate="no"`)
- **AND** it sits in a line of text (`inline-flex`)
- **AND** it is as wide as its content (`w-fit`)
- **AND** it does not shrink (`shrink-0`)
- **AND** it centers its content (`items-center justify-center`)
- **AND** it sets the nodes it holds a little apart (`gap-1`)
- **AND** it has a small side padding (`px-1`)
- **AND** it has a border and rounded corners (`rounded-md border`)
- **AND** its text stays on one line (`whitespace-nowrap`)
- **AND** its text is in the code font (`font-mono`)
- **AND** its text is medium weight (`font-medium`)
- **AND** its text is uppercase (`uppercase`)

### Requirement: Prop shortcut

The kbd MUST show `shortcut` as `useShortcut` writes it in `text`. Without `shortcut` or the default slot, it MUST be an empty kbd.

#### Scenario: with shortcut

- **WHEN** `shortcut` is given, like `mod+k`
- **THEN** it shows the `text` that `useShortcut` gives for it

#### Scenario: with shortcut empty

- **WHEN** `shortcut` is empty or not given, without the default slot
- **THEN** it is an empty kbd, with no text

### Requirement: Prop variant

The kbd MUST style its border, background and text after `variant`: `solid`, `outline`, `soft` or `subtle`, subtle by default. An unknown variant MUST fall back to subtle.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it is filled with the color (`bg-(--kbd-color)`)
- **AND** its text is in the color's foreground (`text-(--kbd-color-foreground)`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the text tone at 40% (`border-(--kbd-color-text)/40`)
- **AND** it has no background (`bg-transparent`)
- **AND** its text is in the text tone (`text-(--kbd-color-text)`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border (`border-transparent`)
- **AND** its background is the color at 10% (`bg-(--kbd-color)/10`)
- **AND** its text is in the text tone (`text-(--kbd-color-text)`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the text tone at 20% (`border-(--kbd-color-text)/20`)
- **AND** its background is the color at 10% (`bg-(--kbd-color)/10`)
- **AND** its text is in the text tone (`text-(--kbd-color-text)`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not given, or not a variant, like `ghost`
- **THEN** it looks like subtle

### Requirement: Prop color

The kbd MUST take its color from the token named by `color`, neutral by default, and set it on its root as `--kbd-color` (the fill `--<color>`), `--kbd-color-foreground` (`--<color>-foreground`) and `--kbd-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to neutral for the fill, with its foreground and text tone derived from it; an empty value or one that is not a token name, like a CSS color, MUST fall back to neutral.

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
- **THEN** it looks like neutral

### Requirement: Prop size

The kbd MUST set its height, minimum width and text size after `size`: `sm`, `md` or `lg`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it is the smallest (`h-4`)
- **AND** it is at least as wide as it is tall (`min-w-4`)
- **AND** it has the tiniest text (`text-[0.625rem]`)

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** it is medium (`h-5`)
- **AND** it is at least as wide as it is tall (`min-w-5`)
- **AND** it has tiny text (`text-[0.6875rem]`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it is the largest (`h-6`)
- **AND** it is at least as wide as it is tall (`min-w-6`)
- **AND** it has extra small text (`text-xs`)

#### Scenario: with size unknown

- **WHEN** `size` is not given, or not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Slot default

The `default` slot MUST render in place of the shortcut text. The kbd MUST pass it the shortcut as it would show it, `text`.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `shortcut`
- **THEN** the slot content shows in place of the shortcut text
- **AND** it receives `text`, the shortcut as the kbd shows it without the slot
