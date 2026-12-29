# Field

## Purpose

A form control with its label, hint, description and error messages, stacked in a column, that passes its name and size to the control inside it. ui-sdk's `Field` ties them together, so screen readers read them with the control, and decides when the browser's own validation shows.

## Requirements

### Requirement: Base

Every field MUST be ui-sdk's `Field`, a full-width column with what it holds a little apart.

#### Scenario: every field

- **WHEN** the field renders, whatever its props
- **THEN** its root is ui-sdk's `Field`
- **AND** it is a full-width column (`grid w-full`)
- **AND** what it holds is a little apart (`gap-1.5`)

### Requirement: Prop label

The field MUST show `label` in a header row above the control, in ui-sdk's `FieldLabel`. An empty or missing `label` MUST render no label, and no header when there is no hint either.

#### Scenario: with label

- **WHEN** `label` is `Email`
- **THEN** the label is ui-sdk's `FieldLabel`, which shows Email
- **AND** it is in a header, a `div` that is the first thing in the field
- **AND** its text can't be selected (`select-none`)
- **AND** it is semibold (`font-semibold`)
- **AND** it is in the foreground color (`text-foreground`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given, and there is no hint
- **THEN** there is no label and no header

### Requirement: Prop description

The field MUST show `description` under the control, in ui-sdk's `FieldDescription`. An empty or missing `description` MUST render no description.

#### Scenario: with description

- **WHEN** `description` is `We only use it to send receipts.`
- **THEN** the description is ui-sdk's `FieldDescription`, which shows We only use it to send receipts.
- **AND** it is under the control
- **AND** it is muted (`text-muted-foreground`)

#### Scenario: with description empty

- **WHEN** `description` is empty or not given
- **THEN** there is no description

### Requirement: Prop hint

The field MUST show `hint` at the end of the header row, with or without a label, and MUST NOT describe the control with it. An empty or missing `hint` MUST render no hint.

#### Scenario: with hint

- **WHEN** `hint` is `Optional`, with a label
- **THEN** the header shows Optional after the label, in a `span`
- **AND** the control is not described by it (`aria-describedby`)
- **AND** it is at the end of the row (`ms-auto`)
- **AND** it is muted (`text-muted-foreground`)
- **AND** what the header holds sits in a row, centered vertically and a little apart (`flex items-center gap-2`)

#### Scenario: with hint and label empty

- **WHEN** `hint` is given without a label
- **THEN** the header shows only the hint
- **AND** the hint is still at the end of the row

#### Scenario: with hint empty

- **WHEN** `hint` is empty or not given, with a label
- **THEN** the header shows only the label

### Requirement: Prop invalid

`invalid` MUST be passed to ui-sdk's `Field`, and MUST NOT count as `false` when it is not given, which leaves it to the browser's validation.

#### Scenario: with invalid

- **WHEN** `invalid` is true
- **THEN** ui-sdk's `Field` receives it

#### Scenario: with invalid not given

- **WHEN** `invalid` is not given
- **THEN** ui-sdk's `Field` receives no `invalid`

### Requirement: Prop errors

The field MUST render one ui-sdk `FieldError` per error in `errors`, in their order and last in the field, under the control and the description. Each MUST show the `message` of its error and receive its `match`. An error with an empty `message` MUST count as not given. Without errors, the field MUST render one `FieldError` with no `match`, which shows the message ui-sdk's `FieldError` gives, the browser's own, and takes no space without it.

#### Scenario: with errors

- **WHEN** `errors` has one error, whose `message` is `Enter a valid email.`, in an invalid field
- **THEN** the error is ui-sdk's `FieldError`, which shows Enter a valid email.
- **AND** it is under the control
- **AND** it is in the error color (`text-error`)

#### Scenario: with several errors

- **WHEN** `errors` has two errors, in an invalid field
- **THEN** both show, in their order

#### Scenario: with errors and description

- **WHEN** `errors` has an error and `description` is set, in an invalid field
- **THEN** both show, the error after the description

#### Scenario: with errors and match

- **WHEN** an error has `match` as true
- **THEN** its `FieldError` receives it

#### Scenario: with errors over the browser's message

- **WHEN** `errors` has an error, in an invalid field, and the browser finds the control invalid too, like an empty `required` one
- **THEN** the error shows its `message`, not the browser's

#### Scenario: with errors and an empty message

- **WHEN** `errors` has an error with a `message` and another with an empty one, in an invalid field
- **THEN** only the one with a `message` shows

#### Scenario: with errors empty

- **WHEN** `errors` is empty, not given or has only errors with an empty `message`, in an invalid field, and the browser finds the control invalid, like an empty `required` one
- **THEN** there is one error, which shows the browser's message
- **AND** its `FieldError` receives no `match`

#### Scenario: with errors empty and no browser's message

- **WHEN** `errors` is empty or not given, in an invalid field, and the browser finds no problem in the control
- **THEN** the error has no text and takes no space (`empty:hidden`)

### Requirement: Prop name

`name` MUST be passed to ui-sdk's `Field`.

#### Scenario: with name

- **WHEN** `name` is `email`
- **THEN** ui-sdk's `Field` receives it

### Requirement: Prop disabled

`disabled` MUST be passed to ui-sdk's `Field`.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** ui-sdk's `Field` receives it

### Requirement: Prop size

The field MUST set the text size of its label, hint, description and errors after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default, and MUST give it to the controls of this library inside it that have a `size`. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** its texts are extra small (`text-xs`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** its texts are extra small (`text-xs`)

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** its texts are small (`text-sm`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** its texts are small (`text-sm`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** its texts are base size (`text-base`)

#### Scenario: with size unknown

- **WHEN** `size` is not given, or not a size, like `xxl`
- **THEN** it looks like md

#### Scenario: with size and a control

- **WHEN** `size` is `xl` and the field holds an `Input` with no size of its own
- **THEN** the input looks like one with `size` `xl`

### Requirement: Slot default

The `default` slot MUST render as the control of the field, in a container between the header and the description.

#### Scenario: with default slot

- **WHEN** the default slot is given, with a label and a description
- **THEN** the slot content shows in a container, a `div` between the header and the description
- **AND** the container is the reference for what is positioned inside it (`relative`)

### Requirement: Slot label

The `label` slot MUST render in the label, in place of `label`. The label MUST render when either is given.

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the label, in place of its text
- **AND** what the label holds, like an icon and a text, sits in a row, centered vertically and a little apart (`flex items-center gap-2`)

### Requirement: Slot hint

The `hint` slot MUST render in the hint, in place of `hint`. The hint MUST render when either is given.

#### Scenario: with hint slot

- **WHEN** the hint slot is given, with or without `hint`
- **THEN** the slot content shows in the hint, in place of its text

### Requirement: Slot description

The `description` slot MUST render in the description, in place of `description`. The description MUST render when either is given.

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without `description`
- **THEN** the slot content shows in the description, in place of its text

### Requirement: Slot error

The `error` slot MUST render in each error, in place of its text and even when it has none, only while that error shows, and receive in `message` the text it replaces.

#### Scenario: with error slot

- **WHEN** the error slot is given and `errors` has two errors, in an invalid field
- **THEN** the slot content shows in each error, in place of its text
- **AND** it receives the `message` of each

#### Scenario: with error slot and a browser's message

- **WHEN** the error slot is given without `errors`, in an invalid field, and the browser finds the control invalid, like an empty `required` one
- **THEN** it receives the browser's message in `message`

#### Scenario: with error slot and no message

- **WHEN** the error slot is given without `errors`, in an invalid field, and the browser finds no problem in the control
- **THEN** the slot content shows in the error
- **AND** it receives an empty `message`

#### Scenario: with error slot and no error

- **WHEN** the error slot is given and the field is not invalid
- **THEN** the slot content does not show
