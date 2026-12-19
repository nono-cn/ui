# Checkbox

## Purpose

A box that checks or unchecks one option, with a mixed state for a partly checked set, in the colors and sizes of the theme, that follows the FormField it is in.

## Requirements

### Requirement: Common

Every checkbox MUST render a button announced as a checkbox, a small box that fills with its color while checked or indeterminate and shows an icon in it, next to a hidden native checkbox that holds its value for forms. Pressing it MUST check or uncheck it.

#### Scenario: every checkbox

- **WHEN** the checkbox renders, whatever its props
- **THEN** it is a `<button>` announced as a checkbox (`type="button"`, `role="checkbox"`), marked as checked, unchecked or indeterminate (`aria-checked` `true`, `false` or `mixed`, and `data-checked`, `data-unchecked` or `data-indeterminate`)
- **AND** it is a box with small rounded corners, a border and a light shadow on the page background, with a pointer cursor, that does not shrink (`relative inline-flex shrink-0 cursor-pointer items-center justify-center overflow-hidden`, `rounded-sm border border-input bg-background shadow-xs`)
- **AND** its background, border and shadow change smoothly (`transition-[background-color,border-color,box-shadow]`)
- **AND** while checked or indeterminate it is filled with the color, border included (`data-checked:border-(--checkbox-color) data-checked:bg-(--checkbox-color)`, `data-indeterminate:border-(--checkbox-color) data-indeterminate:bg-(--checkbox-color)`)
- **AND** keyboard focus shows a border and a ring in the text tone (`focus-visible:border-(--checkbox-color-text) focus-visible:ring-[3px] focus-visible:ring-(--checkbox-color-text)/30`)
- **AND** its indicator, a `<span>` that fills the box in the color's foreground and ignores the pointer, renders only while checked or indeterminate (`pointer-events-none flex size-full items-center justify-center text-(--checkbox-color-foreground)`)
- **AND** the indicator grows and fades in, and shrinks and fades out (`transition-[opacity,scale] duration-150`, `scale-50 opacity-0` while `data-starting-style` or `data-ending-style`)
- **AND** a native checkbox follows the button, hidden from sight, from screen readers and from the keyboard (`aria-hidden="true"`, `tabindex="-1"`)

### Requirement: Color

The checkbox MUST take its color, used for the box while checked or indeterminate and for focus, from the token named by `color`, primary by default, and set it on its root as `--checkbox-color` (the fill `--<color>`), `--checkbox-color-foreground` (`--<color>-foreground`) and `--checkbox-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** `--checkbox-color`, `--checkbox-color-foreground` and `--checkbox-color-text` are `--primary`, `--primary-foreground` and `--primary-text`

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

- **WHEN** `color` names a token of the user's own, like `custom`
- **THEN** it uses `--custom`, `--custom-foreground` and `--custom-text`
- **AND** where the theme does not define `--custom`, it is primary

#### Scenario: with color not a token

- **WHEN** `color` is a CSS color, like `#db2777`
- **THEN** it is primary

### Requirement: Size

