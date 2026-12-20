# Input

## Purpose

A one-line text field with optional icons on either side and a button to clear it, in the variants, colors and sizes of the theme, that follows the FormField it is in.

## Requirements

### Requirement: Base

Every input MUST render as a full-width group with rounded corners and a border around a native `<input>` that fills it. Its keyboard focus MUST show in its color whatever the variant.

#### Scenario: every input

- **WHEN** the input renders, whatever its props
- **THEN** it is a full-width row with rounded corners and a border, in the text color (`inline-flex w-full min-w-0 items-center rounded-md border text-foreground`)
- **AND** its colors change smoothly (`transition-[color,background-color,border-color,box-shadow]`)
- **AND** the `<input>` fills the space left by its icons, with no background or outline of its own, and its placeholder is muted (`h-full w-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground`)
- **AND** keyboard focus in the `<input>` shows a border in the text tone and a ring in the text tone at 30% on the group (`has-[input:focus-visible]:border-(--input-color-text) has-[input:focus-visible]:ring-[3px] has-[input:focus-visible]:ring-(--input-color-text)/30`)

#### Scenario: with placeholder

- **WHEN** `placeholder` is `Search docs` and it has no text
- **THEN** the `<input>` shows Search docs, muted (`placeholder="Search docs"`, `placeholder:text-muted-foreground`)

### Requirement: Prop modelValue

The input MUST take `modelValue` as its v-model and show it, and emit `update:modelValue` with its text on every change, whether the user types or clears it.

#### Scenario: with modelValue

- **WHEN** `modelValue` is `Design systems`
- **THEN** it looks like with defaultValue

#### Scenario: with modelValue and defaultValue

- **WHEN** `modelValue` is `Design systems` and `defaultValue` is `Ignored`
- **THEN** the `<input>` shows Design systems

#### Scenario: typing updates the model

- **WHEN** the user types `ab`
- **THEN** it emits `update:modelValue` with `a`, then with `ab`

#### Scenario: clearing updates the model

- **WHEN** the user presses the clear button
- **THEN** the text is emptied, and it emits `update:modelValue` with an empty text

### Requirement: Prop defaultValue

Without `modelValue`, the input MUST show `defaultValue`. It MUST mark its group and `<input>` as filled while it has text.

#### Scenario: with defaultValue

- **WHEN** `defaultValue` is `Design systems`
- **THEN** the `<input>` shows Design systems (`value="Design systems"`), and its group and `<input>` are marked as filled (`data-filled`)

### Requirement: Prop variant

The input MUST style its border and background after `variant`: `outline`, `soft`, `subtle` or `plain`, outline by default. An unknown variant MUST fall back to outline.

#### Scenario: with variant outline

