# Separator

## Purpose

A line that divides content, horizontal or vertical, with an optional label over it, in the colors, line types and sizes of the theme.

## Requirements

### Requirement: Base

Every separator MUST render as a div, a line drawn by its border that centers its label across it.

#### Scenario: every separator

- **WHEN** the separator renders, whatever its props
- **THEN** it is a `div`
- **AND** it centers its label across its line, pulled back by the line's thickness (`flex items-center`, with a negative `-mt-*` on the label, or `-ml-*` when vertical)

### Requirement: Prop label

The separator MUST show `label` over its line, on the page background. An empty or missing `label` MUST render no label.

#### Scenario: with label

- **WHEN** `label` is `or`
- **THEN** the label is a `span` that shows or
- **AND** it sits over the line, on the page background (`relative bg-background`)
- **AND** it has some side padding (`px-2`)
- **AND** it is small muted text (`text-sm text-muted-foreground`)
- **AND** it is on one line (`whitespace-nowrap`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no label

### Requirement: Prop orientation

The separator MUST run its line after `orientation`, `horizontal` or `vertical`, horizontal by default, and mark it in `data-orientation`. A vertical separator MUST take the full height of its row, with its size as the line's width. An unknown orientation MUST fall back to horizontal.

#### Scenario: with orientation horizontal

- **WHEN** `orientation` is `horizontal`
- **THEN** it is marked horizontal (`data-orientation="horizontal"`)
- **AND** it is as wide as its container (`w-full`)
- **AND** it is laid out as a row (`flex-row`)
- **AND** its line is its top border

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical`
- **THEN** it is marked vertical (`data-orientation="vertical"`)
- **AND** it takes the full height of its container or its row (`min-h-full self-stretch`)
- **AND** it is laid out as a column (`flex-col`)
- **AND** its line is its left border

#### Scenario: with orientation vertical and size xs

- **WHEN** `orientation` is `vertical` and `size` is `xs`
- **THEN** its line is the thinnest (`w-px border-l`)

#### Scenario: with orientation vertical and size sm

- **WHEN** `orientation` is `vertical` and `size` is `sm`
- **THEN** its line is thin (`w-[2px] border-l-[2px]`)

#### Scenario: with orientation vertical and size md

- **WHEN** `orientation` is `vertical` and `size` is `md`
- **THEN** its line is medium (`w-[3px] border-l-[3px]`)

#### Scenario: with orientation vertical and size lg

- **WHEN** `orientation` is `vertical` and `size` is `lg`
- **THEN** its line is thick (`w-[4px] border-l-[4px]`)

#### Scenario: with orientation vertical and size xl

- **WHEN** `orientation` is `vertical` and `size` is `xl`
- **THEN** its line is the thickest (`w-[5px] border-l-[5px]`)

#### Scenario: with orientation unknown

- **WHEN** `orientation` is not given, or not an orientation, like `diagonal`
- **THEN** it looks like horizontal

### Requirement: Prop decorative

While `decorative` is true, true by default, screen readers MUST skip the line and still read its label. When it is false, the separator MUST be announced as a separator, with its orientation and named by `label`.

#### Scenario: with decorative

- **WHEN** `decorative` is true or not given
- **THEN** screen readers skip the line (`role="none"`)
- **AND** they still read its label

#### Scenario: without decorative

- **WHEN** `decorative` is false
- **THEN** it is announced as a separator (`role="separator"`)
- **AND** it is announced with its orientation (`aria-orientation="horizontal"`)

#### Scenario: without decorative and with label

- **WHEN** `decorative` is false and `label` is `or`
- **THEN** it is named by its label (`aria-label="or"`)

#### Scenario: without decorative and with orientation vertical

- **WHEN** `decorative` is false and `orientation` is `vertical`
- **THEN** it is announced with its orientation (`aria-orientation="vertical"`)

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

The separator MUST set the thickness of its line after `size`: `xs`, `sm`, `md`, `lg` or `xl`, sm by default. An unknown size MUST fall back to sm.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** its line is the thinnest (`h-px border-t`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** its line is thin (`h-[2px] border-t-[2px]`)

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** its line is medium (`h-[3px] border-t-[3px]`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** its line is thick (`h-[4px] border-t-[4px]`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** its line is the thickest (`h-[5px] border-t-[5px]`)

#### Scenario: with size unknown

- **WHEN** `size` is not given, or not a size, like `xxl`
- **THEN** it looks like sm

### Requirement: Prop color

Without `color`, the separator MUST draw its line in the border color. With `color` naming a token, it MUST set `--separator-color` (the fill `--<color>`), `--separator-color-foreground` (`--<color>-foreground`) and `--separator-color-text` (`--<color>-text`) on its root and draw its line in the text tone. An empty or blank `color`, or one that is not a token of the theme, like a CSS color, MUST leave the border color.

#### Scenario: with color primary

- **WHEN** `color` is `primary`
- **THEN** its line uses the `--primary` tokens, in their text tone (`border-(--separator-color-text,var(--border))`)

#### Scenario: with color neutral

- **WHEN** `color` is `neutral`
- **THEN** its line uses the `--neutral` tokens, in their text tone (`border-(--separator-color-text,var(--border))`)

#### Scenario: with color info

- **WHEN** `color` is `info`
- **THEN** its line uses the `--info` tokens, in their text tone (`border-(--separator-color-text,var(--border))`)

#### Scenario: with color success

- **WHEN** `color` is `success`
- **THEN** its line uses the `--success` tokens, in their text tone (`border-(--separator-color-text,var(--border))`)

#### Scenario: with color warning

- **WHEN** `color` is `warning`
- **THEN** its line uses the `--warning` tokens, in their text tone (`border-(--separator-color-text,var(--border))`)

#### Scenario: with color error

- **WHEN** `color` is `error`
- **THEN** its line uses the `--error` tokens, in their text tone (`border-(--separator-color-text,var(--border))`)

#### Scenario: with color custom token

- **WHEN** `color` names a token the user adds to the theme, like `custom`
- **THEN** its line uses `--custom`, `--custom-foreground` and `--custom-text`, in their text tone (`border-(--separator-color-text,var(--border))`)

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
