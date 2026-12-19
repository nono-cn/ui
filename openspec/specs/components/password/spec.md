# Password

## Purpose

A field that takes a password, hidden as it is typed, with a button that shows or hides it, an optional icon before the text, in the variants, colors and sizes of the theme, that follows the FormField it is in.

## Requirements

### Requirement: Common

Every password MUST render a full-width box that holds a native input and, at its end, a button that shows or hides the password. The input MUST NOT be autocorrected, capitalized or spellchecked.

#### Scenario: every password

- **WHEN** the password renders, whatever its props
- **THEN** it is a full-width box that places its parts over the input (`relative inline-flex w-full min-w-0 items-center`)
- **AND** the input is a full-width `input` with a border and rounded corners, a transparent background and text in the foreground color, with a muted placeholder and no outline, whose colors change smoothly (`w-full min-w-0 rounded-md border bg-transparent text-foreground placeholder:text-muted-foreground outline-none`, `transition-[color,background-color,border-color,box-shadow]`)
- **AND** the input is not autocorrected, capitalized or spellchecked (`autocapitalize="off"`, `autocorrect="off"`, `spellcheck="false"`)
- **AND** keyboard focus on the input shows a border in the text tone and a ring in the text tone at 30% (`focus-visible:border-(--input-color-text) focus-visible:ring-[3px] focus-visible:ring-(--input-color-text)/30`)
- **AND** at the end, over the input and as tall as it, a muted area holds the toggle (`absolute inset-y-0 end-0 flex items-center gap-1.5 py-1 text-muted-foreground`)
- **AND** the toggle is a `button` that does not submit, controls the input, and is muted with rounded corners and a pointer cursor, turning to the foreground color on hover (`type="button"`, `aria-controls`, `inline-flex shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground interactive:hover:text-foreground`)
- **AND** keyboard focus on the toggle shows a ring in the text tone at 30% (`focus-visible:ring-[3px] focus-visible:ring-(--input-color-text)/30`)
- **AND** the toggle's icon fills it and is hidden from screen readers (`size-full`, `aria-hidden="true"`)

#### Scenario: with placeholder

- **WHEN** `placeholder` is `Enter your password` and it has no text
- **THEN** the input shows Enter your password, muted (`placeholder="Enter your password"`, `placeholder:text-muted-foreground`)

### Requirement: Value

The password MUST hold `modelValue`, or `defaultValue` without it, and mark its box, input and toggle as filled while it has text.

#### Scenario: with defaultValue

- **WHEN** `defaultValue` is `correct horse`
- **THEN** the input holds correct horse, hidden (`value="correct horse"`), and its box, input and toggle are marked as filled (`data-filled`)

#### Scenario: with modelValue

- **WHEN** `modelValue` is `correct horse`
- **THEN** it looks like with defaultValue

#### Scenario: with modelValue and defaultValue

- **WHEN** `modelValue` is `correct horse` and `defaultValue` is `Ignored`
- **THEN** the input holds correct horse

### Requirement: DefaultVisible

The password MUST start shown when `defaultVisible` is true and `visible` is not set, and hidden otherwise. While shown, the input MUST be a text input, the toggle MUST be pressed and show an eye-off icon; while hidden, the input MUST be a password input, and the toggle MUST NOT be pressed and MUST show an eye icon.

#### Scenario: with defaultVisible

- **WHEN** `defaultVisible` is true
- **THEN** the password is shown: the input is a text input (`type="text"`), and it, the toggle and the box are marked as shown (`data-visible`)
- **AND** the toggle is pressed (`aria-pressed="true"`) and shows an eye-off icon

#### Scenario: without defaultVisible

- **WHEN** `defaultVisible` is false or not given
- **THEN** the password is hidden: the input is a password input (`type="password"`)
- **AND** the toggle is not pressed (`aria-pressed="false"`) and shows an eye icon

### Requirement: AutoComplete

The password MUST tell password managers what to offer through the input's `autocomplete`, set to `autoComplete`, `current-password` by default.

#### Scenario: with autoComplete current-password

- **WHEN** `autoComplete` is `current-password` or not given
- **THEN** the input asks for a saved password (`autocomplete="current-password"`)

#### Scenario: with autoComplete new-password

- **WHEN** `autoComplete` is `new-password`
- **THEN** the input asks for a new password (`autocomplete="new-password"`)

### Requirement: Variant

The password MUST style its input's border and background after `variant`: `outline`, `soft`, `subtle` or `plain`, outline by default. An unknown variant MUST fall back to outline.

#### Scenario: with variant outline