- **WHEN** `variant` is `outline` or not given
- **THEN** it has a border in the input border color, with a tinted background in dark mode (`border-input dark:bg-input/30`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border (`border-transparent`)
- **AND** its background is muted at 50%, fully muted on hover and while focused (`bg-muted/50 interactive:hover:bg-muted has-[input:focus-visible]:bg-muted`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the input border color and a muted background (`border-input bg-muted`)

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border and no background (`border-transparent`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like outline

### Requirement: Prop color

The input MUST take its color, used for focus and highlight, from the token named by `color`, primary by default, and set it on its root as `--input-color` (the fill `--<color>`), `--input-color-foreground` (`--<color>-foreground`) and `--input-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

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

The input MUST set its height, side padding and text size, the size of its icons and clear x, and how far the clear button reaches into the end padding, after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it is the shortest, with extra small text (`h-7 px-2 text-xs`)
- **AND** its icons and the clear x are the smallest (`[&>svg]:size-3`), and the clear button reaches into the end padding (`last:-me-1`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it is short, with small text (`h-8 px-2.5 text-sm`)
- **AND** its icons and the clear x are small (`[&>svg]:size-3.5`), and the clear button reaches into the end padding (`last:-me-1.5`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it has a medium height and base text (`h-9 px-3 text-base`)
- **AND** its icons and the clear x are medium (`[&>svg]:size-4`), and the clear button reaches into the end padding (`last:-me-2`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it is tall, with large text (`h-10 px-3.5 text-lg`)
- **AND** its icons and the clear x are large (`[&>svg]:size-4.5`), and the clear button reaches into the end padding (`last:-me-2.5`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it is the tallest, with extra large text (`h-11 px-4 text-xl`)
- **AND** its icons and the clear x are the largest (`[&>svg]:size-5`), and the clear button reaches into the end padding (`last:-me-3`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Prop icon

The input MUST render `icon` in a box at its start, muted, before the text, and pressing it MUST focus the field. Without `icon` or the leading slot, there MUST be no leading box.

#### Scenario: with icon

- **WHEN** `icon` is `search`
- **THEN** the search icon shows in a box at the start, muted, with a gap before the text (`flex shrink-0 items-center pe-2 text-muted-foreground`)
- **AND** it lets presses through to the field (`pointer-events-none shrink-0`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given
- **THEN** there is no leading box

#### Scenario: pressing the leading icon focuses the field

- **WHEN** the user presses the leading icon
- **THEN** focus is in the field

### Requirement: Prop trailingIcon

The input MUST render `trailingIcon` in a box at its end, muted, after the text, and pressing it MUST focus the field. Without `trailingIcon`, the trailing slot or a clear button, there MUST be no trailing box.

#### Scenario: with trailingIcon

- **WHEN** `trailingIcon` is `chevronDown`
- **THEN** the chevron icon shows in a box at the end, as tall as the input, muted, with a gap after the text (`flex shrink-0 items-center gap-1.5 self-stretch py-1 ps-2 text-muted-foreground`)
- **AND** it lets presses through to the field (`pointer-events-none shrink-0`)

#### Scenario: with trailingIcon empty

- **WHEN** `trailingIcon` is empty or not given, without a clear button
- **THEN** there is no trailing box

#### Scenario: pressing the trailing icon focuses the field

- **WHEN** the user presses the trailing icon
- **THEN** focus is in the field

### Requirement: Prop clearable

When `clearable` is true, false by default, and it has text, the input MUST show a clear button in its trailing box, before the trailing icon. It MUST NOT show it while empty, disabled or read-only, and without it or a trailing icon there MUST be no trailing box. Pressing the clear button MUST return focus to the field.

#### Scenario: with clearable

- **WHEN** `clearable` is true and it has text
- **THEN** a clear button with the x icon shows in the trailing box, named Clear (`aria-label="Clear"`)
- **AND** it is a square as tall as the trailing box, muted, darker on hover (`inline-flex aspect-square h-full shrink-0 cursor-pointer items-center justify-center rounded-sm text-muted-foreground interactive:hover:text-foreground`)
- **AND** keyboard focus on it shows a ring in the text tone at 30% (`focus-visible:ring-[3px] focus-visible:ring-(--input-color-text)/30`)

#### Scenario: with clearable empty

- **WHEN** `clearable` is true and it has no text
- **THEN** there is no clear button and no trailing box

#### Scenario: with clearable and disabled

- **WHEN** `clearable` is true, it has text and `disabled` is true
- **THEN** there is no clear button and no trailing box

#### Scenario: with clearable and readOnly

- **WHEN** `clearable` is true, it has text and `readOnly` is true
- **THEN** there is no clear button and no trailing box

#### Scenario: with clearable and trailingIcon

- **WHEN** `clearable` is true, it has text and `trailingIcon` is set
- **THEN** the clear button shows before the trailing icon, in the same box

#### Scenario: with clearable empty and trailingIcon

- **WHEN** `clearable` is true, it has no text and `trailingIcon` is set
- **THEN** the trailing box shows only the trailing icon

#### Scenario: clearing returns focus to the field

- **WHEN** the user presses the clear button
- **THEN** focus is in the field

### Requirement: Prop highlight

When `highlight` is true, false by default, the input MUST show its border in its text tone, even without focus, in place of the border of its variant.

#### Scenario: with highlight

- **WHEN** `highlight` is true
- **THEN** its border is in the text tone, in place of the input border color (`border-(--input-color-text)`)

#### Scenario: with highlight and variant plain

- **WHEN** `highlight` is true and `variant` is `plain`
- **THEN** its border is in the text tone, though plain has none

### Requirement: Prop disabled

The input MUST NOT be editable when `disabled` is true, and MUST look faded.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** it is not editable (`disabled`), and its group and `<input>` are marked as disabled (`data-disabled`)
- **AND** it is faded, with a not-allowed cursor on the field (`data-disabled:opacity-50`, `data-disabled:cursor-not-allowed`)

### Requirement: Prop readOnly

The input MUST keep its text selectable but not editable when `readOnly` is true, and look like an editable input.

#### Scenario: with readOnly

- **WHEN** `readOnly` is true
- **THEN** its text is selectable but not editable (`readonly`), and its group and `<input>` are marked as read-only (`data-readonly`)
- **AND** it is not faded

### Requirement: Prop required

The input MUST need text before its form submits when `required` is true, and look like an optional input.

#### Scenario: with required

- **WHEN** `required` is true
- **THEN** it needs text before its form submits (`required`), and is marked as required (`data-required`)
- **AND** it looks like an optional input

### Requirement: Slot leading

The `leading` slot MUST render in the leading box, in place of the icon, and the box MUST render when either the slot or `icon` is given. The text MUST start after the leading content, however wide it is.

#### Scenario: with leading slot

- **WHEN** the leading slot is given and `icon` is `search`
- **THEN** the slot content shows in the leading box, in place of the icon, and the text starts after it

### Requirement: Slot trailing

The `trailing` slot MUST render in the trailing box, in place of the trailing icon, and the box MUST render when either the slot or `trailingIcon` is given. The text MUST end before the trailing content, however wide it is.

#### Scenario: with trailing slot

- **WHEN** the trailing slot is given and `trailingIcon` is `chevronDown`
- **THEN** the slot content shows in the trailing box, in place of the trailing icon, and the text ends before it

### Requirement: Slot clearIcon

The `clearIcon` slot MUST render in the clear button, in place of the x.

#### Scenario: with clearIcon slot

- **WHEN** the clearIcon slot is given while the clear button shows
- **THEN** the slot content shows in the clear button, in place of the x, and the button keeps its name (`aria-label="Clear"`)

### Requirement: Context FormField

Inside a FormField, the input MUST take its name, description, invalid state and size from the field. The field's name MUST win over its own, and its own `size` over the field's. While invalid, its border MUST be in error, with no ring; only keyboard focus MUST show a ring, in error instead of its color. The same MUST hold when `aria-invalid="true"` is given to the input outside a FormField.

#### Scenario: in formField

- **WHEN** the input is in a FormField with a label and a description
- **THEN** the input is named by the label and described by the description (`aria-labelledby`, `aria-describedby`)

#### Scenario: in formField invalid

- **WHEN** the FormField has an error
- **THEN** the input shows as invalid (`aria-invalid="true"`, `data-invalid`), described by the description and the error, which shows after it
- **AND** its border is in error, in place of its variant's and its highlight's, and there is no ring (`has-[input[aria-invalid=true]]:border-error`)
- **AND** keyboard focus keeps the border in error and shows the ring in error at 30% (`has-[input[aria-invalid=true]:focus-visible]:ring-error/30`)

#### Scenario: in formField invalid with highlight

- **WHEN** the FormField has an error and `highlight` is true
- **THEN** its border is in error, in place of the text tone

#### Scenario: with aria-invalid

- **WHEN** `aria-invalid="true"` is given to the input outside a FormField
- **THEN** it looks like an input in an invalid FormField

#### Scenario: in formField size

- **WHEN** the FormField's size is `xl`
- **THEN** the input is xl

#### Scenario: in formField size with own size

- **WHEN** the FormField's size is `lg` and the input's `size` is `sm`
- **THEN** the input is sm

### Requirement: Behavior localization

The input MUST name its clear button with the `clear` message of the current locale.

#### Scenario: clear button is named from the locale

- **WHEN** the clear button shows under a locale whose `clear` message is Borrar
- **THEN** it is named Borrar (`aria-label="Borrar"`)
