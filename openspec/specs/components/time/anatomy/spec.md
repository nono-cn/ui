# Time anatomy

## Purpose

The single part of a time: a root that gives machines the moment, and its content the formatted text.

## Requirements

### Requirement: Prop iso

The root MUST give `iso` to machines as its `datetime` attribute, as it is. Without `iso`, it MUST have no `datetime` attribute.

#### Scenario: with iso

- **WHEN** `iso` is `2026-04-22T08:30:00.000Z`
- **THEN** the root's `datetime` is `2026-04-22T08:30:00.000Z`

#### Scenario: without iso

- **WHEN** `iso` is not given
- **THEN** the root has no `datetime` attribute

### Requirement: Prop formatted

The root MUST give `formatted` to its content in its state, an empty text by default.

#### Scenario: with formatted

- **WHEN** `formatted` is `April 22, 2026`
- **THEN** the `formatted` of the root's state is `April 22, 2026`

#### Scenario: without formatted

- **WHEN** `formatted` is not given
- **THEN** the `formatted` of the root's state is an empty text
