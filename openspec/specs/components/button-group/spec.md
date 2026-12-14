# ButtonGroup

## Purpose

A row or column of buttons joined into one control: their borders overlap, only the outer corners are rounded, and they all take the group's size.

## Requirements

### Requirement: Default

The group MUST render its buttons joined in a row, md, when no other props are given. A focused button MUST show above its neighbors.

#### Scenario: default

- **WHEN** the group renders with three buttons
- **THEN** it is a group (`role="group"`)
- **AND** the buttons sit in a row, their borders overlapping by 1px
- **AND** only the outer corners are rounded
- **AND** it is marked horizontal (`data-orientation="horizontal"`)
- **AND** a focused button shows above its neighbors
- **AND** the buttons are md

### Requirement: Size

The group MUST give its buttons the size in `size`: `xs`, `sm`, `md`, `lg` or `xl`, over their own size. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** the buttons are xs, 28px tall

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** the buttons are sm, 32px tall

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** the buttons are md, 36px tall

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** the buttons are lg, 40px tall

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** the buttons are xl, 44px tall

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** the buttons are md

#### Scenario: with size and buttons with their own size

- **WHEN** `size` is `lg` and the buttons set their own `xs` and `xl` sizes
- **THEN** the buttons ignore their own size and are lg, 40px tall

### Requirement: Orientation

The group MUST lay out its buttons after `orientation`, `horizontal` or `vertical`, and mark it in `data-orientation`. An unknown orientation MUST fall back to horizontal.

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical`
- **THEN** the buttons sit in a column, their borders overlapping by 1px
- **AND** only the outer corners are rounded: the top ones of the first button and the bottom ones of the last
- **AND** it is marked vertical (`data-orientation="vertical"`)

#### Scenario: with orientation unknown

- **WHEN** `orientation` is not an orientation, like `diagonal`
- **THEN** it is horizontal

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
