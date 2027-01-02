# Label

## Purpose

A text that names a form control, native or not, and lets a press on it reach the control. ui-sdk's `Label` does both, from the native `for` or the control it wraps.

## Requirements

### Requirement: Base

Every label MUST be ui-sdk's `Label`, in a line of text and as wide as its content, with what it holds in a row, centered vertically and a little apart, and small semibold text in the text color. In a line of text, its own text MUST sit on the baseline of the line, with a control before it too.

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

#### Scenario: with a control before its text

- **WHEN** the label holds a control and then its text, in a line of text
- **THEN** its text sits on the baseline of the line, not its control (`[baseline-source:last]`)

### Requirement: Prop label

The label MUST show `label` as its text. With an empty or missing `label`, it MUST be an empty label.

#### Scenario: with label

- **WHEN** `label` is `Email`
- **THEN** it shows Email

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** it is an empty label, with no text

### Requirement: Prop ui

Every attribute a function of `ui` gives MUST reach its node, and no other, over the one the node already has. The ones a node excludes MUST NOT reach it.

#### Scenario: with ui

- **WHEN** a function of `ui` gives attributes, new ones like `data-*` or ones its node already has
- **THEN** `ui.root` reaches only ui-sdk's `Label`, except the props of `Label`

### Requirement: Attrs

Every attribute given to the label MUST reach its root, and no other node, over the one the root already has. The ones of `ui.root` MUST win over them.

#### Scenario: with attrs

- **WHEN** the label is given attributes, new ones like `for` or ones its root already has like `id`
- **THEN** they reach only the root
- **AND** the ones that `ui.root` gives too are the ones of `ui.root`

### Requirement: Slot default

The label MUST show the `default` slot in place of `label`, and without `label` too.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `label`
- **THEN** the label shows the slot, without the text
