# ButtonGroup anatomy

## Purpose

The single part of a button group: a root announced as a group, marked with the direction its buttons run in.

## Requirements

### Requirement: Base

The root MUST always be a group and mark its orientation.

#### Scenario: every button group

- **WHEN** the root renders, whatever its options
- **THEN** it is a group (`role="group"`)
- **AND** it is marked with its orientation (`data-orientation`)

### Requirement: Prop orientation

The root MUST be marked with `orientation`, horizontal by default.

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical`
- **THEN** the root is marked as vertical (`data-orientation="vertical"`)

#### Scenario: without orientation

- **WHEN** `orientation` is not given
- **THEN** the root is marked as horizontal (`data-orientation="horizontal"`)
