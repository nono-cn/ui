# Field

## Purpose

A form control with its label, hint, description and error messages, stacked in a column or next to the control, in a card or not, that passes its name, color and size to the control inside it. ui-sdk's `Field` ties them together, so screen readers read them with the control, and decides when the browser's own validation shows.

## Requirements

### Requirement: Base

Every field MUST be ui-sdk's `Field`, as wide as its container, with what it holds a little apart.

#### Scenario: every field

- **WHEN** the field renders, whatever its props
- **THEN** its root is ui-sdk's `Field`
- **AND** it is a full-width grid (`grid w-full`)
- **AND** what it holds is a little apart (`gap-1.5`)

### Requirement: Prop label

The field MUST show `label` in a header row before the control, in ui-sdk's `FieldLabel`. An empty or missing `label` MUST render no label, and no header when there is no hint either.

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

The field MUST show `description` after the control, in ui-sdk's `FieldDescription`. An empty or missing `description` MUST render no description.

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

### Requirement: Prop variant

The field MUST style what it holds after `variant`: `list`, with no box around it, or `card`, list by default. A card MUST be a box around the header, the control and the description, with the errors under it, outside. While its control is checked or indeterminate, like a `Checkbox`, a card MUST show it in its color, and while the field is invalid it MUST have its border in the error color, checked or not. In a card with a label, a press anywhere on it MUST reach the control, except on a link or a button it holds. An unknown variant MUST fall back to list.

#### Scenario: with variant list

- **WHEN** `variant` is `list`
- **THEN** the header, the control and the description are in a `div` that draws no box (`contents`)

#### Scenario: with variant card

- **WHEN** `variant` is `card`
- **THEN** the header, the control and the description are in the card, a `div`
- **AND** the errors are under the card, outside it, and pressing them does not reach the control
- **AND** pressing the description reaches the control, once
- **AND** pressing the empty space next to the control reaches the control, once
- **AND** pressing the padding of the card reaches the control, once
- **AND** pressing the border of the card reaches the control, once
- **AND** the control receives its own presses, not the card (`*:pointer-events-auto`)
- **AND** what it holds is a little apart (`gap-1.5`)
- **AND** it has a border in the border color (`border border-border`)
- **AND** it has rounded corners (`rounded-lg`)
- **AND** it has no background, and a muted one on hover (`hover:bg-muted/50`)
- **AND** its colors change smoothly (`transition-[background-color,border-color]`)
- **AND** it has a pointer cursor, its label too (`cursor-pointer`, `cursor-[inherit]` on the label)

#### Scenario: with variant card and size

- **WHEN** `variant` is `card` and `size` is `xs`, `sm`, `md`, `lg` or `xl`
- **THEN** its padding grows with the size (`p-2.5`, `p-3`, `p-3.5`, `p-4`, `p-4.5`)

#### Scenario: with variant card and orientation horizontal

- **WHEN** `variant` is `card` and `orientation` is `horizontal`
- **THEN** the control is next to the label, a little apart, inside the card
- **AND** the texts take the space the control leaves
- **AND** the errors start at the edge of the card, not under the label

#### Scenario: with variant card and a checked control

- **WHEN** `variant` is `card` and its control is checked or indeterminate
- **THEN** its border is in the text tone of the color (`border-(--field-color-text)`)
- **AND** its background is the color at 10%, on hover too (`bg-(--field-color)/10`)

#### Scenario: with variant card and invalid

- **WHEN** `variant` is `card` and `invalid` is true
- **THEN** its border is in the error color, with its control checked or not (`group-data-invalid/field:border-error`)

#### Scenario: with variant card and a disabled control

- **WHEN** `variant` is `card` and its control is disabled, by the field or by itself
- **THEN** it has a not-allowed cursor
- **AND** it has no background on hover

#### Scenario: with variant card and a read-only control

- **WHEN** `variant` is `card` and its control is read-only
- **THEN** it has the default cursor
- **AND** it has no background on hover

#### Scenario: with variant card and a control both disabled and read-only

- **WHEN** `variant` is `card` and its control is disabled and read-only
- **THEN** it has a not-allowed cursor

#### Scenario: with variant card and a link or a button

