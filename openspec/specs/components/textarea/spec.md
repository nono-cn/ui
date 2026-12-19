# Textarea

## Purpose

A field for text over several lines, which can grow with it, in the variants, colors and sizes of the theme, that follows the FormField it is in and can submit its form from the keyboard.

## Requirements

### Requirement: Common

Every textarea MUST render as a native `textarea`, three rows tall unless `rows` says otherwise, as wide as its container, with a border and rounded corners. Keyboard focus MUST show a border and a ring in the text tone.

#### Scenario: every textarea

- **WHEN** the textarea renders, whatever its props
- **THEN** it is a `textarea` three rows tall (`rows="3"`), full width, with a border and rounded corners, and no outline (`flex w-full min-w-0 rounded-md border outline-none`)
- **AND** its text is in the foreground color and its placeholder muted (`text-foreground placeholder:text-muted-foreground`)
- **AND** its colors change smoothly (`transition-[color,background-color,border-color,box-shadow]`)
- **AND** keyboard focus shows a border and a ring in the text tone (`focus-visible:border-(--textarea-color-text) focus-visible:ring-[3px] focus-visible:ring-(--textarea-color-text)/30`)

### Requirement: Variant

The textarea MUST style its border, background and shadow after `variant`: `outline`, `soft`, `subtle` or `plain`, outline by default. An unknown variant MUST fall back to outline.

#### Scenario: with variant outline

