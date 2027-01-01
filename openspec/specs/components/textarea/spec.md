# Textarea

## Purpose

A text field of several lines that can grow with its text and submit from the keyboard, in the variants, colors and sizes of the theme. ui-sdk's `Textarea` holds its text and its state, and ties it to the `Field` it is in.

## Requirements

### Requirement: Base

Every textarea MUST be ui-sdk's `Textarea`, a full-width box with a border and rounded corners, and `rows` set to three. Keyboard focus MUST show in the color of the textarea.

#### Scenario: every textarea

- **WHEN** the textarea renders, whatever its props
- **THEN** its root is ui-sdk's `Textarea`
- **AND** its rows are set to three (`rows="3"`)
- **AND** it is a full-width block (`block w-full`)
- **AND** it has a border and rounded corners (`rounded-md border`)
- **AND** its text is in the text color (`text-foreground`)
- **AND** its placeholder is muted (`placeholder:text-muted-foreground`)
- **AND** its colors change smoothly (`transition-[color,background-color,border-color,box-shadow]`)
- **AND** keyboard focus shows a border in the text tone (`focus-visible:border-(--textarea-color-text)`)
- **AND** keyboard focus shows a ring in the text tone at 30%, with no outline (`outline-none focus-visible:ring-[3px] focus-visible:ring-(--textarea-color-text)/30`)

### Requirement: Prop modelValue

`modelValue` MUST be passed to ui-sdk's `Textarea`, and the textarea MUST emit `update:modelValue` with the new text each time ui-sdk's `Textarea` does.

#### Scenario: with modelValue

- **WHEN** `modelValue` is `Design systems`
- **THEN** ui-sdk's `Textarea` receives it

#### Scenario: typing updates the model

- **WHEN** the user types `a` in an empty textarea
- **THEN** it emits `update:modelValue` with `a`

### Requirement: Prop defaultValue

`defaultValue` MUST be passed to ui-sdk's `Textarea`.

#### Scenario: with defaultValue

- **WHEN** `defaultValue` is `Design systems`
- **THEN** ui-sdk's `Textarea` receives it

### Requirement: Prop variant

