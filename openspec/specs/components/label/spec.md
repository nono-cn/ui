# Label

## Purpose

A text that names a form control, native or not, and lets a press on it reach the control.

## Requirements

### Requirement: Base

Every label MUST render as a native `label` as wide as its content, in a row that centers what it holds, with small medium weight text.

#### Scenario: every label

- **WHEN** the label renders, whatever its props
- **THEN** it is a `label`
- **AND** it is as wide as its content, in a centered row with a gap, so a wrapped control sits next to its text (`inline-flex items-center gap-2`)
- **AND** its text is small, semibold weight and in the text color (`text-sm font-semibold text-foreground`)

### Requirement: Prop label

The label MUST show `label` as its text. An empty or missing `label` MUST render an empty label.

#### Scenario: with label

- **WHEN** `label` is `Email`
- **THEN** it shows Email

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** it is an empty label, with no text

### Requirement: Slot default

The `default` slot MUST render in place of the label text.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `label`
- **THEN** the slot content shows in place of the label text
