# Password

## Purpose

A field that takes a password, hidden as it is typed, with an optional button that shows or hides it, optional icons before and after the text, in the variants, colors and sizes of the theme, that follows the FormField it is in.

## Requirements

### Requirement: Base

Every password MUST render a full-width box with rounded corners and a border around a native input that fills it. Its keyboard focus MUST show in its color whatever the variant. The input MUST NOT be autocorrected, capitalized or spellchecked.

#### Scenario: every password

- **WHEN** the password renders, whatever its props
- **THEN** it is a full-width row with rounded corners and a border, in the text color (`inline-flex w-full min-w-0 items-center rounded-md border text-foreground`)
- **AND** its colors change smoothly (`transition-[color,background-color,border-color,box-shadow]`)
- **AND** the input fills the space left by its icons and the toggle, with no background or outline of its own, and its placeholder is muted (`h-full w-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground`)
- **AND** the input is not autocorrected, capitalized or spellchecked (`autocapitalize="off"`, `autocorrect="off"`, `spellcheck="false"`)
- **AND** keyboard focus in the input shows a border in the text tone and a ring in the text tone at 30% on the box (`has-[input:focus-visible]:border-(--input-color-text) has-[input:focus-visible]:ring-[3px] has-[input:focus-visible]:ring-(--input-color-text)/30`)
- **AND** there is no toggle, unless `mask` is true

#### Scenario: with placeholder

- **WHEN** `placeholder` is `Enter your password` and it has no text
- **THEN** the input shows Enter your password, muted (`placeholder="Enter your password"`, `placeholder:text-muted-foreground`)

### Requirement: Prop modelValue

The password MUST take `modelValue` as its v-model, hold it, and mark its box and input as filled while it has text. It MUST emit `update:modelValue` with the new value as the user types.

#### Scenario: with modelValue

- **WHEN** `modelValue` is `correct horse`
- **THEN** it looks like with defaultValue

#### Scenario: with modelValue and defaultValue

- **WHEN** `modelValue` is `correct horse` and `defaultValue` is `Ignored`
- **THEN** the input holds correct horse

#### Scenario: typing updates the model

- **WHEN** the user types in the input
- **THEN** it emits `update:modelValue` with the whole password after each change

### Requirement: Prop defaultValue

Without `modelValue`, the password MUST hold `defaultValue`.

#### Scenario: with defaultValue

- **WHEN** `defaultValue` is `correct horse`
- **THEN** the input holds correct horse, hidden (`value="correct horse"`), and its box and input are marked as filled (`data-filled`)

### Requirement: Prop visible

The password MUST be shown when `visible` is true, and hidden otherwise. While shown, the input MUST be a text input, the toggle MUST be pressed and show an eye-off icon; while hidden, the input MUST be a password input, and the toggle MUST NOT be pressed and MUST show an eye icon. It MUST take `visible` as its `v-model:visible`, and MUST emit `update:visible` each time the password is shown or hidden, by the toggle, its form or the page; without `visible`, the toggle MUST still show and hide it.

#### Scenario: with visible

- **WHEN** `visible` and `mask` are true
- **THEN** the password is shown: the input is a text input (`type="text"`), and it, the toggle and the box are marked as shown (`data-visible`)
- **AND** the toggle is pressed (`aria-pressed="true"`) and shows an eye-off icon

#### Scenario: without visible

- **WHEN** `visible` is false or not given, and `mask` is true
- **THEN** the password is hidden: the input is a password input (`type="password"`)
- **AND** the toggle is not pressed (`aria-pressed="false"`) and shows an eye icon

#### Scenario: the toggle updates visible

- **WHEN** the user presses the toggle, then presses it again
- **THEN** it emits `update:visible` with true, then with false

### Requirement: Prop mask

The password MUST show a button after the text that shows or hides the password when `mask` is true, and MUST render no toggle when it is false, false by default. Pressing the toggle with a pointer MUST keep focus and the caret in the input.

#### Scenario: with mask

- **WHEN** `mask` is true
- **THEN** the toggle comes after the text, with a gap before it (`ms-2`)
- **AND** the toggle is a `button` named Show password that does not submit, controls the input, and is muted with rounded corners and a pointer cursor, turning to the foreground color on hover (`type="button"`, `aria-label="Show password"`, `aria-controls`, `inline-flex shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground interactive:hover:text-foreground`)
- **AND** keyboard focus on the toggle shows a ring in the text tone at 30% (`focus-visible:ring-[3px] focus-visible:ring-(--input-color-text)/30`)
- **AND** the toggle's icon fills it and is hidden from screen readers (`size-full`, `aria-hidden="true"`)
- **AND** it is marked as filled with the box and the input while it has text (`data-filled`)

#### Scenario: with mask false

- **WHEN** `mask` is false or not given
- **THEN** there is no toggle, and the text reaches the end of the box