- **WHEN** `variant` is `outline` or not given
- **THEN** the input has the input border, a transparent background, tinted in dark mode (`border-input dark:bg-input/30`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** the input has no visible border and a muted background at 50% (`border-transparent bg-muted/50`)
- **AND** its background turns fully muted on hover, unless disabled or read-only, and on keyboard focus (`interactive:hover:bg-muted focus-visible:bg-muted`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** the input has the input border and a muted background (`border-input bg-muted`)

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** the input has no visible border and no background (`border-transparent`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like outline

### Requirement: Color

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

### Requirement: Size

The password MUST set the height, padding and text of its input, the room it leaves for the icon and the toggle, the size of the icon and of the toggle, and the size of icons in its leading and trailing areas after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. With the trailing slot, the input MUST leave room for it too. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** the input is the shortest, with extra small text (`h-7 px-2 text-xs`), leaving room for the icon and the toggle (`ps-7 pe-7`)
- **AND** the icon and the toggle are the smallest (`ps-2 [&>svg]:size-3`, `pe-2 [&>svg]:size-3`, a `size-3` toggle)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** the input is short, with small text (`h-8 px-2.5 text-sm`), leaving room for the icon and the toggle (`ps-8 pe-8`)
- **AND** the icon and the toggle are small (`ps-2.5 [&>svg]:size-3.5`, `pe-2.5 [&>svg]:size-3.5`, a `size-4` toggle)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** the input is medium, with base text (`h-9 px-3 text-base`), leaving room for the icon and the toggle (`ps-9 pe-9`)
- **AND** the icon and the toggle are medium (`ps-3 [&>svg]:size-4`, `pe-3 [&>svg]:size-4`, a `size-5` toggle)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** the input is tall, with large text (`h-10 px-3.5 text-lg`), leaving room for the icon and the toggle (`ps-10 pe-10`)
- **AND** the icon and the toggle are large (`ps-3.5 [&>svg]:size-4.5`, `pe-3.5 [&>svg]:size-4.5`, a `size-6` toggle)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** the input is the tallest, with extra large text (`h-11 px-4 text-xl`), leaving room for the icon and the toggle (`ps-11 pe-11`)
- **AND** the icon and the toggle are the largest (`ps-4 [&>svg]:size-5`, `pe-4 [&>svg]:size-5`, a `size-7` toggle)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

#### Scenario: with size xs and trailing slot

- **WHEN** `size` is `xs` and the trailing slot is given
- **THEN** the input leaves room for the slot and the toggle (`pe-11`)

#### Scenario: with size sm and trailing slot

- **WHEN** `size` is `sm` and the trailing slot is given
- **THEN** the input leaves room for the slot and the toggle (`pe-14`)

#### Scenario: with size md and trailing slot

- **WHEN** `size` is `md` and the trailing slot is given
- **THEN** the input leaves room for the slot and the toggle (`pe-17`)

#### Scenario: with size lg and trailing slot

- **WHEN** `size` is `lg` and the trailing slot is given
- **THEN** the input leaves room for the slot and the toggle (`pe-19`)

#### Scenario: with size xl and trailing slot

- **WHEN** `size` is `xl` and the trailing slot is given
- **THEN** the input leaves room for the slot and the toggle (`pe-22`)

### Requirement: Icon

The password MUST show `icon` before the text, in a muted area at the start of the input, and MUST leave room for it in the input. An empty or missing `icon`, without the leading slot, MUST render no leading area.

#### Scenario: with icon

- **WHEN** `icon` is `lock`
- **THEN** a muted area over the start of the input, as tall as it, holds the icon (`absolute inset-y-0 start-0 flex items-center text-muted-foreground`)
- **AND** the icon does not take pointer events and is hidden from screen readers (`pointer-events-none shrink-0`, `aria-hidden="true"`)
- **AND** the input leaves room for it at its start

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given, without the leading slot
- **THEN** there is no leading area, and the input has its plain padding at the start

### Requirement: Highlight

When `highlight` is true, the password MUST show the input's border in the text tone of its color, even without focus.

#### Scenario: with highlight

- **WHEN** `highlight` is true
- **THEN** the input's border is in the text tone (`border-(--input-color-text)`), in place of the variant's border

### Requirement: Disabled

When `disabled` is true, the password MUST NOT let the password be edited, shown or hidden, and MUST look faded.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** the input and the toggle are disabled (`disabled`), and they and the box are marked so (`data-disabled`)
- **AND** the box is faded (`data-disabled:opacity-50`), and the input and the toggle have a not-allowed cursor (`data-disabled:cursor-not-allowed`)
- **AND** the toggle does not change color on hover

### Requirement: ReadOnly

When `readOnly` is true, the password MUST keep its value from changing and submitted, and its toggle MUST still show and hide it.

#### Scenario: with readOnly

- **WHEN** `readOnly` is true
- **THEN** the input is read-only (`readonly`), and it, the toggle and the box are marked so (`data-readonly`)
- **AND** it is not faded, and the toggle stays enabled

### Requirement: Required

The password MUST need a value before its form submits when `required` is true, and look like an optional one.

#### Scenario: with required

- **WHEN** `required` is true
- **THEN** the input is required (`required`), and it, the toggle and the box are marked so (`data-required`)
- **AND** it looks like an optional password

### Requirement: Slots

The `leading` slot MUST render in the leading area in place of `icon`, and that area MUST render when either the slot or `icon` is given. The `trailing` slot MUST render in the trailing area before the toggle, and the input MUST leave room for it. The `iconToggle` slot MUST render inside the toggle in place of its icon, and the toggle MUST keep its name and behavior.

#### Scenario: with leading slot

- **WHEN** the leading slot is given and `icon` is `lock`
- **THEN** its content shows in the leading area, in place of the icon, and the input leaves room for it

#### Scenario: with trailing slot

- **WHEN** the trailing slot is given
- **THEN** its content shows in the trailing area, before the toggle, and the input leaves room for both

#### Scenario: with iconToggle slot

- **WHEN** the iconToggle slot is given
- **THEN** its content shows inside the toggle, in place of the eye icon

### Requirement: FormField

Inside a FormField, the password MUST take its name, description, invalid state and size from the field. The field's name MUST win over its own `name`, and its own `size` over the field's. While invalid, the input's border MUST be in error, with no ring; only keyboard focus MUST show a ring, in error instead of its color. The same MUST hold when `aria-invalid="true"` is given to the password outside a FormField.

#### Scenario: in formField

- **WHEN** the password is in a FormField with a label and a description
- **THEN** the input is named by the field's label and described by its description (`aria-labelledby`, `aria-describedby`)

#### Scenario: in formField invalid

- **WHEN** the FormField has an error
- **THEN** the input shows as invalid (`aria-invalid="true"`, `data-invalid`), described by the error
- **AND** its border is in error, in place of its variant's and its highlight's, and there is no ring (`aria-invalid:border-error`)
- **AND** keyboard focus keeps the border in error and shows the ring in error at 30% (`aria-invalid:focus-visible:ring-error/30`)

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

### Requirement: Model

The password MUST take `modelValue` as its v-model and MUST emit `update:modelValue` with the new value as the user types. It MUST take `visible` as its `v-model:visible`, or start from `defaultVisible` without one, and MUST emit `update:visible` each time the password is shown or hidden, by the toggle, its form or the page. It MUST submit the password under `name`, in the form around it or in the one whose id is `form`, and nothing without a `name` or while disabled. Submitting or resetting its form, and leaving the page, MUST hide a shown password; a reset MUST also return it to `defaultValue`.

#### Scenario: typing updates the model

- **WHEN** the user types in the input
- **THEN** it emits `update:modelValue` with the whole password after each change

#### Scenario: the toggle updates visible

- **WHEN** the user presses the toggle, then presses it again
- **THEN** it emits `update:visible` with true, then with false

#### Scenario: submits with a form

- **WHEN** it has a value, with `name` `password` and `form` the id of a form elsewhere on the page
- **THEN** that form submits the value as `password`

#### Scenario: a form submit or reset hides it

- **WHEN** the password is shown and its form submits or is reset
- **THEN** it is hidden, and a reset returns it to `defaultValue`

### Requirement: Slot props

The `trailing` slot MUST receive whether the password is shown, `visible`, and whether Caps Lock is on while the input has focus, `capsLock`. The `iconToggle` slot MUST receive `visible`.

#### Scenario: slots follow the toggle

- **WHEN** the user presses the toggle of a hidden password
- **THEN** the trailing and iconToggle slots receive `visible` true, after false

#### Scenario: Caps Lock in the trailing slot

- **WHEN** Caps Lock is on while the input has focus
- **THEN** the trailing slot receives `capsLock` true

### Requirement: Keyboard

Tab MUST move from the input to the toggle. Space or Enter on the toggle MUST show or hide the password, and Enter in the input MUST submit its form.

#### Scenario: the toggle by keyboard

- **WHEN** focus is on the toggle and the user presses Space or Enter
- **THEN** the password is shown, or hidden if it was shown

#### Scenario: Enter submits

- **WHEN** focus is on the input and the user presses Enter
- **THEN** its form submits, and the password is not shown

### Requirement: Focus

Pressing the toggle with a pointer MUST keep focus and the caret in the input, and pressing the leading icon MUST move focus to the input.

#### Scenario: a pointer press on the toggle

- **WHEN** the input has focus and the user clicks the toggle
- **THEN** focus and the caret stay in the input

#### Scenario: pressing the leading icon focuses the field

- **WHEN** the user presses the leading icon
- **THEN** focus is in the input

### Requirement: Announcements

The toggle MUST keep the same name whether the password is shown or not, and MUST be announced as pressed while it is shown (`aria-pressed`).

#### Scenario: the toggle is announced as pressed

- **WHEN** the password is shown
- **THEN** the toggle is announced with its same name, as pressed (`aria-pressed="true"`)

### Requirement: Localization

The password MUST name its toggle with the `showPassword` text of the locale, Show password in English.

#### Scenario: the toggle's name follows the locale

- **WHEN** the locale's `showPassword` message is set
- **THEN** the toggle is named with it (`aria-label`)
