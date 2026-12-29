# Separator

## Purpose

A line that divides content, horizontal or vertical, with an optional label over it, in the colors, line types and sizes of the theme.

## Requirements

### Requirement: Base

Every separator MUST be ui-sdk's `Separator`, a line that centers what it holds across it.

#### Scenario: every separator

- **WHEN** the separator renders, whatever its props
- **THEN** its root is ui-sdk's `Separator`
- **AND** it centers what it holds across its line (`flex items-center`)

### Requirement: Prop label

The separator MUST show `label` over its line, on the page background and in front of what is next to the separator. Without `label` or the default slot, there MUST be no label.

#### Scenario: with label

- **WHEN** `label` is `or`
- **THEN** the label is a `span` that shows or
- **AND** it covers the line behind it with the page background (`bg-background`)
- **AND** it stays in front of what is next to the separator (`relative`)
- **AND** it has some side padding (`px-2`)
- **AND** it is small muted text (`text-sm text-muted-foreground`)
- **AND** it is on one line (`whitespace-nowrap`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given, without the default slot
- **THEN** there is no label

### Requirement: Prop orientation

The separator MUST run its line after `orientation`, `horizontal` or `vertical`, horizontal by default, and pass it to ui-sdk's `Separator`. A horizontal separator MUST be as wide as its container. A vertical separator MUST take the full height of its container or its row, with its size as the line's width and its label centered over it. An unknown orientation MUST fall back to horizontal, also in what ui-sdk's `Separator` receives.

#### Scenario: with orientation horizontal

- **WHEN** `orientation` is `horizontal`
- **THEN** it is as wide as its container (`w-full`)
- **AND** its line is its top border

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical`
- **THEN** ui-sdk's `Separator` receives it
- **AND** it is as tall as its container (`min-h-full`)
- **AND** it is as tall as its row (`self-stretch`)
- **AND** it is laid out as a column (`flex-col`)
- **AND** its line is its left border

#### Scenario: with orientation vertical and size xs

- **WHEN** `orientation` is `vertical` and `size` is `xs`
- **THEN** its line is the thinnest (`w-px border-l`)
- **AND** its label is pulled back by that thickness, so it stays centered over the line (`-ml-px`)

#### Scenario: with orientation vertical and size sm

- **WHEN** `orientation` is `vertical` and `size` is `sm`
- **THEN** its line is thin (`w-[2px] border-l-[2px]`)
- **AND** its label is pulled back by that thickness, so it stays centered over the line (`-ml-[2px]`)

#### Scenario: with orientation vertical and size md

- **WHEN** `orientation` is `vertical` and `size` is `md`
- **THEN** its line is medium (`w-[3px] border-l-[3px]`)
- **AND** its label is pulled back by that thickness, so it stays centered over the line (`-ml-[3px]`)

#### Scenario: with orientation vertical and size lg

- **WHEN** `orientation` is `vertical` and `size` is `lg`
- **THEN** its line is thick (`w-[4px] border-l-[4px]`)
- **AND** its label is pulled back by that thickness, so it stays centered over the line (`-ml-[4px]`)

#### Scenario: with orientation vertical and size xl

- **WHEN** `orientation` is `vertical` and `size` is `xl`
- **THEN** its line is the thickest (`w-[5px] border-l-[5px]`)
- **AND** its label is pulled back by that thickness, so it stays centered over the line (`-ml-[5px]`)

#### Scenario: with orientation unknown

- **WHEN** `orientation` is not given, or not an orientation, like `diagonal`
- **THEN** ui-sdk's `Separator` receives `horizontal`
- **AND** it looks like horizontal

### Requirement: Prop decorative

The separator MUST pass `decorative`, true by default, to ui-sdk's `Separator`. When it is false, `label` MUST name the separator. While it is true, or without `label`, the separator MUST have no name of its own, even with the default slot.

#### Scenario: with decorative

- **WHEN** `decorative` is true or not given, and `label` is `or`
- **THEN** ui-sdk's `Separator` receives it as true
- **AND** it has no name (no `aria-label`)

#### Scenario: without decorative

- **WHEN** `decorative` is false
- **THEN** ui-sdk's `Separator` receives it

#### Scenario: without decorative and with label

- **WHEN** `decorative` is false and `label` is `or`
- **THEN** it is named by its label (`aria-label="or"`)

#### Scenario: without decorative and with label empty

- **WHEN** `decorative` is false and `label` is empty or not given, with or without the default slot
- **THEN** it has no name (no `aria-label`)

### Requirement: Prop type

The separator MUST draw its line after `type`: `solid`, `dashed` or `dotted`, solid by default. An unknown type MUST fall back to solid.

#### Scenario: with type solid

- **WHEN** `type` is `solid`
- **THEN** its line is solid (`border-solid`)

#### Scenario: with type dashed

- **WHEN** `type` is `dashed`
- **THEN** its line is dashed (`border-dashed`)

#### Scenario: with type dotted

- **WHEN** `type` is `dotted`
- **THEN** its line is dotted (`border-dotted`)

#### Scenario: with type unknown

- **WHEN** `type` is not given, or not a type, like `double`
- **THEN** it looks like solid

### Requirement: Prop size

The separator MUST set the thickness of its line after `size`: `xs`, `sm`, `md`, `lg` or `xl`, sm by default, and keep its label centered over it. An unknown size MUST fall back to sm.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** its line is the thinnest (`h-px border-t`)
- **AND** its label is pulled back by that thickness, so it stays centered over the line (`-mt-px`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** its line is thin (`h-[2px] border-t-[2px]`)
- **AND** its label is pulled back by that thickness, so it stays centered over the line (`-mt-[2px]`)

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** its line is medium (`h-[3px] border-t-[3px]`)
- **AND** its label is pulled back by that thickness, so it stays centered over the line (`-mt-[3px]`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** its line is thick (`h-[4px] border-t-[4px]`)
- **AND** its label is pulled back by that thickness, so it stays centered over the line (`-mt-[4px]`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** its line is the thickest (`h-[5px] border-t-[5px]`)
- **AND** its label is pulled back by that thickness, so it stays centered over the line (`-mt-[5px]`)

#### Scenario: with size unknown

- **WHEN** `size` is not given, or not a size, like `xxl`
- **THEN** it looks like sm

### Requirement: Prop color

Without `color`, the separator MUST draw its line in the border color. With `color` naming a token, it MUST set `--separator-color` (the fill `--<color>`), `--separator-color-foreground` (`--<color>-foreground`) and `--separator-color-text` (`--<color>-text`) on its root and draw its line in the text tone. An empty or blank `color`, or one that is not a token of the theme, like a CSS color, MUST leave the border color.

#### Scenario: with color primary

- **WHEN** `color` is `primary`
- **THEN** its root sets the `--primary` tokens
- **AND** its line is in their text tone (`border-(--separator-color-text,var(--border))`)

#### Scenario: with color neutral

- **WHEN** `color` is `neutral`
- **THEN** its root sets the `--neutral` tokens
- **AND** its line is in their text tone (`border-(--separator-color-text,var(--border))`)

#### Scenario: with color info

- **WHEN** `color` is `info`
- **THEN** its root sets the `--info` tokens
- **AND** its line is in their text tone (`border-(--separator-color-text,var(--border))`)

#### Scenario: with color success

- **WHEN** `color` is `success`
- **THEN** its root sets the `--success` tokens
- **AND** its line is in their text tone (`border-(--separator-color-text,var(--border))`)

#### Scenario: with color warning

- **WHEN** `color` is `warning`
- **THEN** its root sets the `--warning` tokens
- **AND** its line is in their text tone (`border-(--separator-color-text,var(--border))`)

#### Scenario: with color error

- **WHEN** `color` is `error`
- **THEN** its root sets the `--error` tokens
- **AND** its line is in their text tone (`border-(--separator-color-text,var(--border))`)

#### Scenario: with color custom token

- **WHEN** `color` names a token the user adds to the theme, like `custom`
- **THEN** its root sets `--custom`, `--custom-foreground` and `--custom-text`
- **AND** its line is in their text tone (`border-(--separator-color-text,var(--border))`)

#### Scenario: with color unknown

- **WHEN** `color` is not given, empty, blank like `'  '`, or not a token of the theme, like `missing` or `#db2777`
- **THEN** its line is in the border color (`--border`)

### Requirement: Prop position

The separator MUST place its label along the line after `position`: `start`, `center` or `end`, center by default. An unknown position MUST fall back to center.

#### Scenario: with position start

- **WHEN** `position` is `start`, with a label
- **THEN** the label sits at the start of the line, its top when vertical (`justify-start`)

#### Scenario: with position center

- **WHEN** `position` is `center`, with a label
- **THEN** the label sits in the middle of the line (`justify-center`)

#### Scenario: with position end

- **WHEN** `position` is `end`, with a label
- **THEN** the label sits at the end of the line, its bottom when vertical (`justify-end`)

#### Scenario: with position unknown

- **WHEN** `position` is not given, or not a position, like `left`, with a label
- **THEN** it looks like center

### Requirement: Slot default

The `default` slot MUST render in the label, in place of `label`, and the label MUST render when either the slot or `label` is given.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `label`
- **THEN** the slot content shows in the label, in place of its text