#### Scenario: with mask and trailingIcon

- **WHEN** `mask` is true and `trailingIcon` is `info`
- **THEN** the toggle comes first, and the trailing box with the icon after it

#### Scenario: a pointer press on the toggle

- **WHEN** the input has focus and the user clicks the toggle
- **THEN** focus and the caret stay in the input

### Requirement: Prop autoComplete

The password MUST tell password managers what to offer through the input's `autocomplete`, set to `autoComplete`, `current-password` by default.

#### Scenario: with autoComplete current-password

- **WHEN** `autoComplete` is `current-password` or not given
- **THEN** the input asks for a saved password (`autocomplete="current-password"`)

#### Scenario: with autoComplete new-password

- **WHEN** `autoComplete` is `new-password`
- **THEN** the input asks for a new password (`autocomplete="new-password"`)

### Requirement: Prop variant

The password MUST style its border and background after `variant`: `outline`, `soft`, `subtle` or `plain`, outline by default. An unknown variant MUST fall back to outline.

#### Scenario: with variant outline

- **WHEN** `variant` is `outline` or not given
- **THEN** it has the input border, a transparent background, tinted in dark mode (`border-input dark:bg-input/30`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border and a muted background at 50% (`border-transparent bg-muted/50`)
- **AND** its background turns fully muted on hover, unless disabled or read-only, and on keyboard focus in the input (`interactive:hover:bg-muted has-[input:focus-visible]:bg-muted`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has the input border and a muted background (`border-input bg-muted`)

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border and no background (`border-transparent`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like outline

### Requirement: Prop color

The password MUST take its color, used for the focus border and ring and for `highlight`, from the token named by `color`, primary by default, and set it on its box as `--input-color` (the fill `--<color>`), `--input-color-foreground` (`--<color>-foreground`) and `--input-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** `--input-color`, `--input-color-foreground` and `--input-color-text` are `--primary`, `--primary-foreground` and `--primary-text`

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

### Requirement: Prop size

The password MUST set its height, side padding and text size, the size of its icons and the size of the toggle (with `mask`) after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it is the shortest, with extra small text (`h-7 px-2 text-xs`)
- **AND** its icons and the toggle are the smallest (`[&>svg]:size-3`, a `size-3` toggle)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it is short, with small text (`h-8 px-2.5 text-sm`)
- **AND** its icons and the toggle are small (`[&>svg]:size-3.5`, a `size-4` toggle)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it has a medium height and base text (`h-9 px-3 text-base`)
- **AND** its icons and the toggle are medium (`[&>svg]:size-4`, a `size-5` toggle)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it is tall, with large text (`h-10 px-3.5 text-lg`)
- **AND** its icons and the toggle are large (`[&>svg]:size-4.5`, a `size-6` toggle)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it is the tallest, with extra large text (`h-11 px-4 text-xl`)
- **AND** its icons and the toggle are the largest (`[&>svg]:size-5`, a `size-7` toggle)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Prop icon

The password MUST render `icon` in a box at its start, muted, before the text. Without `icon` or the leading slot, there MUST be no leading box. Pressing the leading icon MUST move focus to the input.

#### Scenario: with icon

- **WHEN** `icon` is `lock`
- **THEN** the lock icon shows in a box at the start, muted, with a gap before the text (`flex shrink-0 items-center pe-2 text-muted-foreground`)
- **AND** it lets presses through to the field and is hidden from screen readers (`pointer-events-none shrink-0`, `aria-hidden="true"`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given, without the leading slot
- **THEN** there is no leading box

#### Scenario: pressing the leading icon focuses the field

- **WHEN** the user presses the leading icon
- **THEN** focus is in the input

### Requirement: Prop trailingIcon

The password MUST render `trailingIcon` in a box at its end, muted, after the toggle. Without `trailingIcon` or the trailing slot, there MUST be no trailing box. Pressing the trailing icon MUST move focus to the input.

#### Scenario: with trailingIcon

- **WHEN** `trailingIcon` is `info`
- **THEN** the info icon shows in a box at the end, as tall as the input, muted, with a gap before it (`flex shrink-0 items-center gap-1.5 self-stretch py-1 ps-2 text-muted-foreground`)
- **AND** it lets presses through to the field and is hidden from screen readers (`pointer-events-none shrink-0`, `aria-hidden="true"`)

#### Scenario: with trailingIcon empty

- **WHEN** `trailingIcon` is empty or not given, without the trailing slot
- **THEN** there is no trailing box

#### Scenario: pressing the trailing icon focuses the field

- **WHEN** the user presses the trailing icon
- **THEN** focus is in the input

### Requirement: Prop highlight

When `highlight` is true, the password MUST show its border in the text tone of its color, even without focus.

#### Scenario: with highlight

- **WHEN** `highlight` is true
- **THEN** its border is in the text tone (`border-(--input-color-text)`), in place of the variant's border

#### Scenario: with highlight and variant plain

- **WHEN** `highlight` is true and `variant` is `plain`
- **THEN** its border shows in the text tone, in place of the transparent one, with no background

### Requirement: Prop disabled

When `disabled` is true, the password MUST NOT let the password be edited, shown or hidden, and MUST look faded.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** the input is disabled (`disabled`), and it and the box are marked so (`data-disabled`)
- **AND** the box is faded (`data-disabled:opacity-50`), and the input has a not-allowed cursor (`data-disabled:cursor-not-allowed`)

### Requirement: Prop readOnly

When `readOnly` is true, the password MUST keep its value from changing and submitted, and its toggle MUST still show and hide it.

#### Scenario: with readOnly

- **WHEN** `readOnly` is true
- **THEN** the input is read-only (`readonly`), and it and the box are marked so (`data-readonly`)
- **AND** it is not faded

### Requirement: Prop required

The password MUST need a value before its form submits when `required` is true, and look like an optional one.

#### Scenario: with required

- **WHEN** `required` is true
- **THEN** the input is required (`required`), and it and the box are marked so (`data-required`)
- **AND** it looks like an optional password

### Requirement: Slot leading

The `leading` slot MUST render in the leading area in place of `icon`, and that area MUST render when either the slot or `icon` is given. The text MUST start after the leading content, however wide it is.

#### Scenario: with leading slot

- **WHEN** the leading slot is given and `icon` is `lock`
- **THEN** its content shows in the leading area, in place of the icon, and the text starts after it

### Requirement: Slot trailing

The `trailing` slot MUST render in the trailing box after the toggle, in place of `trailingIcon`, and that box MUST render when either the slot or `trailingIcon` is given. The text MUST end before the trailing content, however wide it is.

#### Scenario: with trailing slot

- **WHEN** the trailing slot is given
- **THEN** its content shows in the trailing box

### Requirement: Slot iconToggle

The `iconToggle` slot MUST render inside the toggle in place of its icon, and the toggle MUST keep its name and behavior. It MUST receive whether the password is shown, `visible`.

#### Scenario: with iconToggle slot

- **WHEN** the iconToggle slot is given and `mask` is true
- **THEN** its content shows inside the toggle, in place of the eye icon

#### Scenario: iconToggle follows the toggle

- **WHEN** the user presses the toggle of a hidden password
- **THEN** the iconToggle slot receives `visible` true, after false

### Requirement: Context FormField

Inside a FormField, the password MUST take its name, description, invalid state and size from the field. The field's name MUST win over its own `name`, and its own `size` over the field's. While invalid, its border MUST be in error, with no ring; only keyboard focus MUST show a ring, in error instead of its color. The same MUST hold when `aria-invalid="true"` is given to the password outside a FormField.

#### Scenario: in formField

- **WHEN** the password is in a FormField with a label and a description
- **THEN** the input is named by the field's label and described by its description (`aria-labelledby`, `aria-describedby`)

#### Scenario: in formField invalid

- **WHEN** the FormField has an error
- **THEN** the input shows as invalid (`aria-invalid="true"`, `data-invalid`), described by the description and the error, which shows after it
- **AND** its border is in error, in place of its variant's and its highlight's, and there is no ring (`has-[input[aria-invalid=true]]:border-error`)
- **AND** keyboard focus keeps the border in error and shows the ring in error at 30% (`has-[input[aria-invalid=true]:focus-visible]:ring-error/30`)

#### Scenario: in formField invalid with highlight

- **WHEN** the FormField has an error and `highlight` is true
- **THEN** its border is in error, in place of the text tone

#### Scenario: with aria-invalid

- **WHEN** `aria-invalid="true"` is given to the password outside a FormField
- **THEN** it looks like a password in an invalid FormField

#### Scenario: in formField name with own name

- **WHEN** the FormField's name is `password` and the password's `name` is `secret`
- **THEN** the input submits as `password` (`name="password"`)

#### Scenario: in formField size

- **WHEN** the FormField's size is `xl`
- **THEN** the password is xl

#### Scenario: in formField size with own size

- **WHEN** the FormField's size is `lg` and the password's `size` is `xs`
- **THEN** the password is xs

### Requirement: Behavior privacy

Submitting or resetting its form, and leaving the page, MUST hide a shown password.

#### Scenario: a form submit or reset hides it

- **WHEN** the password is shown and its form submits or is reset
- **THEN** it is hidden

### Requirement: Behavior localization

The password MUST name its toggle with the `showPassword` text of the locale, Show password in English.

#### Scenario: the toggle's name follows the locale

- **WHEN** the locale's `showPassword` message is set
- **THEN** the toggle is named with it (`aria-label`)
