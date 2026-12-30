# Bubble anatomy

## Purpose

The parts of a chat message: a root that marks which side of its row it sits on, its content, and its reactions, which mark which edge of the content they sit on and where along it.

## Requirements

### Requirement: Part root

The root MUST be marked with its `align`, start by default.

#### Scenario: with align end

- **WHEN** the root's `align` is `end`
- **THEN** the root is marked as end (`data-align="end"`)

#### Scenario: without align

- **WHEN** the root's `align` is not given
- **THEN** the root is marked as start (`data-align="start"`)

### Requirement: Part reactions

The reactions MUST be marked with their `side`, bottom by default, and with their `align`, end by default, whatever the align of the root.

#### Scenario: with side top

- **WHEN** the reactions' `side` is `top`
- **THEN** the reactions are marked as top (`data-side="top"`)

#### Scenario: without side

- **WHEN** the reactions' `side` is not given
- **THEN** the reactions are marked as bottom (`data-side="bottom"`)

#### Scenario: with align start

- **WHEN** the reactions' `align` is `start` and the root's is `end`
- **THEN** the reactions are marked as start (`data-align="start"`)

#### Scenario: without align

- **WHEN** the reactions' `align` is not given
- **THEN** the reactions are marked as end (`data-align="end"`)
