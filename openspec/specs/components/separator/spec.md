# Separator

## Purpose

A line that divides content, horizontal or vertical, with an optional label over it, in the colors, line types and sizes of the theme.

## Requirements

### Requirement: Default

The separator MUST render a horizontal, full-width, solid, sm line in the border color, decorative and with no label, when no props are given.

#### Scenario: default

- **WHEN** the separator renders with no props
- **THEN** it is horizontal and as wide as its container
- **AND** its line is in the border color, with no color variables
- **AND** it is solid and sm
- **AND** it is decorative, skipped by screen readers (`role="none"`)
- **AND** it has no label

### Requirement: Color

The separator MUST draw its line in the text tone `--<color>-text` of the theme token named by `color`. A token the theme does not define MUST fall back to neutral. A value that is not a token name MUST fall back to the border color.

#### Scenario: with color primary

- **WHEN** `color` is `primary`
- **THEN** its line is in the `--primary-text` tone

#### Scenario: with color neutral

- **WHEN** `color` is `neutral`
- **THEN** its line is in the `--neutral-text` tone

#### Scenario: with color info

- **WHEN** `color` is `info`
- **THEN** its line is in the `--info-text` tone

#### Scenario: with color success

- **WHEN** `color` is `success`
- **THEN** its line is in the `--success-text` tone

#### Scenario: with color warning

- **WHEN** `color` is `warning`
- **THEN** its line is in the `--warning-text` tone

#### Scenario: with color error

- **WHEN** `color` is `error`
- **THEN** its line is in the `--error-text` tone

#### Scenario: with color custom token

- **WHEN** `color` names a token of the user's own, like `custom`
- **THEN** its line is in `--custom-text`, derived from `--custom` when not set
- **AND** it is neutral where `--custom` is not defined

#### Scenario: with color not a token

- **WHEN** `color` is a CSS color, like `#db2777`
- **THEN** its line is in the border color

### Requirement: Type

The separator MUST draw its line after `type`: `solid`, `dashed` or `dotted`. An unknown type MUST fall back to solid.

#### Scenario: with type solid

- **WHEN** `type` is `solid`
- **THEN** its line is solid

#### Scenario: with type dashed

- **WHEN** `type` is `dashed`
- **THEN** its line is dashed

#### Scenario: with type dotted

- **WHEN** `type` is `dotted`
- **THEN** its line is dotted

#### Scenario: with type unknown

- **WHEN** `type` is not a type, like `double`
- **THEN** its line is solid

### Requirement: Size

The separator MUST set the thickness of its line after `size`: `xs`, `sm`, `md`, `lg` or `xl`. An unknown size MUST fall back to sm.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** its line is 1px thick

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** its line is 2px thick

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** its line is 3px thick

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** its line is 4px thick

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** its line is 5px thick

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it is sm

### Requirement: Orientation

The separator MUST run its line after `orientation`, `horizontal` or `vertical`, and mark it in `data-orientation`. A vertical separator MUST take the full height of its row, with its size as the line's width. An unknown orientation MUST fall back to horizontal.

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical`
- **THEN** it takes the full height of its row, top to bottom
- **AND** it is marked vertical (`data-orientation="vertical"`)

#### Scenario: with orientation vertical and size xs

- **WHEN** `orientation` is `vertical` and `size` is `xs`
- **THEN** its line is 1px wide

#### Scenario: with orientation vertical and size sm

- **WHEN** `orientation` is `vertical` and `size` is `sm`
- **THEN** its line is 2px wide

#### Scenario: with orientation vertical and size md

- **WHEN** `orientation` is `vertical` and `size` is `md`
- **THEN** its line is 3px wide

#### Scenario: with orientation vertical and size lg

- **WHEN** `orientation` is `vertical` and `size` is `lg`
- **THEN** its line is 4px wide

#### Scenario: with orientation vertical and size xl

- **WHEN** `orientation` is `vertical` and `size` is `xl`
- **THEN** its line is 5px wide

#### Scenario: with orientation unknown

- **WHEN** `orientation` is not an orientation, like `diagonal`
- **THEN** it is horizontal

### Requirement: Decorative

The separator MUST be announced as a separator, with its orientation, when `decorative` is false.

#### Scenario: with decorative false

- **WHEN** `decorative` is false
- **THEN** it is announced as a separator (`role="separator"`)
- **AND** it has its orientation (`aria-orientation="horizontal"`)

### Requirement: Label

The separator MUST show `label` over its line, on the page background. An empty label MUST render no label.

#### Scenario: with label

- **WHEN** `label` is `or`
- **THEN** the label shows over the line, on the page background
- **AND** it is 14px muted text

#### Scenario: with label empty

- **WHEN** `label` is empty
- **THEN** there is no label

### Requirement: Position

The separator MUST place its label along the line after `position`: `left`, `center` or `right`. An unknown position MUST fall back to center.

#### Scenario: with position left

- **WHEN** `position` is `left`
- **THEN** the label sits at the start of the line

#### Scenario: with position center

- **WHEN** `position` is `center`
- **THEN** the label sits in the middle of the line

#### Scenario: with position right

- **WHEN** `position` is `right`
- **THEN** the label sits at the end of the line

#### Scenario: with position unknown

- **WHEN** `position` is not a position, like `top`
- **THEN** the label sits in the middle of the line

### Requirement: Slots

The separator MUST render the `default` slot in its label. The slot MUST win over `label`.

#### Scenario: with default slot

- **WHEN** the default slot is given without `label`
- **THEN** the slot content shows in the label

#### Scenario: with default slot (label prop is ignored)

- **WHEN** the default slot is given along with `label`
- **THEN** the slot content shows in the label
