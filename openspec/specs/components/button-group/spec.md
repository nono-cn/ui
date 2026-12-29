# ButtonGroup

## Purpose

A row or column of buttons joined into one control: their borders overlap, only the outer corners stay rounded, and every button takes the group's size. It is made for our `Button`: it neither filters nor adapts anything else in it.

## Requirements

### Requirement: Base

Every button group MUST render as a `div` that sits in a line of text, as wide as its buttons, with a focused button above its neighbours.

#### Scenario: every button group

- **WHEN** the button group renders, whatever its props
- **THEN** it is a `div`
- **AND** it sits in a line of text, as wide as its buttons (`inline-flex`)
- **AND** a button with keyboard focus rises above its neighbours, so its ring is not covered (`*:focus-visible:z-1`)

### Requirement: Prop size

The button group MUST give every button inside it its `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size

- **WHEN** `size` is `xs`, `sm`, `md`, `lg` or `xl`
- **THEN** every button in it has that size

#### Scenario: with size unknown

- **WHEN** `size` is not given, or not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Prop orientation

The button group MUST lay out its buttons after `orientation`, `horizontal` or `vertical`, horizontal by default, and pass it to `ButtonGroupRoot`. A horizontal group MUST be a row. A vertical group MUST be a column with every button as wide as the widest, also one with only an icon. In both, the borders of neighbouring buttons MUST overlap and only the outer corners of the group MUST be rounded. An unknown orientation MUST fall back to horizontal.

#### Scenario: with orientation

- **WHEN** `orientation` is given
- **THEN** `ButtonGroupRoot` receives it

#### Scenario: with orientation horizontal

- **WHEN** `orientation` is `horizontal`
- **THEN** its buttons sit in a row (`inline-flex`)
- **AND** its buttons overlap by their border (`-space-x-px`)
- **AND** only the outer corners of the row are rounded, also from right to left (`*:not-first:rounded-s-none *:not-last:rounded-e-none`)

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical`
- **THEN** its buttons sit in a column (`flex-col`)
- **AND** every button is as wide as the widest, also one with only an icon (`*:min-w-full`)
- **AND** its buttons overlap by their border (`-space-y-px`)
- **AND** only the outer corners of the column are rounded (`*:not-first:rounded-t-none *:not-last:rounded-b-none`)

#### Scenario: with orientation unknown

- **WHEN** `orientation` is not given, or not an orientation, like `diagonal`
- **THEN** it looks like horizontal

### Requirement: Slot default

The `default` slot MUST render as the buttons of the group, with nothing around them. A single button MUST keep all its corners rounded.

#### Scenario: with default slot

- **WHEN** the default slot has buttons
- **THEN** they show in the button group, with nothing around them

#### Scenario: with default slot and one button

- **WHEN** the default slot has a single button
- **THEN** all its corners stay rounded (`*:not-first` and `*:not-last` leave it out)