- **WHEN** `variant` is `outline` or not given
- **THEN** it has a border in the input color (`border-input`)
- **AND** it has no background and a light shadow (`bg-transparent shadow-xs`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border (`border-transparent`)
- **AND** its background is muted at 50%, fully muted on hover, unless disabled or read-only, and on focus (`bg-muted/50 interactive:hover:bg-muted focus-visible:bg-muted`), with no shadow

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the input color (`border-input`)
- **AND** its background is muted (`bg-muted`), with no shadow

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it has no background and no shadow (`bg-transparent`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like outline

### Requirement: Color

The textarea MUST take its color, used for its focus border and ring and for `highlight`, from the token named by `color`, primary by default, and set it on its root as `--textarea-color` (the fill `--<color>`), `--textarea-color-foreground` (`--<color>-foreground`) and `--textarea-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** `--textarea-color`, `--textarea-color-foreground` and `--textarea-color-text` are `--primary`, `--primary-foreground` and `--primary-text`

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

The textarea MUST set its minimum height, padding and text size after `size`: `xs`, `sm`, `md`, `lg` or `xl`, the size of the FormField it is in, or md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it is the shortest, with the least padding and extra small text (`min-h-12 px-2 py-1 text-xs`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it is short, with little padding and small text (`min-h-14 px-2.5 py-1.5 text-sm`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it is medium, with medium padding and base text (`min-h-16 px-3 py-2 text-base`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it is tall, with large padding and large text (`min-h-20 px-3.5 py-2.5 text-lg`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it is the tallest, with the most padding and extra large text (`min-h-24 px-4 py-3 text-xl`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: AutoResize

When `autoResize` is true, the textarea MUST grow and shrink with its text up to a maximum height, past which it scrolls, and MUST NOT be resizable by hand. Without it, it MUST keep its height and be resizable vertically by hand. It is false by default.

#### Scenario: with autoResize

- **WHEN** `autoResize` is true
- **THEN** it grows with its text up to a maximum height, and cannot be resized by hand (`max-h-80 resize-none`)

#### Scenario: without autoResize

- **WHEN** `autoResize` is false or not given
- **THEN** it can be resized vertically by hand (`resize-y`)

### Requirement: Highlight

When `highlight` is true, the textarea MUST show its border in the text tone, even without focus. It is false by default.

#### Scenario: with highlight

- **WHEN** `highlight` is true
- **THEN** its border is in the text tone (`border-(--textarea-color-text)`), in place of the variant's border color

### Requirement: Disabled

When `disabled` is true, the textarea MUST NOT be focused or edited, MUST leave its form, and MUST look faded.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** it is disabled and marked so (`disabled`, `data-disabled`)
- **AND** it is faded, with a not-allowed cursor (`data-disabled:opacity-50 data-disabled:cursor-not-allowed`)

### Requirement: ReadOnly

When `readOnly` is true, the textarea MUST keep its text focusable, selectable and submitted, but MUST NOT let it be edited.

#### Scenario: with readOnly

- **WHEN** `readOnly` is true
- **THEN** it is read-only and marked so (`readonly`, `data-readonly`)
- **AND** it is not faded

### Requirement: Required

The textarea MUST need text before its form submits when `required` is true, and look like an optional one.

#### Scenario: with required

- **WHEN** `required` is true
- **THEN** it is required and marked so (`required`, `data-required`)
- **AND** it looks like an optional textarea

### Requirement: FormField

Inside a FormField, the textarea MUST take its id, name, description, invalid state and size from the field. The field's name MUST win over its own, and its own `size` over the field's. While invalid, its border MUST turn the error color with no ring; keyboard focus MUST then show the ring in the error color.

#### Scenario: in formField

- **WHEN** the textarea is in a FormField with a label and a description
- **THEN** it takes the field's id, is named by its label and described by its description (`id`, `aria-labelledby`, `aria-describedby`)

#### Scenario: in formField invalid

- **WHEN** the FormField has an error
- **THEN** the textarea shows as invalid (`aria-invalid="true"`, `data-invalid`), described by the error
- **AND** its border is in error (`aria-invalid:border-error`), and there is no ring
- **AND** keyboard focus shows the ring in error (`aria-invalid:focus-visible:ring-error/30`)

#### Scenario: in formField name with own name

- **WHEN** the FormField's name is `message` and the textarea's `name` is `note`
- **THEN** it submits as message (`name="message"`)

#### Scenario: in formField size

- **WHEN** the FormField's size is `xl`
- **THEN** the textarea is xl

#### Scenario: in formField size with own size

- **WHEN** the FormField's size is `lg` and the textarea's `size` is `xs`
- **THEN** the textarea is xs

### Requirement: Model

The textarea MUST take `modelValue`, its text, as its v-model, or start from `defaultValue` without one, and MUST be marked as filled (`data-filled`) while it holds text. It MUST emit `update:modelValue` with the new text each time it changes from inside. It MUST submit its text under `name` in its form, and nothing without a `name` or while disabled.

#### Scenario: typing updates the model

- **WHEN** the user types
- **THEN** it emits `update:modelValue` with the text after each change

#### Scenario: follows the model

- **WHEN** the parent changes `modelValue`
- **THEN** the textarea shows the new text, marked as filled (`data-filled`) while it is not empty

#### Scenario: submits with a form

- **WHEN** it starts from `defaultValue` with `name` `message` in a form
- **THEN** the form submits that text as `message`

### Requirement: Events

The textarea MUST call `onSubmit` on its submit shortcut, with its text and the details of the key press, in place of submitting its form. It MUST NOT call it while an input method is composing.

#### Scenario: the submit shortcut calls onSubmit

- **WHEN** `submitShortcut` is `enter`, `onSubmit` is given, and the user types and presses Enter
- **THEN** it calls `onSubmit` once with the text, and no new line is added

### Requirement: Keyboard

Enter MUST start a new line, unless `submitShortcut` says otherwise. With `submitShortcut` `enter`, Enter MUST submit and Shift+Enter MUST start a new line. With `mod+enter`, Command or Control+Enter MUST submit and Enter MUST start a new line. Submitting MUST call `onSubmit` when given, or submit the textarea's form otherwise.

#### Scenario: Enter starts a new line

- **WHEN** `submitShortcut` is not given and the user presses Enter
- **THEN** a new line is added and the form does not submit

#### Scenario: Enter submits

- **WHEN** `submitShortcut` is `enter` and the user presses Enter
- **THEN** its form submits, and Shift+Enter adds a new line instead

#### Scenario: Mod+Enter submits

- **WHEN** `submitShortcut` is `mod+enter` and the user presses Command or Control+Enter
- **THEN** its form submits, and Enter adds a new line instead
