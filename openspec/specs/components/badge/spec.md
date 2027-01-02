# Badge

## Purpose

A small label that marks or counts something: a text with optional icons on either side, in the variants, colors and sizes of the theme.

## Requirements

### Requirement: Base

Every badge MUST render as a `span` as wide as its content, but never wider than its container, and at least as tall as a line of its text, with a border and rounded corners, laying out its icons and label in a row on one line.

#### Scenario: every badge

- **WHEN** the badge renders, whatever its props
- **THEN** it is a `span`
- **AND** it sits in a line of text, centered on it (`inline-flex align-middle`)
- **AND** it is as wide as its content (`w-fit`)
- **AND** it is never wider than its container (`max-w-full`)
- **AND** it is as tall with only an icon as with a label (`min-h-[calc(1lh+2px)]`)
- **AND** it has a border and rounded corners (`rounded-md border`)
- **AND** its icons and label sit in a row, centered vertically (`items-center`)
- **AND** its text is medium weight (`font-medium`)
- **AND** its text stays on one line (`whitespace-nowrap`)

### Requirement: Prop label

The badge MUST show `label`, a text or a number, as its text, cut with an ellipsis when it does not fit. With an empty or missing `label`, there MUST be no label.

#### Scenario: with label

- **WHEN** `label` is `Badge`
- **THEN** the label is a `span` that shows Badge

#### Scenario: with label number

- **WHEN** `label` is a number, `0` too
- **THEN** the label shows it

#### Scenario: with label too long

