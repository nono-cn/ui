# Switch

## Purpose

A control that turns a setting on or off as soon as it changes: a track with a thumb that slides to the end while on, with optional icons in the thumb and a loading state while a change is saved, in the colors and sizes of the theme, that follows the FormField it is in.

## Requirements

### Requirement: Common

Every switch MUST render as a button announced as a switch, with a thumb inside it, followed by a hidden native checkbox that takes part in its form. While on, the track MUST fill with its color and the thumb MUST slide to the end, to the left in right-to-left text.

#### Scenario: every switch

- **WHEN** the switch renders, whatever its props
- **THEN** it is a `button` announced as a switch, marked as on or off (`role="switch"`, `aria-checked`, `data-checked`, `data-unchecked`)
- **AND** it is a pill-shaped track in the input color, with a transparent border, a little padding and a pointer cursor, whose colors change smoothly (`inline-flex shrink-0 cursor-pointer items-center rounded-full border border-transparent bg-input p-px`, `transition-[background-color,border-color,box-shadow]`)
- **AND** while on, the track is filled with the color (`data-checked:bg-(--switch-color)`)
- **AND** keyboard focus shows a ring in the text tone (`focus-visible:ring-[3px] focus-visible:ring-(--switch-color-text)/30`)
- **AND** the thumb is a `span`, a circle on the page background with a shadow, that lets presses through, centers its content and is muted, marked as on or off like the track (`pointer-events-none flex items-center justify-center rounded-full bg-background shadow-sm text-muted-foreground`)
- **AND** while on, the thumb's content is in the text tone (`data-checked:text-(--switch-color-text)`)
- **AND** a hidden native checkbox follows the button, out of the tab order and hidden from screen readers (`type="checkbox"`, `tabindex="-1"`, `aria-hidden="true"`)

### Requirement: Color