- **WHEN** `variant` is `card`, the label or the description holds a link or a button and the user presses it
- **THEN** the link or the button receives the press
- **AND** the control does not change

#### Scenario: with variant unknown

- **WHEN** `variant` is not given, or not a variant, like `table`
- **THEN** it looks like list

### Requirement: Prop color

The field MUST take its color, which shows on a card with a checked control, from the token named by `color`, primary by default, and set it on its root as `--field-color` (the fill `--<color>`), `--field-color-foreground` (`--<color>-foreground`) and `--field-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; an empty value or one that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary`
- **THEN** it uses the `--primary` tokens

#### Scenario: with color neutral

- **WHEN** `color` is `neutral`
- **THEN** it uses the `--neutral` tokens

#### Scenario: with color info

- **WHEN** `color` is `info`
- **THEN** it uses the `--info` tokens

#### Scenario: with color success

- **WHEN** `color` is `success`
- **THEN** it uses the `--success` tokens

#### Scenario: with color warning

- **WHEN** `color` is `warning`
- **THEN** it uses the `--warning` tokens

#### Scenario: with color error

- **WHEN** `color` is `error`
- **THEN** it uses the `--error` tokens

#### Scenario: with color custom token

- **WHEN** `color` names a token the user adds to the theme, like `custom`
- **THEN** it uses `--custom`, `--custom-foreground` and `--custom-text`

#### Scenario: with color unknown

- **WHEN** `color` is not given, empty, or is not a token of the theme, like `missing` or a CSS color, like `#db2777`
- **THEN** it looks like primary

### Requirement: Prop size

The field MUST set the text size of its label, hint, description and errors after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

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

### Requirement: Prop orientation

The field MUST lay out its control and its texts after `orientation`: `vertical`, one under the other, or `horizontal`, with the control next to the texts, vertical by default. In a horizontal field, `indicator` MUST place the control: `start`, before the texts, or `end`, after them, start by default. There, the control MUST be centered on the first line of the label, at any size, and the header on a control taller than it, the description and the errors MUST go under the label, and a press on the space between the label and the control MUST reach the control. In a vertical field, `indicator` MUST NOT change anything. An unknown orientation MUST fall back to vertical, and an unknown indicator to start.

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical`
- **THEN** the header, the control, the description and the errors are one under the other, in that order

#### Scenario: with orientation vertical and indicator

- **WHEN** `orientation` is `vertical` and `indicator` is `end`
- **THEN** it looks like one without `indicator`

#### Scenario: with orientation horizontal and indicator start

- **WHEN** `orientation` is `horizontal` and `indicator` is `start`
- **THEN** the control is before the label, a little apart (`grid-cols-[auto_1fr] gap-x-2`)
- **AND** the control is centered on the label
- **AND** the description and the errors are under the label, aligned with it (`col-start-2`)
- **AND** the texts take the space the control leaves
- **AND** pressing the space between the control and the label reaches the control, once

#### Scenario: with orientation horizontal and indicator end

- **WHEN** `orientation` is `horizontal` and `indicator` is `end`
- **THEN** the control is after the label, a little apart (`grid-cols-[1fr_auto] gap-x-2`)
- **AND** the control is centered on the label
- **AND** the description and the errors are under the label, aligned with it (`col-start-1`)
- **AND** the texts take the space the control leaves
- **AND** pressing the space between the control and the label reaches the control, once

#### Scenario: with orientation horizontal and a label of several lines

- **WHEN** `orientation` is `horizontal` and the label takes several lines, at any `size` and with any `indicator`
- **THEN** the control is centered on its first line (`flex min-h-lh items-center self-start`, in the text size of the label)

#### Scenario: with orientation horizontal and a tall control

- **WHEN** `orientation` is `horizontal` and the control is taller than the header, like an `Input`, with any `indicator`
- **THEN** the header is centered on the control (`items-center`)

#### Scenario: with orientation unknown

- **WHEN** `orientation` is not given, or not an orientation, like `diagonal`
- **THEN** it looks like vertical

#### Scenario: with indicator unknown

- **WHEN** `orientation` is `horizontal` and `indicator` is not given, or not an indicator, like `top`
- **THEN** it looks like start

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