- **WHEN** `label` is longer than the room there is
- **THEN** the label ends in an ellipsis, inside the badge (`truncate`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no label

### Requirement: Prop variant

The badge MUST style its border, background and text after `variant`: `solid`, `outline`, `plain`, `subtle` or `soft`, solid by default. An unknown variant MUST fall back to solid.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it is filled with the color (`bg-(--badge-color)`)
- **AND** its text is in the color's foreground (`text-(--badge-color-foreground)`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the text tone at 40% (`border-(--badge-color-text)/40`)
- **AND** it has no background (`bg-transparent`)
- **AND** its text is in the text tone (`text-(--badge-color-text)`)

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it has no background (`bg-transparent`)
- **AND** its text is in the text tone (`text-(--badge-color-text)`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the text tone at 20% (`border-(--badge-color-text)/20`)
- **AND** its background is the color at 10% (`bg-(--badge-color)/10`)
- **AND** its text is in the text tone (`text-(--badge-color-text)`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border (`border-transparent`)
- **AND** its background is the color at 10% (`bg-(--badge-color)/10`)
- **AND** its text is in the text tone (`text-(--badge-color-text)`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not given, or not a variant, like `ghost`
- **THEN** it looks like solid

### Requirement: Prop color

The badge MUST take its color from the token named by `color`, primary by default, and set it on its root as `--badge-color` (the fill `--<color>`), `--badge-color-foreground` (`--<color>-foreground`) and `--badge-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; an empty value or one that is not a token name, like a CSS color, MUST fall back to primary.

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

The badge MUST set its text size, side padding and gap, and the box of its icons, after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it has extra small text (`text-xs`)
- **AND** its gap is the tightest (`gap-0.5`)
- **AND** its side padding is the tightest (`px-0.5`)
- **AND** its icon boxes are the smallest (`size-3`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it has small text (`text-sm`)
- **AND** its gap is the tightest (`gap-0.5`)
- **AND** its side padding is the tightest (`px-0.5`)
- **AND** its icon boxes are small (`size-4`)

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** it has base text (`text-base`)
- **AND** its gap is small (`gap-1`)
- **AND** its side padding is small (`px-1`)
- **AND** its icon boxes are medium (`size-5`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it has large text (`text-lg`)
- **AND** its gap is large (`gap-1.5`)
- **AND** its side padding is large (`px-2`)
- **AND** its icon boxes are large (`size-6`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it has extra large text (`text-xl`)
- **AND** its gap is the widest (`gap-2`)
- **AND** its side padding is the widest (`px-2.5`)
- **AND** its icon boxes are the largest (`size-7`)

#### Scenario: with size unknown

- **WHEN** `size` is not given, or not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Prop icon

The badge MUST show `icon` before the label, in our `Icon`, which fills a box of the size of the badge. With an empty or missing `icon`, there MUST be no leading box.

#### Scenario: with icon

- **WHEN** `icon` is `heart` and `label` is `Badge`
- **THEN** the leading box is a `span` before the label
- **AND** the box does not shrink (`shrink-0`)
- **AND** our `Icon` is inside it, and receives `heart`
- **AND** the icon fills its box (`size-full`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given
- **THEN** there is no leading box

### Requirement: Prop trailingIcon

The badge MUST show `trailingIcon` after the label, in our `Icon`, which fills a box of the size of the badge. With an empty or missing `trailingIcon`, there MUST be no trailing box.

#### Scenario: with trailingIcon

- **WHEN** `trailingIcon` is `chevronDown` and `label` is `Badge`
- **THEN** the trailing box is a `span` after the label
- **AND** the box does not shrink (`shrink-0`)
- **AND** our `Icon` is inside it, and receives `chevronDown`
- **AND** the icon fills its box (`size-full`)

#### Scenario: with trailingIcon empty

- **WHEN** `trailingIcon` is empty or not given
- **THEN** there is no trailing box

### Requirement: Prop ui

Every attribute a function of `ui` gives MUST reach its node, and no other, over the one the node already has. The ones a node excludes MUST NOT reach it.

#### Scenario: with ui

- **WHEN** a function of `ui` gives attributes, new ones like `data-*` or ones its node already has
- **THEN** `ui.root` reaches only the root, except the props of `BadgeRoot`
- **AND** `ui.leading` reaches only the leading box
- **AND** `ui.icon` reaches only our `Icon` in the leading box, except the props of `Icon`, `role` and `aria-hidden`
- **AND** `ui.label` reaches only the label
- **AND** `ui.trailing` reaches only the trailing box
- **AND** `ui.trailingIcon` reaches only our `Icon` in the trailing box, except the props of `Icon`, `role` and `aria-hidden`

### Requirement: Attrs

Every attribute given to the badge MUST reach its root, and no other node, over the one the root already has. The ones of `ui.root` MUST win over them.

#### Scenario: with attrs

- **WHEN** the badge is given attributes, new ones like `id` or ones its root already has like `class`
- **THEN** they reach only the root
- **AND** the ones that `ui.root` gives too are the ones of `ui.root`

### Requirement: Slot default

The badge MUST show the `default` slot in its label, in place of `label`, and without `label` too. A slot that shows nothing, without `label`, MUST leave no space.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `label`
- **THEN** the label shows the slot, without the text

#### Scenario: with default slot empty

- **WHEN** the default slot shows nothing and `label` is not given
- **THEN** the label is hidden and leaves no space (`empty:hidden`)

### Requirement: Slot leading

The badge MUST show the `leading` slot centered in the leading box, in place of `icon`, and without `icon` too. A slot that shows nothing, without `icon`, MUST leave no space.

#### Scenario: with leading slot

- **WHEN** the leading slot is given, with or without `icon`
- **THEN** the leading box shows the slot, without the icon
- **AND** the slot is centered in the box (`inline-flex items-center justify-center`)

#### Scenario: with leading slot empty

- **WHEN** the leading slot shows nothing and `icon` is not given
- **THEN** the leading box is hidden and leaves no space (`empty:hidden`)

### Requirement: Slot trailing

The badge MUST show the `trailing` slot centered in the trailing box, in place of `trailingIcon`, and without `trailingIcon` too. A slot that shows nothing, without `trailingIcon`, MUST leave no space.

#### Scenario: with trailing slot

- **WHEN** the trailing slot is given, with or without `trailingIcon`
- **THEN** the trailing box shows the slot, without the icon
- **AND** the slot is centered in the box (`inline-flex items-center justify-center`)

#### Scenario: with trailing slot empty

- **WHEN** the trailing slot shows nothing and `trailingIcon` is not given
- **THEN** the trailing box is hidden and leaves no space (`empty:hidden`)