The textarea MUST style its border and background after `variant`: `outline`, `soft`, `subtle` or `plain`, outline by default. An unknown variant MUST fall back to outline.

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the input border color (`border-input`)
- **AND** it has no background in light mode, and the input border color at 30% in dark mode (`dark:bg-input/30`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border (`border-transparent`)
- **AND** its background is muted at 50% (`bg-muted/50`)
- **AND** its background is fully muted on keyboard focus (`focus-visible:bg-muted`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the input border color (`border-input`)
- **AND** its background is muted (`bg-muted`)

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it has no background (`bg-transparent`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not given, or not a variant, like `ghost`
- **THEN** it looks like outline

### Requirement: Prop color

The textarea MUST take its color, which shows on focus and with `highlight`, from the token named by `color`, primary by default, and set it on its root as `--textarea-color` (the fill `--<color>`), `--textarea-color-foreground` (`--<color>-foreground`) and `--textarea-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; an empty value or one that is not a token name, like a CSS color, MUST fall back to primary.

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

The textarea MUST set its minimum height, its padding and its text size after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** its minimum height is the shortest (`min-h-12`)
- **AND** its padding is the tightest (`px-2 py-1`)
- **AND** it has extra small text (`text-xs`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** its minimum height is short (`min-h-14`)
- **AND** its padding is small (`px-2.5 py-1.5`)
- **AND** it has small text (`text-sm`)

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** its minimum height is medium (`min-h-16`)
- **AND** its padding is medium (`px-3 py-2`)
- **AND** it has base text (`text-base`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** its minimum height is tall (`min-h-20`)
- **AND** its padding is large (`px-3.5 py-2.5`)
- **AND** it has large text (`text-lg`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** its minimum height is the tallest (`min-h-24`)
- **AND** its padding is the widest (`px-4 py-3`)
- **AND** it has extra large text (`text-xl`)

#### Scenario: with size unknown

- **WHEN** `size` is not given, or not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Prop autoResize

`autoResize`, false by default, MUST be passed to ui-sdk's `Textarea`. While it is true, the textarea MUST NOT be resizable by hand.

#### Scenario: with autoResize

- **WHEN** `autoResize` is true
- **THEN** ui-sdk's `Textarea` receives it
- **AND** it has no resize handle (`resize-none`)

#### Scenario: without autoResize

- **WHEN** `autoResize` is false or not given
- **THEN** it keeps the resize handle of the browser

### Requirement: Prop highlight

When `highlight` is true, false by default, the textarea MUST show its border in its text tone, without focus too, in place of the border of its variant.

#### Scenario: with highlight

- **WHEN** `highlight` is true
- **THEN** its border is in the text tone (`border-(--textarea-color-text)`)

#### Scenario: with highlight and variant plain

- **WHEN** `highlight` is true and `variant` is `plain`
- **THEN** its border is in the text tone, though plain has no visible one

### Requirement: Prop disabled

`disabled` MUST be passed to ui-sdk's `Textarea`. While disabled, the textarea MUST look faded, with a not-allowed cursor.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** ui-sdk's `Textarea` receives it
- **AND** it is faded (`data-disabled:opacity-50`)
- **AND** it has a not-allowed cursor (`data-disabled:cursor-not-allowed`)

### Requirement: Prop readOnly

`readOnly` MUST be passed to ui-sdk's `Textarea`, and MUST NOT count as `false` when it is not given, which leaves it to the native `readonly` attribute.

#### Scenario: with readOnly

- **WHEN** `readOnly` is true
- **THEN** ui-sdk's `Textarea` receives it

#### Scenario: with readOnly not given

- **WHEN** `readOnly` is not given
- **THEN** ui-sdk's `Textarea` receives no `readOnly`

### Requirement: Prop required

`required` MUST be passed to ui-sdk's `Textarea`.

#### Scenario: with required

- **WHEN** `required` is true
- **THEN** ui-sdk's `Textarea` receives it

### Requirement: Prop submitShortcut

`submitShortcut` MUST be passed to ui-sdk's `Textarea`.

#### Scenario: with submitShortcut

- **WHEN** `submitShortcut` is `mod+enter`
- **THEN** ui-sdk's `Textarea` receives it

### Requirement: Prop onSubmit

`onSubmit` MUST be passed to ui-sdk's `Textarea`, which MUST receive none when it is not given.

#### Scenario: with onSubmit

- **WHEN** `onSubmit` is given
- **THEN** ui-sdk's `Textarea` receives it

#### Scenario: with onSubmit not given

- **WHEN** `onSubmit` is not given
- **THEN** ui-sdk's `Textarea` receives no `onSubmit`

### Requirement: Context Field

Inside a `Field`, the textarea MUST take the field's size and color unless it sets its own. While its `Field` marks ui-sdk's `Textarea` as disabled (`data-disabled`), the textarea MUST look like one with `disabled`. While ui-sdk's `Textarea` is marked as invalid (`aria-invalid="true"`), by an invalid `Field` or by an attribute of its own, the textarea MUST show its border in the error color, over that of its variant, its highlight and its focus, and the ring of its keyboard focus in the error color.

#### Scenario: in field

- **WHEN** the textarea is in a `Field` whose `size` is `xl`
- **THEN** it looks like xl

#### Scenario: in field with own size

- **WHEN** the textarea sets `size` `sm` in a `Field` whose `size` is `lg`
- **THEN** it looks like sm

#### Scenario: in field with color

- **WHEN** the textarea is in a `Field` whose `color` is `success`
- **THEN** it uses the `--success` tokens

#### Scenario: in field with own color

- **WHEN** the textarea sets `color` `info` in a `Field` whose `color` is `success`
- **THEN** it uses the `--info` tokens

#### Scenario: in field disabled

- **WHEN** the textarea is in a `Field` with `disabled` true
- **THEN** it looks like a textarea with `disabled`

#### Scenario: in field invalid

- **WHEN** the textarea is in a `Field` with `invalid` true
- **THEN** its border is in the error color (`aria-invalid:border-error`)
- **AND** it has no ring without focus
- **AND** keyboard focus keeps the border in the error color
- **AND** keyboard focus shows a ring in the error color at 30% (`aria-invalid:focus-visible:ring-error/30`)

#### Scenario: in field invalid with highlight

- **WHEN** the textarea has `highlight` true, in a `Field` with `invalid` true
- **THEN** its border is in the error color, in place of the text tone

#### Scenario: with aria-invalid

- **WHEN** `aria-invalid="true"` is given to the textarea, outside a `Field`
- **THEN** it looks like a textarea in an invalid `Field`
