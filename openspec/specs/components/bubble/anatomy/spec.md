# Bubble anatomy

## Purpose

The parts of a chat message: a root that marks which side of its row it sits on, its content, and its reactions, which mark which edge of the content they sit on and where along it.

## Requirements

### Requirement: Base

The root MUST always mark its align, and the reactions MUST always mark their side and their align.

#### Scenario: every bubble

- **WHEN** the parts render, whatever their props
- **THEN** the root is marked with its align (`data-align`)
- **AND** the reactions are marked with their side (`data-side`)
- **AND** the reactions are marked with their align (`data-align`)

### Requirement: Prop root align

The root MUST be marked with its `align`, start by default.

#### Scenario: with root align end

- **WHEN** the root's `align` is `end`
- **THEN** the root is marked as end (`data-align="end"`)

#### Scenario: without root align

- **WHEN** the root's `align` is not given
- **THEN** the root is marked as start (`data-align="start"`)

### Requirement: Prop reactions side

The reactions MUST be marked with their `side`, bottom by default.

#### Scenario: with reactions side top

- **WHEN** the reactions' `side` is `top`
- **THEN** the reactions are marked as top (`data-side="top"`)

#### Scenario: without reactions side

- **WHEN** the reactions' `side` is not given
- **THEN** the reactions are marked as bottom (`data-side="bottom"`)

### Requirement: Prop reactions align

The reactions MUST be marked with their `align`, end by default, whatever the align of the root.

#### Scenario: with reactions align start

- **WHEN** the reactions' `align` is `start` and the root's is `end`
- **THEN** the reactions are marked as start (`data-align="start"`)

#### Scenario: without reactions align

- **WHEN** the reactions' `align` is not given
- **THEN** the reactions are marked as end (`data-align="end"`)
