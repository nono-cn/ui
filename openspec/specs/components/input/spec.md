# Input

## Purpose

A one-line text field with optional icons on either side and a button to clear it, in the variants, colors and sizes of the theme, that follows the FormField it is in.

## Requirements

### Requirement: Default

The input MUST render just the field, primary, outline and md, when no other props are given. Its keyboard focus MUST show in its color whatever the variant.

#### Scenario: default

- **WHEN** the input renders with no props
- **THEN** it shows just the field, with no icons or clear button
- **AND** it is primary, outline and md
- **AND** keyboard focus shows a border in the text tone and a 3px ring in the text tone at 30% (`--input-color-text`)

### Requirement: Value

The input MUST show its value, controlled through `modelValue` or uncontrolled from `defaultValue`, and mark itself as filled while it has text.

#### Scenario: with modelValue

- **WHEN** `modelValue` is `Design systems`
- **THEN** it shows Design systems
- **AND** it is marked as filled (`data-filled`)

#### Scenario: with defaultValue

- **WHEN** `defaultValue` is `Design systems`
- **THEN** it shows Design systems
- **AND** it is marked as filled (`data-filled`)

### Requirement: Attrs

The input MUST pass its attrs to the `<input>`, not to the group around it.

#### Scenario: with placeholder

- **WHEN** `placeholder` is set
- **THEN** the placeholder shows muted inside the field
- **AND** it reaches the `<input>`, not the group

### Requirement: Variant

The input MUST style its border, background and shadow after `variant`: `outline`, `soft`, `subtle` or `plain`. An unknown variant MUST fall back to outline.

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a visible border in the input border color
- **AND** it has no background, tinted in dark mode
- **AND** it has a light shadow

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border
- **AND** its background is muted at 50%, fully muted on hover and focus
- **AND** it has no shadow

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a visible border in the input border color
- **AND** its background is muted
- **AND** it has no shadow

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border, no background and no shadow

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like outline

### Requirement: Color

The input MUST take its color, used for focus and highlight, from the theme token named by `color`: the color `--<color>`, its foreground `--<color>-foreground` and its text tone `--<color>-text`. A value that is not a token name MUST fall back to primary, and so MUST a token the theme does not define.

#### Scenario: with color primary

- **WHEN** `color` is `primary`
- **THEN** it uses the `--primary` token

#### Scenario: with color neutral

- **WHEN** `color` is `neutral`
- **THEN** it uses the `--neutral` token

#### Scenario: with color info

- **WHEN** `color` is `info`
- **THEN** it uses the `--info` token

#### Scenario: with color success

- **WHEN** `color` is `success`
- **THEN** it uses the `--success` token

#### Scenario: with color warning

- **WHEN** `color` is `warning`
- **THEN** it uses the `--warning` token

#### Scenario: with color error

- **WHEN** `color` is `error`
- **THEN** it uses the `--error` token

#### Scenario: with color custom token

- **WHEN** `color` names a token of the user's own, like `custom`
- **THEN** it uses `--custom`, `--custom-foreground` and `--custom-text`
- **AND** it is primary where `--custom` is not defined

#### Scenario: with color not a token

- **WHEN** `color` is a CSS color, like `#db2777`
- **THEN** it is primary

### Requirement: Size

The input MUST set its height, text size and the size of its icons and clear x after `size`: `xs`, `sm`, `md`, `lg` or `xl`. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it is 28px tall with 12px text
- **AND** its icons and the clear x are 12px, like the text

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it is 32px tall with 14px text
- **AND** its icons and the clear x are 14px, like the text

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** it is 36px tall with 16px text
- **AND** its icons and the clear x are 16px, like the text

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it is 40px tall with 18px text
- **AND** its icons and the clear x are 18px, like the text

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it is 44px tall with 20px text
- **AND** its icons and the clear x are 20px, like the text

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it is md

### Requirement: Clearable

The input MUST show a clear button at its end when `clearable` is true and it has text, before the trailing icon. It MUST NOT show it while empty, disabled or read-only. The text MUST stop before the button and the trailing icon.

#### Scenario: with clearable

- **WHEN** `clearable` is true and it has text
- **THEN** a clear button with an x icon shows at the end
- **AND** the button is named Clear (`aria-label="Clear"`)
- **AND** the button is square, as tall as the input minus a 4px inset
- **AND** keyboard focus on the button shows a 3px ring in the text tone at 30%, inside the input border
- **AND** the x darkens on hover
- **AND** the text stops before the button

#### Scenario: with clearable and trailingIcon

- **WHEN** `clearable` is true, it has text and `trailingIcon` is set
- **THEN** the clear button shows before the trailing icon
- **AND** the text stops before both

#### Scenario: with clearable empty

- **WHEN** `clearable` is true and it has no text
- **THEN** there is no clear button

#### Scenario: with clearable empty and trailingIcon

- **WHEN** `clearable` is true, it has no text and `trailingIcon` is set
- **THEN** only the trailing icon shows, with no clear button

#### Scenario: with clearable disabled

- **WHEN** `clearable` is true, it has text and `disabled` is true
- **THEN** there is no clear button

#### Scenario: with clearable readOnly

- **WHEN** `clearable` is true, it has text and `readOnly` is true
- **THEN** there is no clear button

### Requirement: Highlight

