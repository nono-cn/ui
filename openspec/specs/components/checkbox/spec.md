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

### Requirement: Prop color

The checkbox MUST take its color from the token named by `color`, primary by default, and set it on its root as `--checkbox-color` (the fill `--<color>`), `--checkbox-color-foreground` (`--<color>-foreground`) and `--checkbox-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; an empty value or one that is not a token name, like a CSS color, MUST fall back to primary.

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

The checkbox MUST set the side of its box after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** its box is the smallest (`size-3`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** its box is small (`size-3.5`)

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** its box is medium (`size-4`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** its box is large (`size-4.5`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** its box is the largest (`size-5`)

#### Scenario: with size unknown

- **WHEN** `size` is not given, or not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Prop icon

While it is checked, the checkbox MUST show `icon` as its mark, `check` by default, with thick lines.

#### Scenario: with icon

- **WHEN** `icon` is `star` and the checkbox is checked
- **THEN** the mark is the star icon
- **AND** its lines are thick (`stroke` 3)

#### Scenario: without icon

- **WHEN** `icon` is not given and the checkbox is checked
- **THEN** the mark is the check icon

### Requirement: Prop indeterminateIcon

While it is indeterminate, the checkbox MUST show `indeterminateIcon` as its mark, in place of `icon`, `minus` by default, with thick lines too.

#### Scenario: with indeterminateIcon

- **WHEN** `indeterminateIcon` is `x` and the checkbox is indeterminate
- **THEN** the mark is the x icon
- **AND** its lines are thick (`stroke` 3)

#### Scenario: without indeterminateIcon

- **WHEN** `indeterminateIcon` is not given and the checkbox is indeterminate
- **THEN** the mark is the minus icon

### Requirement: Prop disabled

`disabled` MUST be passed to ui-sdk's `Checkbox`. While disabled, the checkbox MUST look faded, with a not-allowed cursor.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** ui-sdk's `Checkbox` receives it
- **AND** it is faded (`has-[>[data-disabled]]:opacity-50`)
- **AND** it has a not-allowed cursor (`has-[>[data-disabled]]:cursor-not-allowed`)

### Requirement: Prop readOnly

`readOnly` MUST be passed to ui-sdk's `Checkbox`, and MUST NOT reach it as false when it is not given. While read-only, the checkbox MUST have the default cursor, unless it is disabled too.

#### Scenario: with readOnly

- **WHEN** `readOnly` is true
- **THEN** ui-sdk's `Checkbox` receives it
- **AND** it has the default cursor (`has-[>[data-readonly]:not([data-disabled])]:cursor-default`)

#### Scenario: with readOnly and disabled

- **WHEN** `readOnly` and `disabled` are true
- **THEN** it has a not-allowed cursor

#### Scenario: with readOnly not given

- **WHEN** `readOnly` is not given
- **THEN** ui-sdk's `Checkbox` receives no `readOnly`

### Requirement: Prop required

`required` MUST be passed to ui-sdk's `Checkbox`.

#### Scenario: with required

- **WHEN** `required` is true
- **THEN** ui-sdk's `Checkbox` receives it

### Requirement: Prop name

`name` MUST be passed to ui-sdk's `Checkbox`.

#### Scenario: with name

- **WHEN** `name` is `terms`
- **THEN** ui-sdk's `Checkbox` receives it

### Requirement: Prop value

`value` MUST be passed to ui-sdk's `Checkbox`.

#### Scenario: with value

- **WHEN** `value` is `yes`
- **THEN** ui-sdk's `Checkbox` receives it

### Requirement: Prop form

`form` MUST be passed to ui-sdk's `Checkbox`.

#### Scenario: with form

- **WHEN** `form` is `signup`
- **THEN** ui-sdk's `Checkbox` receives it

### Requirement: Emit checkedChange

The checkbox MUST emit `checkedChange` when ui-sdk's `Checkbox` does, with the same values.

#### Scenario: checkedChange

- **WHEN** ui-sdk's `Checkbox` emits `checkedChange`
- **THEN** the checkbox emits it once, with the same values

### Requirement: Slot indicator

The `indicator` slot MUST render in the box, in place of the icon, while the checkbox is checked or indeterminate. It MUST receive `checked` and `indeterminate`.

#### Scenario: with indicator slot

- **WHEN** the indicator slot is given and the checkbox is checked
- **THEN** the slot content shows in the box, in place of the icon
- **AND** it receives `checked` as `true` and `indeterminate` as `false`

#### Scenario: with indicator slot and indeterminate

- **WHEN** the indicator slot is given and the checkbox is indeterminate
- **THEN** it receives `checked` as `false` and `indeterminate` as `true`

#### Scenario: with indicator slot and unchecked

- **WHEN** the indicator slot is given and the checkbox is neither checked nor indeterminate
- **THEN** the slot content does not show
