# Checkbox

## Purpose

A box to check, uncheck or leave in between. ui-sdk's `Checkbox` holds its state and takes part in the form.

## Requirements

### Requirement: Base

Every checkbox MUST be a row with ui-sdk's `Checkbox`, the box, and MUST center what it holds vertically. The box MUST have a border and slightly rounded corners. Keyboard focus MUST show on the box, in the color of the checkbox.

#### Scenario: every checkbox

- **WHEN** the checkbox renders, whatever its props
- **THEN** its root is a `span`
- **AND** the box inside is ui-sdk's `Checkbox`
- **AND** what it holds is centered vertically (`items-center`)
- **AND** it has a pointer cursor, the box too (`cursor-pointer`, `cursor-[inherit]` on the box)
- **AND** its colors change smoothly (`transition-[background-color,border-color,box-shadow]`)
- **AND** the box has a border in the input border color (`border border-input`)
- **AND** the box has slightly rounded corners (`rounded-sm`)
- **AND** the box has the page background (`bg-background`)
- **AND** the colors of the box change smoothly (`transition-[background-color,border-color,box-shadow]`)
- **AND** keyboard focus on the box, while it is neither checked nor indeterminate, shows a border in the text tone (`focus-visible:border-(--checkbox-color-text)`)
- **AND** keyboard focus on the box shows a ring in the text tone at 30%, with no outline (`outline-none focus-visible:ring-[3px] focus-visible:ring-(--checkbox-color-text)/30`)

### Requirement: Prop modelValue

`modelValue` MUST be passed to ui-sdk's `Checkbox` as `checked`, and the checkbox MUST emit `update:modelValue` with the new state each time ui-sdk's `Checkbox` emits `update:checked`. Without it, ui-sdk's `Checkbox` MUST receive none, not `false`, which would keep it unchecked. While it is checked or `indeterminate`, the box MUST be filled with the color of the checkbox and show ui-sdk's `CheckboxIndicator`, which holds the mark.

#### Scenario: with modelValue

- **WHEN** `modelValue` is true
- **THEN** ui-sdk's `Checkbox` receives it as `checked`
- **AND** the mark is in ui-sdk's `CheckboxIndicator`, inside the box
- **AND** the box is filled with the color (`data-checked:bg-(--checkbox-color)`)
- **AND** the border of the box is in the color, with keyboard focus too (`data-checked:border-(--checkbox-color)`)
- **AND** the mark is in the foreground tone of the color (`text-(--checkbox-color-foreground)`)
- **AND** the mark is centered in the box, a little smaller than it (`flex size-full items-center justify-center`, `size-[85%]`)
- **AND** the mark fades and grows in, and out (`transition-[opacity,scale]`, `data-starting-style:scale-50 data-starting-style:opacity-0`, `data-ending-style:scale-50 data-ending-style:opacity-0`)

#### Scenario: with modelValue indeterminate

- **WHEN** `modelValue` is `indeterminate`
- **THEN** ui-sdk's `Checkbox` receives it as `checked`
- **AND** the box is filled with the color (`data-indeterminate:bg-(--checkbox-color)`)
- **AND** the border of the box is in the color, with keyboard focus too (`data-indeterminate:border-(--checkbox-color)`)

#### Scenario: without modelValue

- **WHEN** `modelValue` is not given
- **THEN** ui-sdk's `Checkbox` receives no `checked`

#### Scenario: pressing updates the model

- **WHEN** the user presses a checkbox that is not checked
- **THEN** it emits `update:modelValue` once, with `true`

### Requirement: Prop defaultValue

`defaultValue` MUST be passed to ui-sdk's `Checkbox` as `defaultChecked`. Without it, ui-sdk's `Checkbox` MUST receive none, not `false`.

#### Scenario: with defaultValue

- **WHEN** `defaultValue` is true
- **THEN** ui-sdk's `Checkbox` receives it as `defaultChecked`

#### Scenario: without defaultValue

- **WHEN** `defaultValue` is not given
- **THEN** ui-sdk's `Checkbox` receives no `defaultChecked`

### Requirement: Emit checkedChange

The checkbox MUST emit `checkedChange` when ui-sdk's `Checkbox` does, with the same values.

#### Scenario: checkedChange

- **WHEN** ui-sdk's `Checkbox` emits `checkedChange`
- **THEN** the checkbox emits it once, with the same values
