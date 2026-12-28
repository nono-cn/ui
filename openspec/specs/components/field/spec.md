# Field

## Purpose

A form control with its label, hint, description and error message, stacked in a column, that passes its name and size to the control inside it. ui-sdk's `Field` ties them together, so screen readers read them with the control, and decides when the browser's own validation shows.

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
- **AND** it is in a header, the first thing in the field
- **AND** its text can't be selected (`select-none`)
- **AND** what the header holds sits in a row, centered vertically and a little apart (`flex items-center gap-2`)
- **AND** the label is semibold, in the text color (`font-semibold text-foreground`)
- **AND** what the label holds, like an icon and a text from its slot, sits in a row, centered vertically and a little apart (`flex items-center gap-2`)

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
- **THEN** the header shows Optional after the label
- **AND** the control is not described by it (`aria-describedby`)
- **AND** it is at the end of the row (`ms-auto`)
- **AND** it is muted (`text-muted-foreground`)

#### Scenario: with hint and label empty

- **WHEN** `hint` is given without a label
- **THEN** the header shows only the hint
- **AND** the hint is still at the end of the row

#### Scenario: with hint empty

- **WHEN** `hint` is empty or not given, with a label
- **THEN** the header shows only the label

### Requirement: Prop error

The field MUST tell ui-sdk's `Field` whether it is invalid after `error`: true with a text or `true`, false with an empty text or `false`, and nothing when `error` is not given, which leaves it to the browser's validation. It MUST render ui-sdk's `FieldError` last, under the control and the description, which shows while the field is invalid. Its text MUST be `error` when it is a text that is not empty, else the message ui-sdk's `FieldError` gives, the browser's own. Without any text, the error MUST take no space.

#### Scenario: with error

- **WHEN** `error` is `Enter a valid email.`
- **THEN** ui-sdk's `Field` receives `invalid` as true
- **AND** the error is ui-sdk's `FieldError`, which shows Enter a valid email.
- **AND** it is under the control
- **AND** it is in the error color (`text-error`)

#### Scenario: with error and description

- **WHEN** `error` is a text and `description` is set
- **THEN** both show, the error after the description

#### Scenario: with error over the browser's message

- **WHEN** `error` is `Enter a valid email.` and the browser finds the control invalid too, like an empty `required` one
- **THEN** the error shows Enter a valid email., not the browser's message

#### Scenario: with error true

- **WHEN** `error` is `true` and the browser finds no problem in the control
- **THEN** ui-sdk's `Field` receives `invalid` as true
- **AND** the error has no text and takes no space (`empty:hidden`)

#### Scenario: with error true and a browser's message

- **WHEN** `error` is `true` and the browser finds the control invalid, like an empty `required` one
- **THEN** the error shows the browser's message

#### Scenario: with error empty

- **WHEN** `error` is an empty text or `false`
- **THEN** ui-sdk's `Field` receives `invalid` as false

#### Scenario: with error not given

- **WHEN** `error` is not given
- **THEN** ui-sdk's `Field` receives no `invalid`

### Requirement: Prop name

`name` MUST be passed to ui-sdk's `Field`, an empty one as not given. The native control the field ties as it renders (`Slot default`) MUST take it over its own `name`, and MUST keep its own when the field has none.

#### Scenario: with name

- **WHEN** `name` is `email`
- **THEN** ui-sdk's `Field` receives it
- **AND** a native control in the default slot takes it (`name="email"`)

#### Scenario: with name and the control's own name

- **WHEN** `name` is `email` and the native control's own is `contact`
- **THEN** the control has the field's (`name="email"`)

#### Scenario: with name empty and the control's own name

- **WHEN** `name` is empty or not given, and the native control's own is `contact`
- **THEN** ui-sdk's `Field` receives no `name`
- **AND** the control keeps its own (`name="contact"`)

### Requirement: Prop disabled

`disabled` MUST be passed to ui-sdk's `Field`.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** ui-sdk's `Field` receives it

### Requirement: Prop size

The field MUST set the text size of its label, hint, description and error after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default, and MUST give it to the controls of this library inside it that have a `size`. An unknown size MUST fall back to md.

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

The `default` slot MUST render as the control of the field, in a container between the header and the description. The first native `input`, `select`, `textarea` or `button` directly in the slot, not a hidden input, MUST take what ui-sdk's `useFieldControl` gives a control as it renders, in the server's HTML too, and keep its own attributes, listeners and template ref. Anything else MUST render as given.

#### Scenario: with default slot

- **WHEN** the default slot is given, with a label and a description
- **THEN** the slot content shows in a container, between the header and the description
- **AND** the container is the reference for what is positioned inside it (`relative`)

#### Scenario: with default slot of a native control

- **WHEN** the default slot is an `input`, a `select`, a `textarea` or a `button`, in a field with a label, a description and an error
- **THEN** the server's HTML already ties it to the field: it has the id the label points at (`id`), the label, the description and the error it is read with (`aria-labelledby`, `aria-describedby`), and it is marked invalid (`aria-invalid="true"`)
- **AND** it keeps its own attributes and listeners, like `title` and `onClick`

#### Scenario: with default slot of a native control with a template ref

- **WHEN** the default slot is an `input` with a template ref (`ref`)
- **THEN** the ref receives the input

#### Scenario: with default slot of several native controls

- **WHEN** the default slot is a hidden input (`type="hidden"`) followed by two text inputs, each with its own `name`, in a field with a `name`
- **THEN** in the server's HTML only the first text input is tied to the field
- **AND** the hidden input and the second text input keep their own `name`

#### Scenario: with default slot of a native control inside another element

- **WHEN** the default slot is an `input` inside a `div`
- **THEN** the server's HTML has it as given, with nothing from the field

### Requirement: Slot label

The `label` slot MUST render in the label, in place of `label`. The label MUST render when either is given.

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the label, in place of its text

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

The `error` slot MUST render in the error, in place of its text, only while the error shows, and receive in `message` the text it replaces.

#### Scenario: with error slot

- **WHEN** the error slot is given and `error` is `Enter a valid email.`
- **THEN** the slot content shows in the error, in place of its text
- **AND** it receives `message`, `Enter a valid email.`

#### Scenario: with error slot and a browser's message

- **WHEN** the error slot is given, `error` is `true` and the browser finds the control invalid, like an empty `required` one
- **THEN** it receives the browser's message in `message`

#### Scenario: with error slot and no error

- **WHEN** the error slot is given and the field is not invalid
- **THEN** the slot content does not show
