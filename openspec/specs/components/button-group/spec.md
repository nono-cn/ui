# ButtonGroup

## Purpose

A row or column of buttons joined into one control: their borders overlap, only the outer corners are rounded, and they all take the group's size.

## Requirements

### Requirement: Common

Every button group MUST render as a group whose buttons overlap their borders and only round their outer corners. A focused button MUST show above its neighbors.

#### Scenario: every button group

- **WHEN** the button group renders with three buttons, whatever its props
- **THEN** it is a group (`role="group"`), marked with its orientation (`data-orientation`)
- **AND** a focused button shows above its neighbors (`relative *:focus-visible:z-1`)

### Requirement: Size

The button group MUST give its buttons the size in `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default, over their own size. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** the buttons are xs

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** the buttons are sm

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** the buttons are md

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** the buttons are lg

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** the buttons are xl

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

#### Scenario: with size and buttons with their own size

- **WHEN** `size` is `lg` and the buttons set their own `xs` and `xl` sizes
- **THEN** the buttons are lg

### Requirement: Orientation

The button group MUST lay out its buttons after `orientation`, `horizontal` or `vertical`, horizontal by default, and mark it in `data-orientation`. An unknown orientation MUST fall back to horizontal.

#### Scenario: with orientation horizontal

- **WHEN** `orientation` is `horizontal` or not given
- **THEN** the buttons sit in a row, their borders overlapping (`inline-flex -space-x-px`)
- **AND** only the outer corners are rounded: the start ones of the first button and the end ones of the last (`*:not-first:rounded-s-none *:not-last:rounded-e-none`)
- **AND** it is marked horizontal (`data-orientation="horizontal"`)

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical`
- **THEN** the buttons sit in a column, their borders overlapping (`flex flex-col -space-y-px`)
- **AND** only the outer corners are rounded: the top ones of the first button and the bottom ones of the last (`*:not-first:rounded-t-none *:not-last:rounded-b-none`)
- **AND** it is marked vertical (`data-orientation="vertical"`)

#### Scenario: with orientation unknown

- **WHEN** `orientation` is not an orientation, like `diagonal`
- **THEN** it looks like horizontal

### Requirement: Anatomy

The button group anatomy MUST have one part, the root, rendered as a `div` with the `group` role. It MUST hold the orientation in its state and in `data-orientation`, horizontal by default, and follow the `orientation` option as it changes.

#### Scenario: root is a group

- **WHEN** the root part renders
- **THEN** it has the group role (`role="group"`)

#### Scenario: root is horizontal by default

- **WHEN** the root part renders without the `orientation` option
- **THEN** its state and `data-orientation` are `horizontal`

#### Scenario: root takes the orientation option

- **WHEN** the `orientation` option is `vertical`
- **THEN** its state and `data-orientation` are `vertical`

#### Scenario: root follows the orientation option when it changes

- **WHEN** the `orientation` option changes from `horizontal` to `vertical`
- **THEN** its state and `data-orientation` become `vertical`

#### Scenario: root goes back to horizontal when the orientation option is removed

- **WHEN** the `orientation` option is removed after being `vertical`
- **THEN** its state and `data-orientation` go back to `horizontal`