The checkbox MUST set the size of its box after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it is the smallest box (`size-3`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it is a small box (`size-3.5`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it is a medium box (`size-4`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it is a large box (`size-4.5`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it is the largest box (`size-5`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Icon

While checked, the checkbox MUST show the icon named by `icon` in its indicator, `check` by default, with a thick stroke, hidden from screen readers.

#### Scenario: with icon check

- **WHEN** the checkbox is checked and `icon` is `check` or not given
- **THEN** the indicator shows the check icon, at 85% of the box, with a thick stroke (`size-[85%] shrink-0`, `stroke-width="3"`)
- **AND** it is hidden from screen readers (`aria-hidden="true"`)

#### Scenario: with icon heart

- **WHEN** the checkbox is checked and `icon` is `heart`
- **THEN** the indicator shows the heart icon in place of the check

### Requirement: IndeterminateIcon

While indeterminate, the checkbox MUST show the icon named by `indeterminateIcon` in its indicator, `minus` by default, in place of `icon`.

#### Scenario: with indeterminateIcon minus

- **WHEN** the checkbox is indeterminate and `indeterminateIcon` is `minus` or not given
- **THEN** the indicator shows the minus icon, like the check icon is shown while checked

#### Scenario: with indeterminateIcon x

- **WHEN** the checkbox is indeterminate and `indeterminateIcon` is `x`
- **THEN** the indicator shows the x icon in place of the minus

### Requirement: Disabled

When `disabled` is true, the checkbox MUST NOT be focused or change, MUST leave its form, and MUST look faded.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** the button and its native checkbox are disabled (`disabled`), and the button is marked so (`aria-disabled="true"`, `data-disabled`)
- **AND** it is faded, with a not-allowed cursor (`data-disabled:opacity-50 data-disabled:cursor-not-allowed`)

### Requirement: ReadOnly

When `readOnly` is true, the checkbox MUST stay focusable and submitted, but MUST NOT change.

#### Scenario: with readOnly

- **WHEN** `readOnly` is true
- **THEN** it is announced as read-only and marked so (`aria-readonly="true"`, `data-readonly`)
- **AND** it has a default cursor, and is not faded (`data-readonly:cursor-default`)

### Requirement: Required

The checkbox MUST block its form until it is checked when `required` is true, indeterminate not counting as checked, and look like an optional one.

#### Scenario: with required

- **WHEN** `required` is true
- **THEN** it is announced as required and marked so (`aria-required="true"`, `data-required`), and its native checkbox is `required`
- **AND** it looks like an optional checkbox

### Requirement: Slots

The `indicator` slot MUST render in the indicator, in place of the icon, while checked or indeterminate.

#### Scenario: with indicator slot

- **WHEN** the indicator slot is given and the checkbox is checked
- **THEN** its content shows in the indicator, in place of the icon

### Requirement: FormField

Inside a FormField, the checkbox MUST take its name, description, invalid state and size from the field. The field's name MUST win over its own, and its own `size` over the field's. While invalid, its border MUST turn to the error color, without a ring.

#### Scenario: in formField

- **WHEN** the checkbox is in a FormField with a label and a description
- **THEN** it is named by the field's label and described by its description (`aria-labelledby`, `aria-describedby`)

#### Scenario: in formField invalid

- **WHEN** the FormField has an error
- **THEN** the checkbox shows as invalid (`aria-invalid="true"`, `data-invalid`), described by the error
- **AND** while it is not checked, its border is in error, with no ring (`aria-invalid:border-error`)
- **AND** keyboard focus shows the ring in error (`aria-invalid:focus-visible:ring-error/30`)

#### Scenario: in formField size

- **WHEN** the FormField's size is `xl`
- **THEN** the checkbox is xl

#### Scenario: in formField size with own size

- **WHEN** the FormField's size is `lg` and the checkbox's `size` is `xs`
- **THEN** the checkbox is xs

### Requirement: Model

The checkbox MUST take `modelValue`, `true`, `false` or `indeterminate`, as its v-model, or start from `defaultValue` without one, unchecked without either. A press MUST check an unchecked or indeterminate checkbox and uncheck a checked one. It MUST emit `update:modelValue` with the new state each time it changes from inside. While checked, it MUST submit `value`, `on` by default, under `name`, in the form around it or in the one whose id is `form`, and nothing without a `name`, while unchecked or indeterminate, or while disabled.

#### Scenario: pressing it updates the model

- **WHEN** the user presses an unchecked checkbox, then presses it again
- **THEN** it emits `update:modelValue` with `true`, then with `false`

#### Scenario: follows the model

- **WHEN** `modelValue` is set and the user presses it, without the parent changing it
- **THEN** it keeps the state of `modelValue`
- **AND** when the parent sets `modelValue` to `indeterminate`, it is indeterminate (`aria-checked="mixed"`)

#### Scenario: submits with a form

- **WHEN** it is checked, with `name` `terms`, `value` `accepted` and `form` the id of a form elsewhere on the page
- **THEN** that form submits `accepted` as `terms`

#### Scenario: submits under the field's name

- **WHEN** it is checked, with `name` `terms`, in a FormField whose `name` is `field-terms`
- **THEN** its form submits `on` as `field-terms`

#### Scenario: a form reset restores the first state

- **WHEN** its form is reset
- **THEN** it returns to the state of `defaultValue`, or to unchecked without one

### Requirement: Events

The checkbox MUST emit `checkedChange` before each change from inside, with the new state and its details: why it changes, `reason`, the `event` behind it, and `cancel`, which stops the change. The `reason` MUST be `press`, `reset`, `restore` or `imperative`.

#### Scenario: it is pressed

- **WHEN** the user presses an unchecked checkbox
- **THEN** it emits `checkedChange` once, with `true` and the `reason` `press`

#### Scenario: a canceled change

- **WHEN** the listener of `checkedChange` calls `cancel` of its details
- **THEN** the checkbox does not change, and it does not emit `update:modelValue`

### Requirement: Slot props

The `indicator` slot MUST receive whether the checkbox is `checked` and whether it is `indeterminate`.

#### Scenario: state of an indeterminate checkbox

- **WHEN** the indicator slot renders in an indeterminate checkbox
- **THEN** it receives `checked` false and `indeterminate` true

### Requirement: Expose

The checkbox MUST expose `toggle`, `setChecked`, `getChecked` and `focus`. `toggle` MUST change it as a press would, and `setChecked` MUST set the given state; both MUST take an optional cause, a `reason`, `imperative` by default, and the `event` behind it, and return false when the change is canceled.

#### Scenario: expose reads and sets the state

- **WHEN** `toggle` is called on an unchecked checkbox, then `setChecked` with `indeterminate` and a `reason`
- **THEN** both return true, `getChecked` returns `true` and then `indeterminate`, and it emits `checkedChange` with the `reason` `imperative` and then the given one

#### Scenario: expose focuses it

- **WHEN** `focus` is called
- **THEN** focus is on the checkbox

### Requirement: Keyboard

The checkbox MUST be a tab stop unless disabled. Space MUST check or uncheck it, or check it while indeterminate, and Enter MUST submit its form without changing it.

#### Scenario: Space toggles it

- **WHEN** focus is on an unchecked checkbox and the user presses Space
- **THEN** it is checked

#### Scenario: Enter submits its form

- **WHEN** focus is on the checkbox in a form and the user presses Enter
- **THEN** the form submits, and the checkbox does not change
