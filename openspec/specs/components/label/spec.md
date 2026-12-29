# Label

## Purpose

A text that names a form control, native or not, and lets a press on it reach the control. ui-sdk's `Label` does both, from the native `for` or the control it wraps.

## Requirements

### Requirement: Base

Every label MUST be ui-sdk's `Label`, in a line of text and as wide as its content, with what it holds in a row, centered vertically and a little apart, and small semibold text in the text color.

#### Scenario: every label

- **WHEN** the label renders, whatever its props
- **THEN** its root is ui-sdk's `Label`
- **AND** it sits in a line of text (`inline-flex`)
- **AND** it is as wide as its content, not stretched by a flex or grid container (`w-fit`)
- **AND** what it holds, like a wrapped control and its text, sits in a row, centered vertically (`items-center`)
- **AND** what it holds is a little apart (`gap-2`)
- **AND** its text is small (`text-sm`)
- **AND** its text is semibold (`font-semibold`)
- **AND** its text is in the text color (`text-foreground`)

### Requirement: Prop label

The label MUST show `label` as its text. Without `label` or the default slot, it MUST be an empty label.

#### Scenario: with label

- **WHEN** `label` is `Email`
- **THEN** it shows Email

#### Scenario: with label empty

- **WHEN** `label` is empty or not given, without the default slot
- **THEN** it is an empty label, with no text

### Requirement: Slot default

The `default` slot MUST render in place of the label text.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `label`
- **THEN** the slot content shows in place of the label text
