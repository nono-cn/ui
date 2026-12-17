# RadioGroup

## Purpose

A group of options of which only one can be picked, each with a radio, a label, a description and an icon, as a plain list, as cards or as a table, in the colors and sizes of the theme, that follows the FormField it is in.

## Requirements

### Requirement: Common

Every radio group MUST render its options in a group announced as a radio group, each one a label around its radio and its text, so pressing anywhere on it checks it. At most one option MUST be checked.

#### Scenario: every radio group

- **WHEN** the radio group renders, whatever its props
- **THEN** it is announced as a radio group (`role="radiogroup"`), and lays its options out in a flex box (`flex`)
- **AND** each option is a `<label>` in the text color, with a pointer cursor, whose colors change smoothly (`relative flex cursor-pointer items-start text-foreground`, `transition-[color,background-color,border-color,box-shadow]`)
- **AND** each radio is a button (`role="radio"`, `aria-checked`), a circle with a border and a light shadow on the page background, marked as checked or not (`rounded-full border border-input bg-background shadow-xs`, `data-checked`, `data-unchecked`)
- **AND** the checked radio is filled with the color, with a dot in the color's foreground in its center (`data-checked:border-(--radio-group-color) data-checked:bg-(--radio-group-color)`, `rounded-full bg-(--radio-group-color-foreground)`)
- **AND** the dot grows and fades in, and shrinks and fades out (`transition-[opacity,scale] duration-150`, `scale-50 opacity-0` while `data-starting-style` or `data-ending-style`)
- **AND** keyboard focus on a radio shows a border and a ring in the text tone (`focus-visible:border-(--radio-group-color-text) focus-visible:ring-[3px] focus-visible:ring-(--radio-group-color-text)/30`)

### Requirement: Items

The radio group MUST render one option for each of its `items`, in order, with the item's `icon`, `label` and `description`, and no node for the ones it does not have. An item's label MUST name its radio, and its description MUST describe it. An item with `disabled` MUST be faded and impossible to check, without affecting the others.

#### Scenario: with items label

- **WHEN** the items have a `label`
- **THEN** each label shows next to its radio, in medium weight (`font-medium`)
- **AND** it names its radio (`aria-labelledby`)

#### Scenario: with items without label

- **WHEN** the items have neither `label` nor `description`
- **THEN** there is no text node, and the radio takes its name from the `aria-label` given to it

#### Scenario: with items description

- **WHEN** the items have a `description`
- **THEN** each description shows muted, below the label (`text-muted-foreground`)
- **AND** it describes its radio, and is not part of its name (`aria-describedby`)

#### Scenario: with items icon

- **WHEN** the items have an `icon`
- **THEN** each icon shows between the radio and the text, as tall as a line of it (`size-[1lh] shrink-0`)
- **AND** it is hidden from screen readers (`aria-hidden="true"`)

#### Scenario: with items disabled

- **WHEN** an item has `disabled`
- **THEN** that option is faded, with a not-allowed cursor, and marked as disabled (`has-data-disabled:opacity-50 has-data-disabled:cursor-not-allowed`, `data-disabled`, `aria-disabled="true"`)
- **AND** the other options are not

#### Scenario: with items empty

- **WHEN** `items` is empty or not given
- **THEN** the group renders without options

### Requirement: Orientation

The radio group MUST lay its options out after `orientation`: `horizontal` in a row or `vertical` in a column, vertical by default. An unknown orientation MUST fall back to vertical. The arrow keys MUST work the same in both.

#### Scenario: with orientation horizontal

