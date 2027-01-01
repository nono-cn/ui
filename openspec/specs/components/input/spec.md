# Input

## Purpose

A one-line text field with optional icons on either side and a button to clear it, in the variants, colors and sizes of the theme. ui-sdk's `Input` and `InputGroup` hold its text and its state, and ui-sdk's `Input` ties it to the `Field` it is in.

## Requirements

### Requirement: Base

Every input MUST be ui-sdk's `InputGroup`, a full-width row with a border and rounded corners, around ui-sdk's `Input`, the field, which fills it. Keyboard focus in the field MUST show on the group, in the color of the input.

#### Scenario: every input

- **WHEN** the input renders, whatever its props
- **THEN** its root is ui-sdk's `InputGroup`
- **AND** the field inside is ui-sdk's `Input`
- **AND** it is a full-width row (`inline-flex w-full`)
- **AND** it has a border and rounded corners (`rounded-md border`)
- **AND** its text is in the text color (`text-foreground`)
- **AND** its colors change smoothly (`transition-[color,background-color,border-color,box-shadow]`)
- **AND** the field fills the space its icons leave (`h-full min-w-0 flex-1`)
- **AND** the field has no background of its own (`bg-transparent`)
- **AND** the field has no outline of its own on focus (`outline-none`)
- **AND** its placeholder is muted (`placeholder:text-muted-foreground`)
- **AND** keyboard focus in the field shows a border in the text tone (`has-[input:focus-visible]:border-(--input-color-text)`)
- **AND** keyboard focus in the field shows a ring in the text tone at 30% (`has-[input:focus-visible]:ring-[3px] has-[input:focus-visible]:ring-(--input-color-text)/30`)

### Requirement: Prop modelValue

`modelValue` MUST be passed to ui-sdk's `Input`, and the input MUST emit `update:modelValue` with the new text each time ui-sdk's `Input` does.

#### Scenario: with modelValue

- **WHEN** `modelValue` is `Design systems`
- **THEN** ui-sdk's `Input` receives it

#### Scenario: typing updates the model

- **WHEN** the user types `a` in an empty input
- **THEN** it emits `update:modelValue` with `a`

### Requirement: Prop defaultValue

`defaultValue` MUST be passed to ui-sdk's `Input`.

#### Scenario: with defaultValue

- **WHEN** `defaultValue` is `Design systems`
- **THEN** ui-sdk's `Input` receives it

### Requirement: Prop variant