The input MUST show its border in its color, even without focus, when `highlight` is true, whatever the variant.

#### Scenario: with highlight

- **WHEN** `highlight` is true
- **THEN** its border is in the text tone, even without focus

#### Scenario: with highlight and color error

- **WHEN** `highlight` is true and `color` is `error`
- **THEN** its border is in error, even without focus

#### Scenario: with highlight and variant plain

- **WHEN** `highlight` is true and `variant` is `plain`
- **THEN** its border is in the text tone, even though plain has no visible border

### Requirement: Disabled

The input MUST not be editable when `disabled` is true, and look faded.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** it is not editable (`disabled`)
- **AND** its root and its `<input>` are marked as disabled (`data-disabled`)
- **AND** it is faded to 50% with a not-allowed cursor

### Requirement: ReadOnly

The input MUST keep its text selectable but not editable when `readOnly` is true, and look like an editable input.

#### Scenario: with readOnly

- **WHEN** `readOnly` is true
- **THEN** its text is selectable but not editable (`readonly`)
- **AND** its root and its `<input>` are marked as read-only (`data-readonly`)
- **AND** it looks like an editable input: not faded

### Requirement: Required

The input MUST need text before its form submits when `required` is true, and look like an optional input.

#### Scenario: with required

- **WHEN** `required` is true
- **THEN** it needs text before its form submits (`required`)
- **AND** it is marked as required (`data-required`)
- **AND** it looks the same as an optional input

### Requirement: Slots

The input MUST render the `leading` and `trailing` slots at its start and end, in place of the icon and the trailing icon, and the `clearIcon` slot in the clear button, in place of the x. A slot MUST win over the prop it replaces. The text MUST start after the leading content and end before the trailing content, however wide they are.

#### Scenario: with leading slot (icon prop is ignored)

- **WHEN** the leading slot is given along with `icon`
- **THEN** the slot content shows at the start
- **AND** the text starts after it, however wide it is

#### Scenario: with leading slot

- **WHEN** the leading slot is given without `icon`
- **THEN** the slot content shows at the start
- **AND** the text starts after it, however wide it is

#### Scenario: with trailing slot (trailingIcon prop is ignored)

- **WHEN** the trailing slot is given along with `trailingIcon`
- **THEN** the slot content shows at the end
- **AND** the text ends before it, however wide it is

#### Scenario: with trailing slot

- **WHEN** the trailing slot is given without `trailingIcon`
- **THEN** the slot content shows at the end
- **AND** the text ends before it, however wide it is

#### Scenario: with clearIcon slot

- **WHEN** the clearIcon slot is given while the clear button shows
- **THEN** the slot content shows in the clear button, in place of the x
- **AND** the button keeps its name (`aria-label="Clear"`)

### Requirement: FormField

The input MUST take its name, description, invalid state, required, size and disabled from the FormField it is in. Its own `required` and `size` MUST win over the field's. While invalid, its border and focus ring MUST be in error instead of its color.

#### Scenario: in formField

- **WHEN** the input is in a FormField with a label, a hint and a description
- **THEN** the label, hint and description show around the input
- **AND** the input is named by the label and described by the description (`aria-labelledby`, `aria-describedby`)

#### Scenario: in formField invalid

- **WHEN** the FormField has an error
- **THEN** the error shows in place of the description
- **AND** the input shows as invalid (`aria-invalid="true"`)
- **AND** its border is in error instead of its color
- **AND** keyboard focus shows a ring in error at 30% instead of its color

#### Scenario: in formField required

- **WHEN** the FormField is required
- **THEN** the input is required because the field is (`required`)

#### Scenario: in formField required with own required

- **WHEN** the FormField is required and the input's `required` is false
- **THEN** its own required wins: it is not required

#### Scenario: in formField size

- **WHEN** the FormField's size is `xl`
- **THEN** the input follows the field: it is xl, 44px tall

#### Scenario: in formField size with own size

- **WHEN** the FormField's size is `lg` and the input's `size` is `sm`
- **THEN** its own size wins: it is sm, 32px tall

#### Scenario: in formField disabled

- **WHEN** the FormField is disabled
- **THEN** the input follows the field: it is not editable and faded (`disabled`, `data-disabled`)

### Requirement: Model

The input MUST emit `update:modelValue` with its text on every change, whether the user types or clears it.

#### Scenario: typing updates the model

- **WHEN** the user types `ab`
- **THEN** it emits `update:modelValue` with `a`, then with `ab`

#### Scenario: clearing updates the model

- **WHEN** the user presses the clear button
- **THEN** the text is emptied
- **AND** it emits `update:modelValue` with an empty text

### Requirement: Focus

The input MUST keep focus in its field: pressing the clear button MUST return focus to the field, and pressing the icons or the space around the field MUST focus it.

#### Scenario: clearing returns focus to the field

- **WHEN** the user presses the clear button
- **THEN** focus is in the field

#### Scenario: pressing an icon focuses the field

- **WHEN** the user presses the leading icon
- **THEN** focus is in the field

### Requirement: Localization

The input MUST name its clear button with the `clear` message of the current locale.

#### Scenario: clear button is named from the locale

- **WHEN** the clear button shows under a locale whose `clear` message is Borrar
- **THEN** it is named Borrar (`aria-label="Borrar"`)