- **WHEN** `orientation` is `horizontal`
- **THEN** the options are in a row that wraps (`flex-wrap`)

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical` or not given
- **THEN** the options are in a column, each as wide as the group (`flex-col`)

#### Scenario: with orientation unknown

- **WHEN** `orientation` is not an orientation, like `diagonal`
- **THEN** it looks like vertical

### Requirement: Variant

The radio group MUST draw its options after `variant`: `list`, `card` or `table`, list by default. Cards and tables MUST mark the checked option on its whole box. An unknown variant MUST fall back to list.

#### Scenario: with variant list

- **WHEN** `variant` is `list` or not given
- **THEN** the options have no border, background or padding, with a gap between them, wider in a row (`gap-x-4 gap-y-2`)

#### Scenario: with variant card

- **WHEN** `variant` is `card`
- **THEN** each option is a padded box of its own, with a border and rounded corners, and a gap between them (`rounded-lg border border-border`, `gap-2`)
- **AND** the checked one has its border in the text tone and its background in the color at 10% (`has-data-checked:border-(--radio-group-color-text) has-data-checked:bg-(--radio-group-color)/10`)
- **AND** the others turn muted on hover, unless disabled or read-only (`hover:bg-muted/50`)

#### Scenario: with variant table

- **WHEN** `variant` is `table`
- **THEN** the options are padded boxes joined in a column, sharing their borders, with only the outer corners rounded (`border border-border not-first:-mt-px first:rounded-t-lg last:rounded-b-lg`)
- **AND** the checked one is marked like a card's, with its whole border above its neighbors' (`has-data-checked:z-1`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like list

#### Scenario: with variant card and orientation horizontal

- **WHEN** `variant` is `card` and `orientation` is `horizontal`
- **THEN** the cards are in a row that wraps (`flex-wrap`)

#### Scenario: with variant table and orientation horizontal

- **WHEN** `variant` is `table` and `orientation` is `horizontal`
- **THEN** the options are joined in a row that does not wrap, with only its start and end corners rounded (`not-first:-ms-px first:rounded-s-lg last:rounded-e-lg`)

### Requirement: Indicator

The radio group MUST place each radio after `indicator`: at the `start` of its option, at its `end`, or `hidden`, start by default. Hidden radios MUST stay focusable and announced, and the option itself MUST show its focus and that it is checked. An unknown indicator MUST fall back to start.

#### Scenario: with indicator start

- **WHEN** `indicator` is `start` or not given
- **THEN** the radio shows before the icon and the text, centered on the first line of the text (`flex h-lh shrink-0 items-center`)

#### Scenario: with indicator end

- **WHEN** `indicator` is `end`
- **THEN** the radio shows after the text, at the end of the option (`order-last`), centered on its first line
- **AND** the icon stays before the text

#### Scenario: with indicator hidden

- **WHEN** `indicator` is `hidden`
- **THEN** the radio is hidden from sight but not from the keyboard or screen readers (`sr-only`)
- **AND** it takes no space: the icon and the text start the option, side by side like with `start`
- **AND** keyboard focus shows a ring in the text tone on the option (`has-focus-visible:ring-[3px] has-focus-visible:ring-(--radio-group-color-text)/30`)
- **AND** in a list the options are muted, and the checked one is in the text tone (`text-muted-foreground has-data-checked:text-(--radio-group-color-text)`)

#### Scenario: with indicator unknown

- **WHEN** `indicator` is not a position, like `middle`
- **THEN** it looks like start

#### Scenario: with indicator hidden and variant card

- **WHEN** `indicator` is `hidden` and `variant` is `card`
- **THEN** the options keep the text color, and only the box marks the checked one

#### Scenario: with indicator hidden and variant table

- **WHEN** `indicator` is `hidden` and `variant` is `table`
- **THEN** the options keep the text color, and only the box marks the checked one

### Requirement: Color

The radio group MUST take its color, used for the checked option and focus, from the token named by `color`, primary by default, and set it on its root as `--radio-group-color` (the fill `--<color>`), `--radio-group-color-foreground` (`--<color>-foreground`) and `--radio-group-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** `--radio-group-color`, `--radio-group-color-foreground` and `--radio-group-color-text` are `--primary`, `--primary-foreground` and `--primary-text`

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

