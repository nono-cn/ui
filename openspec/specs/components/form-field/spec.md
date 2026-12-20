# FormField

## Purpose

A form control with its label, hint, description and error message, tied to the control so screen readers read them with it, stacked in a column, that passes its size and name to the control inside it.

## Requirements

### Requirement: Base

Every form field MUST render as a full-width column holding its header, its control in a container, its description and its error, in that order. A native `input`, `select`, `textarea` or `button` at the top of the default slot MUST take the field's id as it renders, server included.

#### Scenario: every form field

- **WHEN** the form field renders, whatever its props
- **THEN** it is a full-width column, its parts spaced apart (`grid w-full gap-1.5`)
- **AND** its control, the default slot, shows inside a container (`relative`)
- **AND** a native control at the top of the default slot takes the field's id (`id`)

### Requirement: Prop label

The form field MUST show `label` above the control, naming it. An empty label MUST render no header.

#### Scenario: with label

- **WHEN** `label` is `Email`
- **THEN** a header row shows the label, in semibold weight (`font-semibold text-foreground`)
- **AND** the label points at the control (`for`), which it names (`aria-labelledby`)

#### Scenario: with label empty

- **WHEN** `label` is empty
- **THEN** there is no header and the control has no name from the field

### Requirement: Prop description

The form field MUST show `description` under the control, read with it. An empty description MUST render nothing.

#### Scenario: with description

- **WHEN** `description` is given
- **THEN** it shows under the control, muted (`text-muted-foreground`)
- **AND** the control is described by it (`aria-describedby`)

#### Scenario: with description empty

- **WHEN** `description` is empty
- **THEN** there is no description

### Requirement: Prop hint

The form field MUST show `hint` at the end of the header row, beside the label, without reading it with the control.

#### Scenario: with hint

- **WHEN** `hint` is given with a label
- **THEN** a header row shows the label at its start and the hint at its end (`ms-auto`), muted (`text-muted-foreground`)
- **AND** the control is not described by it

#### Scenario: with hint without label

- **WHEN** `hint` is given without a label
- **THEN** the hint still shows at the end of the header row

### Requirement: Prop error

The form field MUST show as invalid while `error` is a non-empty string or `true`, and MUST show a string error under the control, after the description when there is one. An empty error MUST leave the field valid.

#### Scenario: with error

- **WHEN** `error` is `Enter a valid email.`
- **THEN** the field, its label and its control are marked invalid (`data-invalid`), and the control is announced so (`aria-invalid="true"`)
- **AND** the message shows under the control, in the error color (`text-error`), and describes the control (`aria-describedby`)

#### Scenario: with error true

- **WHEN** `error` is `true`
- **THEN** the field shows as invalid, with an empty error that takes no space (`empty:hidden`)

#### Scenario: with error empty

- **WHEN** `error` is empty
- **THEN** the field is not invalid and shows no error

#### Scenario: with error and description

- **WHEN** `error` and `description` are both given
- **THEN** both show, the description first and the error after it
- **AND** the control is described by both (`aria-describedby`)

### Requirement: Prop name

The form field MUST give `name` to the native control at the top of its default slot, over the control's own name.

#### Scenario: with name

- **WHEN** `name` is `email`
- **THEN** the control submits as email (`name="email"`)

#### Scenario: with name and own name

- **WHEN** `name` is `email` and the control's own name is `contact`
- **THEN** the control submits as email (`name="email"`)

### Requirement: Prop size

The form field MUST size its label, hint, description and error after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default, and MUST pass it to the controls inside it that take a size, under their own. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** its texts are extra small (`text-xs`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** its texts are extra small (`text-xs`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** its texts are small (`text-sm`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** its texts are small (`text-sm`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** its texts are the base size (`text-base`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Slot label

The `label` slot MUST render in place of the text of `label`, in the same node, which keeps its links to the control.

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the label, which still names the control

### Requirement: Slot hint

The `hint` slot MUST render in place of the text of `hint`, in the same node.

#### Scenario: with hint slot

- **WHEN** the hint slot is given, with or without `hint`
- **THEN** the slot content shows in the hint

### Requirement: Slot description

The `description` slot MUST render in place of the text of `description`, in the same node, which keeps its links to the control.

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without `description`
- **THEN** the slot content shows in the description, which still describes the control

### Requirement: Slot error

The `error` slot MUST render in place of the text of `error`, in the same node, which keeps its links to the control. The form field MUST pass it the message it would show, `message`: `error` when it is a string, else the browser's message for the control.

#### Scenario: with error slot

- **WHEN** the error slot is given and the field is invalid
- **THEN** the slot content shows in the error, in place of its message

#### Scenario: error slot receives the message

- **WHEN** the error slot is given and `error` is `Enter a valid email.`
- **THEN** the slot receives `message`, `Enter a valid email.`
