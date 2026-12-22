# ButtonGroup

## Purpose

A row or column of buttons joined into one control: their borders overlap, only the outer corners stay rounded, and every button takes the group's size.

## Requirements

### Requirement: Base

Every button group MUST render as a `div` announced as a group, with a focused button above its neighbours.

#### Scenario: every button group

- **WHEN** the button group renders, whatever its props
- **THEN** it is a `div` announced as a group (`role="group"`), marked with its orientation (`data-orientation`)
- **AND** a button with keyboard focus rises above its neighbours, so its ring is not covered (`relative *:focus-visible:z-1`)

### Requirement: Prop size

The button group MUST set the size of every button inside it after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default, over the button's own size. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** every button in it is xs

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** every button in it is sm

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** every button in it is md

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** every button in it is lg

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** every button in it is xl

#### Scenario: with size and a button of its own size

- **WHEN** `size` is `lg` and a button in it sets `size` `xs`
- **THEN** that button is lg, the group's size

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** every button in it is md

### Requirement: Prop orientation

The button group MUST lay out its buttons after `orientation`: in a row when `horizontal`, by default, or in a column when `vertical`, overlapping their borders and rounding only the outer corners. An unknown orientation MUST fall back to horizontal.

#### Scenario: with orientation horizontal

- **WHEN** `orientation` is `horizontal` or not given
- **THEN** it is marked horizontal (`data-orientation="horizontal"`)
- **AND** it is a row as wide as its buttons, which overlap by their border (`inline-flex -space-x-px`)
- **AND** only the outer corners of the row are rounded (`*:not-first:rounded-s-none *:not-last:rounded-e-none`)

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical`
- **THEN** it is marked vertical (`data-orientation="vertical"`)
- **AND** it is a column, with its buttons overlapping by their border (`flex flex-col -space-y-px`)
- **AND** only the outer corners of the column are rounded (`*:not-first:rounded-t-none *:not-last:rounded-b-none`)

#### Scenario: with orientation unknown

- **WHEN** `orientation` is not an orientation, like `diagonal`
- **THEN** it looks like horizontal

### Requirement: Slot default

The button group MUST show the default slot, its buttons, inside it.

#### Scenario: with default slot

- **WHEN** the default slot is given
- **THEN** its content shows in the button group, with nothing around it