The switch MUST take its color, used for the track while on and for the focus ring, from the token named by `color`, primary by default, and set it on its root as `--switch-color` (the fill `--<color>`), `--switch-color-foreground` (`--<color>-foreground`) and `--switch-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** `--switch-color`, `--switch-color-foreground` and `--switch-color-text` are `--primary`, `--primary-foreground` and `--primary-text`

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

The switch MUST set the width of its track, the size of its thumb and how far the thumb slides while on after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default, so the thumb always reaches the end of the track. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it has the narrowest track and the smallest thumb (`w-6`, `size-2.5 data-checked:translate-x-2.5 rtl:data-checked:-translate-x-2.5`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it has a narrow track and a small thumb (`w-7`, `size-3 data-checked:translate-x-3 rtl:data-checked:-translate-x-3`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it has a medium track and thumb (`w-8`, `size-3.5 data-checked:translate-x-3.5 rtl:data-checked:-translate-x-3.5`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it has a wide track and a large thumb (`w-9`, `size-4 data-checked:translate-x-4 rtl:data-checked:-translate-x-4`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it has the widest track and the largest thumb (`w-10`, `size-4.5 data-checked:translate-x-4.5 rtl:data-checked:-translate-x-4.5`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: CheckedIcon

The switch MUST show `checkedIcon` in the thumb while it is on, and no icon while it is off unless `uncheckedIcon` is set. Without `checkedIcon`, the thumb MUST be empty while on.

#### Scenario: with checkedIcon

- **WHEN** `checkedIcon` is `check`, `uncheckedIcon` is `x` and it is on
- **THEN** the check icon shows in the thumb, at 70% of its size (`size-[70%] shrink-0`), and the x icon does not
- **AND** it is hidden from screen readers (`aria-hidden="true"`)

### Requirement: UncheckedIcon

The switch MUST show `uncheckedIcon` in the thumb while it is off. Without `uncheckedIcon`, the thumb MUST be empty while off.

#### Scenario: with uncheckedIcon

- **WHEN** `checkedIcon` is `check`, `uncheckedIcon` is `x` and it is off
- **THEN** the x icon shows in the thumb, like the checked icon, and the check icon does not

### Requirement: Loading

While `loading` is true, the switch MUST show `loadingIcon`, a spinner by default, spinning in the thumb in place of its icons, and MUST be marked busy. It MUST stay focusable and submitted, but MUST ignore presses, form resets and restores; the changes made through its exposed methods MUST still go through.

#### Scenario: with loading

- **WHEN** `loading` is true
- **THEN** it is marked busy, with a wait cursor (`aria-busy="true"`, `aria-busy:cursor-wait`)
- **AND** the spinner icon spins in the thumb (`animate-spin`)

#### Scenario: with loading and checkedIcon

- **WHEN** `loading` is true, `checkedIcon` is `check` and it is on
- **THEN** the spinner shows in place of the check icon

#### Scenario: with loading and loadingIcon

- **WHEN** `loading` is true and `loadingIcon` is `refresh`
- **THEN** the refresh icon spins in the thumb in place of the spinner

### Requirement: Disabled

When `disabled` is true, the switch MUST NOT be focused or changed, MUST be left out of its form, and MUST look faded.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** it is a disabled button, marked as disabled, and so is its thumb (`disabled`, `aria-disabled="true"`, `data-disabled`)
- **AND** its checkbox is disabled
- **AND** it is faded, with a not-allowed cursor (`data-disabled:opacity-50 data-disabled:cursor-not-allowed`)

### Requirement: ReadOnly

When `readOnly` is true, the switch MUST stay focusable and submitted, but MUST NOT change from a press.

#### Scenario: with readOnly

- **WHEN** `readOnly` is true
- **THEN** it is announced as read-only, and it and its thumb are marked so (`aria-readonly="true"`, `data-readonly`)
- **AND** it has a default cursor, and is not faded (`data-readonly:cursor-default`)

### Requirement: Required

The switch MUST block its form until it is on when `required` is true, and look like an optional one.

#### Scenario: with required

- **WHEN** `required` is true
- **THEN** it is announced as required, and it and its thumb are marked so (`aria-required="true"`, `data-required`)
- **AND** its checkbox is required
- **AND** it looks like an optional switch

### Requirement: Slots

The `thumb` slot MUST render inside the thumb, in place of the icons and the spinner.

#### Scenario: with thumb slot

- **WHEN** the thumb slot is given, with `checkedIcon` and `uncheckedIcon`
- **THEN** the slot content shows in the thumb, and no icon does

### Requirement: FormField

Inside a FormField, the switch MUST take its id, name, description, invalid state and size from the field. The field's name MUST win over its own, and its own `size` over the field's. While invalid, the track's border MUST turn to the error color, without a ring; only keyboard focus MUST show a ring, in the error color.

#### Scenario: in formField

- **WHEN** the switch is in a FormField with a label and a description
- **THEN** it is named by the field's label and described by its description (`aria-labelledby`, `aria-describedby`)

#### Scenario: in formField invalid

- **WHEN** the FormField has an error
- **THEN** it shows as invalid (`aria-invalid="true"`, `data-invalid`), described by the error
- **AND** the border of its track is in error, with no ring (`aria-invalid:border-error`)
- **AND** its focus ring is in error (`aria-invalid:focus-visible:ring-error/30`)

#### Scenario: in formField size

- **WHEN** the FormField's size is `xl`
- **THEN** the switch is xl

#### Scenario: in formField size with own size

- **WHEN** the FormField's size is `lg` and the switch's `size` is `xs`
- **THEN** the switch is xs

### Requirement: Model

The switch MUST take `modelValue`, whether it is on, as its v-model, or start from `defaultValue` without one. It MUST emit `update:modelValue` with the new state each time it turns on or off from inside, and not when the change is canceled. While on, it MUST submit `value`, `on` by default, under `name`, in the form around it or in the one whose id is `form`, and nothing while off, without a `name` or while disabled.

#### Scenario: pressing it updates the model

- **WHEN** the user presses it twice
- **THEN** it emits `update:modelValue` with true, then with false

#### Scenario: follows the model

- **WHEN** `modelValue` is set and the user presses it, without the parent changing it
- **THEN** it stays as `modelValue` says
- **AND** when the parent changes `modelValue`, it follows

#### Scenario: submits with a form

- **WHEN** it is on, with `name` `notifications`, `value` `daily` and `form` the id of a form elsewhere on the page
- **THEN** that form submits `daily` as `notifications`

#### Scenario: submits under the field's name

- **WHEN** it is on with `name` `own-name`, in a FormField whose `name` is `field-name`
- **THEN** its form submits it as `field-name`

#### Scenario: a form reset restores the default

- **WHEN** its form is reset, and it is not loading
- **THEN** it returns to `defaultValue`, or to off without one

### Requirement: Events

The switch MUST emit `checkedChange` before each change, with the new state and its details: why it changes, `reason`, the `event` behind it, and `cancel`, which stops the change. The `reason` MUST be `press`, `reset`, `restore` or `imperative`. While loading, it MUST cancel every change but the imperative ones before emitting.

#### Scenario: it is pressed

- **WHEN** the user presses it while off
- **THEN** it emits `checkedChange` once, with true and the `reason` `press`

#### Scenario: a canceled change

- **WHEN** the listener of `checkedChange` calls `cancel` of its details
- **THEN** it does not change, and it does not emit `update:modelValue`

#### Scenario: a press while loading

- **WHEN** the user presses it while `loading` is true
- **THEN** it does not change, and emits neither `checkedChange` nor `update:modelValue`

#### Scenario: an imperative change while loading

- **WHEN** `setChecked` is called while `loading` is true
- **THEN** it changes, and emits `checkedChange` with the `reason` `imperative`

### Requirement: Slot props

The `thumb` slot MUST receive whether the switch is on, `checked`, and whether it is `loading`.

#### Scenario: state of the thumb

- **WHEN** the thumb slot renders in a switch that is on and loading
- **THEN** it receives `checked` true and `loading` true

### Requirement: Expose

The switch MUST expose `toggle`, `setChecked`, `getChecked` and `focus`. `toggle` and `setChecked` MUST take an optional cause, a `reason`, `imperative` by default, and the `event` behind it, and return false when the change is canceled.

#### Scenario: expose reads and sets the state

- **WHEN** `toggle` is called on a switch that is off, then `setChecked` with false and a `reason`
- **THEN** both return true, `getChecked` returns true after the first and false after the second, and it emits `checkedChange` with `imperative`, then with that `reason`

#### Scenario: expose focuses it

- **WHEN** `focus` is called
- **THEN** focus is on the switch

### Requirement: Keyboard

The switch MUST be a single tab stop. Space MUST turn it on or off, and Enter MUST submit its form without changing it.

#### Scenario: Space toggles it

- **WHEN** focus is on the switch and the user presses Space
- **THEN** it turns on or off

#### Scenario: Enter submits its form

- **WHEN** focus is on the switch inside a form and the user presses Enter
- **THEN** the form submits and the switch does not change
