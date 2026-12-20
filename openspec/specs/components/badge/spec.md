# Badge

## Purpose

A small label that marks or counts something: a text with optional icons on either side, in the variants, colors and sizes of the theme.

## Requirements

### Requirement: Base

Every badge MUST render as a span as wide as its content, with a border and rounded corners, laying out its icons and label in a row on one line.

#### Scenario: every badge

- **WHEN** the badge renders, whatever its props
- **THEN** it is a span as wide as its content that does not shrink, with a border and rounded corners (`inline-flex w-fit shrink-0 overflow-hidden rounded-md border`)
- **AND** its icons and label sit in a centered row (`items-center justify-center`)
- **AND** its text is medium weight and on one line (`font-medium whitespace-nowrap`)

### Requirement: Prop label

The badge MUST render `label` after its leading icon. An empty or missing `label` MUST render no label.

#### Scenario: with label

- **WHEN** `label` is `Badge`
- **THEN** the label shows Badge

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no label, and the badge is empty

### Requirement: Prop variant

The badge MUST style its border, background and text after `variant`: `solid`, `outline`, `plain`, `subtle` or `soft`, solid by default. An unknown variant MUST fall back to solid.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid` or not given
- **THEN** it has no visible border (`border-transparent`)
- **AND** it is filled with the color, with its text in the color's foreground (`bg-(--badge-color) text-(--badge-color-foreground)`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the text tone at 40% (`border-(--badge-color-text)/40`)
- **AND** it has no background, with its text in the text tone (`bg-transparent text-(--badge-color-text)`)

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it has no background, with its text in the text tone (`bg-transparent text-(--badge-color-text)`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the text tone at 20% (`border-(--badge-color-text)/20`)
- **AND** its background is the color at 10%, with its text in the text tone (`bg-(--badge-color)/10 text-(--badge-color-text)`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border (`border-transparent`)
- **AND** its background is the color at 10%, with its text in the text tone (`bg-(--badge-color)/10 text-(--badge-color-text)`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like solid

### Requirement: Prop color

The badge MUST take its color from the token named by `color`, primary by default, and set it on its root as `--badge-color` (the fill `--<color>`), `--badge-color-foreground` (`--<color>-foreground`) and `--badge-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** `--badge-color`, `--badge-color-foreground` and `--badge-color-text` are `--primary`, `--primary-foreground` and `--primary-text`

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

### Requirement: Prop size

The badge MUST set its text size, side padding and gap, and the box of its icons, after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it has extra small text, the tightest padding and gap (`gap-0.5 px-0.5 text-xs`)
- **AND** its icon boxes are the smallest (`size-3`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it has small text, the tightest padding and gap (`gap-0.5 px-0.5 text-sm`)
- **AND** its icon boxes are small (`size-4`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it has base text, a small padding and gap (`gap-1 px-1 text-base`)
- **AND** its icon boxes are medium (`size-5`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it has large text, more padding and gap (`gap-1.5 px-2 text-lg`)
- **AND** its icon boxes are large (`size-6`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it has extra large text, the widest padding and gap (`gap-2 px-2.5 text-xl`)
- **AND** its icon boxes are the largest (`size-7`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Prop icon

The badge MUST render `icon` before the label, in a box of its size that it fills. Without `icon`, there MUST be no leading box.

#### Scenario: with icon

- **WHEN** `icon` is `heart`
- **THEN** the heart icon shows before the label, in a centered box that does not shrink (`inline-flex shrink-0 items-center justify-center`), filling it (`size-full`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given
- **THEN** there is no leading box

### Requirement: Prop trailingIcon

The badge MUST render `trailingIcon` after the label, in a box of its size that it fills. Without `trailingIcon`, there MUST be no trailing box.

#### Scenario: with trailingIcon

- **WHEN** `trailingIcon` is `chevronDown`
- **THEN** the chevron icon shows after the label, in a centered box that does not shrink (`inline-flex shrink-0 items-center justify-center`), filling it (`size-full`)

#### Scenario: with trailingIcon empty

- **WHEN** `trailingIcon` is empty or not given
- **THEN** there is no trailing box

### Requirement: Slot default

The `default` slot MUST render in place of the label, and its node MUST render when either the slot or `label` is given.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `label`
- **THEN** the slot content shows in the label, in place of its text

### Requirement: Slot leading

The `leading` slot MUST render in place of the icon, and its node MUST render when either the slot or `icon` is given.

#### Scenario: with leading slot

- **WHEN** the leading slot is given, with or without `icon`
- **THEN** the slot content shows in the leading box, in place of the icon

### Requirement: Slot trailing

The `trailing` slot MUST render in place of the trailing icon, and its node MUST render when either the slot or `trailingIcon` is given.

#### Scenario: with trailing slot

- **WHEN** the trailing slot is given, with or without `trailingIcon`
- **THEN** the slot content shows in the trailing box, in place of the trailing icon
