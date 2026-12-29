# ButtonGroup anatomy

## Purpose

The single part of a button group: a root announced as a group, marked with the direction its buttons run in.

## Requirements

### Requirement: Prop orientation

The root MUST be marked with `orientation`, horizontal by default.

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical`
- **THEN** the root is marked as vertical (`data-orientation="vertical"`)

#### Scenario: without orientation

- **WHEN** `orientation` is not given
- **THEN** the root is marked as horizontal (`data-orientation="horizontal"`)

### Requirement: Part root

The root MUST always be a group.

#### Scenario: every root part

- **WHEN** the root renders, whatever its props
- **THEN** it is a group (`role="group"`)
