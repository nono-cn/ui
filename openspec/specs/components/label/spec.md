# Label

## Purpose

A text that names a form control, native or not, and lets a press on it reach the control.

## Requirements

### Requirement: Base

Every label MUST render as a native `label` as wide as its content, in a row that centers what it holds, with small semibold text in the text color.

#### Scenario: every label

- **WHEN** the label renders, whatever its props
- **THEN** it is a `label`
- **AND** it is as wide as its content (`inline-flex`)
- **AND** what it holds is in a centered row with a gap, so a wrapped control sits next to its text (`items-center gap-2`)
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

### Requirement: Behavior pointer

A press on the label MUST click a control the browser does not reach from a `label` by itself, when it is one that gets checked or a radio group. A press MUST NOT reach a disabled control, nor any control when it lands on a button inside the label. A double click MUST NOT select the text of the label.

#### Scenario: pressing the label clicks a control that gets checked

- **WHEN** `for` is the `id` of a `div` with the role `checkbox`, `switch`, `radio` or `radiogroup` and the user presses the label
- **THEN** the control is clicked once

#### Scenario: pressing the label of a disabled control does nothing

- **WHEN** `for` is the `id` of a disabled `div` with the `checkbox` role (`aria-disabled="true"`) and the user presses the label
- **THEN** the control is neither focused nor clicked

#### Scenario: pressing a button inside the label does not reach the control

- **WHEN** `for` is the `id` of a `div` with the `checkbox` role and the user presses a button inside the label
- **THEN** the button is focused, and the control is not clicked

#### Scenario: a double click does not select the text

- **WHEN** the user double clicks the label
- **THEN** its text is not selected

### Requirement: Behavior focus

A press on the label MUST focus a control the browser does not reach from a `label` by itself, pointed at with `for` or wrapped. A radio group is only clicked: moving the focus to its radio is up to the group.

#### Scenario: pressing the label focuses its control

- **WHEN** `for` is the `id` of a `div` with the role `checkbox`, `switch`, `radio`, `slider`, `spinbutton`, `textbox`, `combobox` or `listbox` and the user presses the label
- **THEN** the control is focused

#### Scenario: pressing the text around a wrapped control focuses it

- **WHEN** the label wraps a control, without `for`, and the user presses the text next to it
- **THEN** the control is focused

### Requirement: Behavior announcements

The label MUST name a control the browser does not name from a `label` by itself, pointed at with `for` or wrapped, through the control's `aria-labelledby`, even when the control renders after the label. Several labels of one control MUST name it together, in the order of the page. A control with an `aria-label` or `aria-labelledby` of its own MUST keep that name.

#### Scenario: a label names its control

- **WHEN** `for` is the `id` of a `div` with the role `checkbox`, `switch`, `radio`, `radiogroup`, `slider`, `spinbutton`, `textbox`, `combobox` or `listbox`
- **THEN** the control is named by the label (`aria-labelledby` the label's `id`)

#### Scenario: a label names the control it wraps

- **WHEN** the label wraps a control, without `for`
- **THEN** the control is named by the label (`aria-labelledby` the label's `id`)

#### Scenario: a label names a control that renders after it

- **WHEN** the control `for` points at renders once the label is on the page
- **THEN** the control is named by the label

#### Scenario: several labels name one control

- **WHEN** two labels point at the same control
- **THEN** the control is named by both, in the order of the page

#### Scenario: a control with a name of its own keeps it

- **WHEN** `for` is the `id` of a control with an `aria-label` or `aria-labelledby` of its own
- **THEN** the control keeps its own name