The radio group MUST set the size of its radios and their dot, the text of its options and the gap inside them, and in a card or a table their padding, after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it has the smallest radios, with extra small text (`size-3`, with a `size-1` dot, and `gap-2 text-xs`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it has small radios, with extra small text (`size-3.5`, with a `size-1` dot, and `gap-2 text-xs`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it has medium radios, with small text (`size-4`, with a `size-1.5` dot, and `gap-2 text-sm`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it has large radios, with small text and a wider gap (`size-4.5`, with a `size-1.5` dot, and `gap-2.5 text-sm`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it has the largest radios, with base text and the widest gap (`size-5`, with a `size-2` dot, and `gap-3 text-base`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

#### Scenario: with size xs and variant card

- **WHEN** `size` is `xs` and `variant` is `card`
- **THEN** its cards have the least padding (`p-2.5`)

#### Scenario: with size sm and variant card

- **WHEN** `size` is `sm` and `variant` is `card`
- **THEN** its cards have little padding (`p-3`)

#### Scenario: with size md and variant card

- **WHEN** `size` is `md` and `variant` is `card`
- **THEN** its cards have medium padding (`p-3.5`)

#### Scenario: with size lg and variant card

- **WHEN** `size` is `lg` and `variant` is `card`
- **THEN** its cards have large padding (`p-4`)

#### Scenario: with size xl and variant card

- **WHEN** `size` is `xl` and `variant` is `card`
- **THEN** its cards have the most padding (`p-4.5`)

#### Scenario: with size xs and variant table

- **WHEN** `size` is `xs` and `variant` is `table`
- **THEN** its boxes have the least padding (`p-2.5`)

#### Scenario: with size sm and variant table

- **WHEN** `size` is `sm` and `variant` is `table`
- **THEN** its boxes have little padding (`p-3`)

#### Scenario: with size md and variant table

- **WHEN** `size` is `md` and `variant` is `table`
- **THEN** its boxes have medium padding (`p-3.5`)

#### Scenario: with size lg and variant table

- **WHEN** `size` is `lg` and `variant` is `table`
- **THEN** its boxes have large padding (`p-4`)

#### Scenario: with size xl and variant table

- **WHEN** `size` is `xl` and `variant` is `table`
- **THEN** its boxes have the most padding (`p-4.5`)

### Requirement: Disabled

When `disabled` is true, the radio group MUST NOT let any option be focused or checked, and MUST look faded.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** the group and every radio are marked as disabled (`aria-disabled="true"`, `data-disabled`)
- **AND** every option is faded, with a not-allowed cursor (`has-data-disabled:opacity-50 has-data-disabled:cursor-not-allowed`)

### Requirement: ReadOnly

When `readOnly` is true, the radio group MUST keep its options focusable and its value submitted, but MUST NOT let the checked option change.

#### Scenario: with readOnly

- **WHEN** `readOnly` is true
- **THEN** the group is announced as read-only, and it and its radios are marked so (`aria-readonly="true"`, `data-readonly`)
- **AND** its options have a default cursor, and are not faded (`has-data-readonly:cursor-default`)

### Requirement: Required

The radio group MUST need a checked option before its form submits when `required` is true, and look like an optional one.

#### Scenario: with required

- **WHEN** `required` is true
- **THEN** the group is announced as required, and it and its radios are marked so (`aria-required="true"`, `data-required`)
- **AND** it looks like an optional radio group

### Requirement: Slots

The `label` and `description` slots MUST render in each option in place of the item's `label` and `description`, and their node MUST render when either the slot or the item's text is given. The `item` slot MUST render in each option after its radio, in place of its icon, label and description.

#### Scenario: with item slot

- **WHEN** the item slot is given
- **THEN** its content shows in each option, after the radio, in place of the icon, the label and the description
- **AND** it names the radio, as the text of its `<label>`

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without the item's `label`
- **THEN** its content shows in each option's label, in place of its text, and names the radio

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without the item's `description`
- **THEN** its content shows in each option's description, in place of its text, and describes the radio

### Requirement: FormField

Inside a FormField, the radio group MUST take its name, description, invalid state, required, size and disabled from the field. Its own `required` and `size` MUST win over the field's. The field MUST name the group, while each radio keeps the name of its own option.

#### Scenario: in formField

- **WHEN** the radio group is in a FormField with a label and a description
- **THEN** the group is named by the field's label and described by its description (`aria-labelledby`, `aria-describedby`)
- **AND** each radio is named by its own label

#### Scenario: in formField invalid

- **WHEN** the FormField has an error
- **THEN** the group shows as invalid (`aria-invalid="true"`), described by the error
- **AND** the borders of the radios that are not checked, and of their cards, are in error, and so is the focus ring (`group-aria-invalid/radio-group:border-error`, `group-aria-invalid/radio-group:focus-visible:ring-error/30`)

#### Scenario: in formField required

- **WHEN** the FormField is required
- **THEN** the radio group is required (`aria-required="true"`)

#### Scenario: in formField required with own required

- **WHEN** the FormField is required and the radio group's `required` is false
- **THEN** the radio group is not required

#### Scenario: in formField size

- **WHEN** the FormField's size is `xl`
- **THEN** the radio group is xl

#### Scenario: in formField size with own size

- **WHEN** the FormField's size is `lg` and the radio group's `size` is `xs`
- **THEN** the radio group is xs

#### Scenario: in formField disabled

- **WHEN** the FormField is disabled
- **THEN** the radio group and its radios are disabled (`aria-disabled="true"`, `data-disabled`)

### Requirement: Model

The radio group MUST take `modelValue`, the `value` of the checked item, as its v-model, or start from `defaultValue` without one. With `null`, or a value no item has, nothing MUST be checked. It MUST emit `update:modelValue` with the new value each time the checked option changes from inside. It MUST submit its value under `name`, in the form around it or in the one whose id is `form`, and nothing without a `name`, without a checked option or while disabled.

#### Scenario: checking an option updates the model

- **WHEN** the user presses an option that is not checked
- **THEN** it emits `update:modelValue` with that option's value

#### Scenario: follows the model

- **WHEN** `modelValue` is set and the user presses another option, without the parent changing it
- **THEN** the option of `modelValue` stays checked
- **AND** when the parent changes `modelValue`, the option with that value is checked, or none with `null`

#### Scenario: submits with a form

- **WHEN** an option is checked, with `name` `workspace` and `form` the id of a form elsewhere on the page
- **THEN** that form submits the option's value as `workspace`

#### Scenario: a form reset restores the first value

- **WHEN** its form is reset
- **THEN** it returns to the option of `defaultValue`, or to none without one

### Requirement: Events

The radio group MUST emit `valueChange` before each change from inside, with the new value and its details: why it changes, `reason`, the `event` behind it, and `cancel`, which stops the change. The `reason` MUST be `item-press`, `list-navigation`, `reset`, `restore` or `imperative`.

#### Scenario: an option is pressed

- **WHEN** the user presses an option that is not checked
- **THEN** it emits `valueChange` once, with that option's value and the `reason` `item-press`

#### Scenario: a canceled change

- **WHEN** the listener of `valueChange` calls `cancel` of its details
- **THEN** the checked option does not change, and it does not emit `update:modelValue`

### Requirement: Slot props

Every slot MUST receive the state of its option: its `item`, its `index`, whether it is `checked`, and whether it is `disabled`, by the item or by the whole group.

#### Scenario: state of each option

- **WHEN** a slot renders in a group whose first option is checked and whose second is disabled
- **THEN** it receives `checked` true and `disabled` false for the first, and the opposite for the second

#### Scenario: state in a disabled group

- **WHEN** a slot renders in a disabled group
- **THEN** it receives `disabled` true for every option

### Requirement: Expose

The radio group MUST expose `getValue`, `setValue` and `focus`. `setValue` MUST check the option with that value, or none with `null`, take an optional cause, a `reason`, `imperative` by default, and the `event` behind it, and return false when the change is canceled.

#### Scenario: expose reads and sets the value

- **WHEN** `setValue` is called with another option's value and a `reason`
- **THEN** it returns true, that option is checked, `getValue` returns its value, and it emits `valueChange` with that `reason`

#### Scenario: expose focuses it

- **WHEN** `focus` is called
- **THEN** focus is on the checked radio, or on the first one when none is

### Requirement: Keyboard

The radio group MUST be a single tab stop, on the checked radio, or on the first enabled one when none is checked. The arrow keys of both axes MUST move to the next or previous enabled option and check it, following the direction of the text, and wrap at the ends unless `loop` is false. In a read-only group they MUST only move focus. Space MUST check the focused radio, and Enter MUST submit its form without checking anything.

#### Scenario: arrow keys check the next option

- **WHEN** focus is on the checked radio and the user presses the down or right arrow
- **THEN** the next enabled option is focused and checked

#### Scenario: arrow keys wrap

- **WHEN** focus is on the last option and the user presses the down arrow
- **THEN** the first option is checked

#### Scenario: arrow keys stop at the ends

- **WHEN** `loop` is false, focus is on the last option and the user presses the down arrow
- **THEN** the last option stays checked
