# Checkbox

## Purpose

A box to check, uncheck or leave in between. ui-sdk's `Checkbox` holds its state and takes part in the form.

## Requirements

### Requirement: Base

Every checkbox MUST be ui-sdk's `Checkbox`, a box with a border and slightly rounded corners. Keyboard focus MUST show on it, in the color of the checkbox.

#### Scenario: every checkbox

- **WHEN** the checkbox renders, whatever its props
- **THEN** its root is ui-sdk's `Checkbox`
- **AND** it sits in a line of text, centered on it (`align-middle`)
- **AND** it has a pointer cursor (`cursor-pointer`)
- **AND** it has a border in the input border color (`border border-input`)
- **AND** it has slightly rounded corners (`rounded-sm`)
- **AND** it has the page background (`bg-background`)
- **AND** its colors change smoothly (`transition-[background-color,border-color,box-shadow]`)
- **AND** keyboard focus, while it is neither checked nor indeterminate, shows a border in the text tone (`focus-visible:border-(--checkbox-color-text)`)
- **AND** keyboard focus shows a ring in the text tone at 30%, with no outline (`outline-none focus-visible:ring-[3px] focus-visible:ring-(--checkbox-color-text)/30`)

### Requirement: Prop modelValue

`modelValue` MUST be passed to ui-sdk's `Checkbox` as `checked`, and the checkbox MUST emit `update:modelValue` with the new state each time ui-sdk's `Checkbox` emits `update:checked`. Without it, ui-sdk's `Checkbox` MUST receive none, not `false`, which would keep it unchecked. While it is checked or `indeterminate`, the box MUST be filled with the color of the checkbox and show ui-sdk's `CheckboxIndicator`, which holds the mark.

#### Scenario: with modelValue

- **WHEN** `modelValue` is true
- **THEN** ui-sdk's `Checkbox` receives it as `checked`
- **AND** the mark is in ui-sdk's `CheckboxIndicator`, inside the box
- **AND** the box is filled with the color (`data-checked:bg-(--checkbox-color)`)
- **AND** the border of the box is in the color, with keyboard focus too (`not-aria-invalid:data-checked:border-(--checkbox-color)`)
- **AND** the mark is in the foreground tone of the color (`text-(--checkbox-color-foreground)`)
- **AND** the mark is centered in the box, a little smaller than it (`flex size-full items-center justify-center`, `size-[85%]`)

#### Scenario: with modelValue indeterminate

- **WHEN** `modelValue` is `indeterminate`
- **THEN** ui-sdk's `Checkbox` receives it as `checked`
- **AND** the box is filled with the color (`data-indeterminate:bg-(--checkbox-color)`)
- **AND** the border of the box is in the color, with keyboard focus too (`not-aria-invalid:data-indeterminate:border-(--checkbox-color)`)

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
- **AND** it is faded (`data-disabled:opacity-50`)
- **AND** it has a not-allowed cursor (`data-disabled:cursor-not-allowed`)

### Requirement: Prop readOnly

`readOnly` MUST be passed to ui-sdk's `Checkbox`, and MUST NOT reach it as false when it is not given. While read-only, the checkbox MUST have the default cursor, unless it is disabled too.

#### Scenario: with readOnly

- **WHEN** `readOnly` is true
- **THEN** ui-sdk's `Checkbox` receives it
- **AND** it has the default cursor (`not-data-disabled:data-readonly:cursor-default`)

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

### Requirement: Expose toggle, setChecked, getChecked and focus

The checkbox MUST expose `toggle(details?)`, `setChecked(checked, details?)`, `getChecked()` and `focus()`, the ones of the controller of ui-sdk's `Checkbox`.

#### Scenario: the methods of the controller

- **WHEN** any of them is called
- **THEN** it calls the one of the controller, with the same arguments
- **AND** it returns what that one returns

### Requirement: Context Field

Inside a `Field`, the checkbox MUST take the field's size and color unless it sets its own. While its `Field` marks ui-sdk's `Checkbox` as disabled (`data-disabled`), the checkbox MUST look like one with `disabled`. While ui-sdk's `Checkbox` is marked as invalid (`aria-invalid="true"`), by an invalid `Field` or by an attribute of its own, the checkbox MUST show its border in the error color, checked or not, over that of its focus, and the ring of its keyboard focus in the error color.

#### Scenario: in field

- **WHEN** the checkbox is in a `Field` whose `size` is `xl`
- **THEN** it looks like xl

#### Scenario: in field with own size

- **WHEN** the checkbox sets `size` `sm` in a `Field` whose `size` is `lg`
- **THEN** it looks like sm

#### Scenario: in field with color

- **WHEN** the checkbox is in a `Field` whose `color` is `success`
- **THEN** it uses the `--success` tokens

#### Scenario: in field with own color

- **WHEN** the checkbox sets `color` `info` in a `Field` whose `color` is `success`
- **THEN** it uses the `--info` tokens

#### Scenario: in field disabled

- **WHEN** the checkbox is in a `Field` with `disabled` true
- **THEN** it looks like a checkbox with `disabled`

#### Scenario: in field invalid

- **WHEN** the checkbox is in a `Field` with `invalid` true
- **THEN** its border is in the error color, unchecked, checked or indeterminate (`aria-invalid:border-error`)
- **AND** it has no ring without focus
- **AND** keyboard focus keeps the border in the error color
- **AND** keyboard focus shows a ring in the error color at 30% (`aria-invalid:focus-visible:ring-error/30`)

#### Scenario: with aria-invalid

- **WHEN** `aria-invalid="true"` is given to the checkbox, outside a `Field`
- **THEN** it looks like a checkbox in an invalid `Field`