The input MUST style its border and background after `variant`: `outline`, `soft`, `subtle` or `plain`, outline by default. An unknown variant MUST fall back to outline.

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the input border color (`border-input`)
- **AND** it has no background in light mode
- **AND** its background is the input border color at 30% in dark mode (`dark:bg-input/30`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border (`border-transparent`)
- **AND** its background is muted at 50% (`bg-muted/50`)
- **AND** its background is fully muted on keyboard focus in the field (`has-[input:focus-visible]:bg-muted`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the input border color (`border-input`)
- **AND** its background is muted (`bg-muted`)

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it has no background

#### Scenario: with variant unknown

- **WHEN** `variant` is not given, or not a variant, like `ghost`
- **THEN** it looks like outline

### Requirement: Prop color

The input MUST take its color, which shows on focus and with `highlight`, from the token named by `color`, primary by default, and set it on its root as `--input-color` (the fill `--<color>`), `--input-color-foreground` (`--<color>-foreground`) and `--input-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; an empty value or one that is not a token name, like a CSS color, MUST fall back to primary.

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

The input MUST set its height, side padding and text size, the size of its icons and of the x of its clear button, and how far that button reaches into the side padding, after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it is the shortest (`h-7`)
- **AND** its side padding is the tightest (`px-2`)
- **AND** it has extra small text (`text-xs`)
- **AND** its icons and the x of its clear button are the smallest (`[&>svg]:size-3`)
- **AND** its clear button, when nothing follows it, reaches into the side padding (`-me-1`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it is short (`h-8`)
- **AND** its side padding is small (`px-2.5`)
- **AND** it has small text (`text-sm`)
- **AND** its icons and the x of its clear button are small (`[&>svg]:size-3.5`)
- **AND** its clear button, when nothing follows it, reaches into the side padding (`-me-1.5`)

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** it has a medium height (`h-9`)
- **AND** its side padding is medium (`px-3`)
- **AND** it has base text (`text-base`)
- **AND** its icons and the x of its clear button are medium (`[&>svg]:size-4`)
- **AND** its clear button, when nothing follows it, reaches into the side padding (`-me-2`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it is tall (`h-10`)
- **AND** its side padding is large (`px-3.5`)
- **AND** it has large text (`text-lg`)
- **AND** its icons and the x of its clear button are large (`[&>svg]:size-4.5`)
- **AND** its clear button, when nothing follows it, reaches into the side padding (`-me-2.5`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it is the tallest (`h-11`)
- **AND** its side padding is the widest (`px-4`)
- **AND** it has extra large text (`text-xl`)
- **AND** its icons and the x of its clear button are the largest (`[&>svg]:size-5`)
- **AND** its clear button, when nothing follows it, reaches into the side padding (`-me-3`)

#### Scenario: with size unknown

- **WHEN** `size` is not given, or not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Prop icon

The input MUST render `icon` before the field, in a leading box. Without `icon` or the leading slot, there MUST be no leading box.

#### Scenario: with icon

- **WHEN** `icon` is `search`
- **THEN** the search icon shows before the field, in a `span`
- **AND** the box does not shrink (`shrink-0`)
- **AND** the box is as tall as the input, with a little padding above and below (`self-stretch py-1`)
- **AND** the icon is centered vertically in the box (`flex items-center`)
- **AND** the box is a little apart from the text (`pe-2`)
- **AND** the icon is muted (`text-muted-foreground`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given
- **THEN** there is no leading box

### Requirement: Prop trailingIcon

The input MUST render `trailingIcon` after the field, in a trailing box. Without `trailingIcon`, the trailing slot or a clear button, there MUST be no trailing box.

#### Scenario: with trailingIcon

- **WHEN** `trailingIcon` is `chevronDown`
- **THEN** the chevronDown icon shows after the field, in a `span`
- **AND** the box does not shrink (`shrink-0`)
- **AND** the box is as tall as the input, with a little padding above and below (`self-stretch py-1`)
- **AND** the icon is centered vertically in the box (`flex items-center`)
- **AND** the box is a little apart from the text (`ps-2`)
- **AND** the icon is muted (`text-muted-foreground`)

#### Scenario: with trailingIcon empty

- **WHEN** `trailingIcon` is empty or not given, without a clear button
- **THEN** there is no trailing box

### Requirement: Prop clearable

When `clearable` is true, false by default, the input MUST render ui-sdk's `InputClear`, with the x icon and named with the `clear` text of the locale, in its trailing box, before the trailing icon. The box MUST NOT render for the clear button alone while the input is empty, disabled or read-only, when ui-sdk's `InputClear` does not show.

#### Scenario: with clearable

- **WHEN** `clearable` is true and the input has text
- **THEN** the clear button is ui-sdk's `InputClear`, in the trailing box
- **AND** it shows the x icon
- **AND** it is named with the locale's `clear` text (`aria-label`)
- **AND** it has a pointer cursor (`cursor-pointer`)
- **AND** it is a square as tall as its box allows, that does not shrink (`aspect-square h-full shrink-0`)
- **AND** it has slightly rounded corners (`rounded-sm`)
- **AND** the x is centered in it (`inline-flex items-center justify-center`)
- **AND** the x is muted (`text-muted-foreground`)
- **AND** the x is in the text color on hover (`interactive:hover:text-foreground`)
- **AND** its colors change smoothly (`transition-[color,box-shadow]`)
- **AND** keyboard focus on it shows a ring in the text tone at 30%, with no outline (`outline-none focus-visible:ring-[3px] focus-visible:ring-(--input-color-text)/30`)

#### Scenario: without clearable

- **WHEN** `clearable` is false or not given, and the input has text
- **THEN** there is no clear button and no trailing box

#### Scenario: with clearable and no text

- **WHEN** `clearable` is true and the input has no text
- **THEN** there is no trailing box

#### Scenario: with clearable and trailingIcon

- **WHEN** `clearable` is true, the input has text and `trailingIcon` is `chevronDown`
- **THEN** the clear button shows before the chevronDown icon, in the same box
- **AND** they are a little apart (`gap-1.5`)
- **AND** the clear button does not reach into the side padding

#### Scenario: with clearable, trailingIcon and no text

- **WHEN** `clearable` is true, the input has no text and `trailingIcon` is `chevronDown`
- **THEN** the trailing box shows only the chevronDown icon

#### Scenario: with clearable and disabled

- **WHEN** `clearable` and `disabled` are true and the input has text
- **THEN** there is no trailing box

#### Scenario: with clearable and readOnly

- **WHEN** `clearable` and `readOnly` are true and the input has text
- **THEN** there is no trailing box

### Requirement: Prop highlight

When `highlight` is true, false by default, the input MUST show its border in its text tone, without focus too, in place of the border of its variant.

#### Scenario: with highlight

- **WHEN** `highlight` is true
- **THEN** its border is in the text tone (`border-(--input-color-text)`)

#### Scenario: with highlight and variant plain

- **WHEN** `highlight` is true and `variant` is `plain`
- **THEN** its border is in the text tone, though plain has no visible one

### Requirement: Prop disabled

`disabled` MUST be passed to ui-sdk's `Input`. While disabled, the input MUST look faded, with a not-allowed cursor on the field.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** ui-sdk's `Input` receives it
- **AND** it is faded (`data-disabled:opacity-50`)
- **AND** the field has a not-allowed cursor (`data-disabled:cursor-not-allowed`)

### Requirement: Prop readOnly

`readOnly` MUST be passed to ui-sdk's `Input`, and MUST NOT reach it as false when it is not given.

#### Scenario: with readOnly

- **WHEN** `readOnly` is true
- **THEN** ui-sdk's `Input` receives it

#### Scenario: with readOnly not given

- **WHEN** `readOnly` is not given
- **THEN** ui-sdk's `Input` receives no `readOnly`

### Requirement: Prop required

`required` MUST be passed to ui-sdk's `Input`.

#### Scenario: with required

- **WHEN** `required` is true
- **THEN** ui-sdk's `Input` receives it

### Requirement: Slot leading

The `leading` slot MUST render in the leading box, in place of the icon, and the box MUST render when either the slot or `icon` is given.

#### Scenario: with leading slot

- **WHEN** the leading slot is given, with or without `icon`
- **THEN** the slot content shows in the leading box, in place of the icon

### Requirement: Slot trailing

The `trailing` slot MUST render in the trailing box, in place of the trailing icon and after the clear button, and the box MUST render when either the slot or `trailingIcon` is given.

#### Scenario: with trailing slot

- **WHEN** the trailing slot is given, with or without `trailingIcon`
- **THEN** the slot content shows in the trailing box, in place of the trailing icon

#### Scenario: with trailing slot and clearable

- **WHEN** the trailing slot is given, `clearable` is true and the input has text
- **THEN** the slot content shows after the clear button, in the same box

#### Scenario: with trailing slot of only text and clearable

- **WHEN** the trailing slot is only text, like `.com`, `clearable` is true and the input has text
- **THEN** the text shows after the clear button, without touching it

### Requirement: Slot clearIcon

The `clearIcon` slot MUST render in the clear button, in place of the x.

#### Scenario: with clearIcon slot

- **WHEN** the clearIcon slot is given, `clearable` is true and the input has text
- **THEN** the slot content shows in the clear button, in place of the x

### Requirement: Context Field

Inside a `Field`, the input MUST take the field's size and color unless it sets its own. While ui-sdk's `Input` is marked as invalid (`aria-invalid="true"`), by an invalid `Field` or by an attribute of its own, the input MUST show its border in the error color, over that of its variant, its highlight and its focus, and the ring of its keyboard focus in the error color.

#### Scenario: in field

- **WHEN** the input is in a `Field` whose `size` is `xl`
- **THEN** it looks like xl

#### Scenario: in field with own size

- **WHEN** the input sets `size` `sm` in a `Field` whose `size` is `lg`
- **THEN** it looks like sm

#### Scenario: in field with color

- **WHEN** the input is in a `Field` whose `color` is `success`
- **THEN** it uses the `--success` tokens

#### Scenario: in field with own color

- **WHEN** the input sets `color` `info` in a `Field` whose `color` is `success`
- **THEN** it uses the `--info` tokens

#### Scenario: in narrow field

- **WHEN** the input is in a `Field` narrower than the default width of a native `<input>`
- **THEN** it is as wide as the `Field`, not wider (`w-full` on the `<input>`)

#### Scenario: in field invalid

- **WHEN** the input is in a `Field` with `invalid` true
- **THEN** its border is in the error color (`has-[input[aria-invalid=true]]:border-error`)
- **AND** it has no ring without focus
- **AND** keyboard focus in the field keeps the border in the error color
- **AND** keyboard focus in the field shows a ring in the error color at 30% (`has-[input[aria-invalid=true]:focus-visible]:ring-error/30`)

#### Scenario: in field invalid with highlight

- **WHEN** the input has `highlight` true, in a `Field` with `invalid` true
- **THEN** its border is in the error color, in place of the text tone

#### Scenario: with aria-invalid

- **WHEN** `aria-invalid="true"` is given to the input, outside a `Field`
- **THEN** it looks like an input in an invalid `Field`
