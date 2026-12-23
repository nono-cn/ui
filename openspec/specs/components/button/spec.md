# Button

## Purpose

A button that runs an action: a label with optional icons on either side, in the variants, colors and sizes of the theme, with a pending state while the action runs.

## Requirements

### Requirement: Base

Every button MUST render as a `button` as wide as its content, with a border and rounded corners, laying out its icons and label in a centered row on one line, and showing keyboard focus in its color.

#### Scenario: every button

- **WHEN** the button renders, whatever its props
- **THEN** it is a `button`
- **AND** it has a pointer cursor (`cursor-pointer`)
- **AND** its colors change smoothly (`transition-[color,background-color,border-color,box-shadow,opacity]`)
- **AND** its text is not selectable (`select-none`)
- **AND** it is as wide as its content (`inline-flex`)
- **AND** it does not shrink (`shrink-0`)
- **AND** it has a border and rounded corners (`rounded-md border`)
- **AND** its icons and label sit in a centered row (`items-center justify-center`)
- **AND** its text is medium weight (`font-medium`)
- **AND** its text stays on one line (`whitespace-nowrap`)
- **AND** keyboard focus shows a border in the text tone (`focus-visible:border-(--button-color-text)`)
- **AND** keyboard focus shows a ring in the text tone, with no outline (`outline-none focus-visible:ring-[3px] focus-visible:ring-(--button-color-text)/30`)

### Requirement: Prop label

The button MUST render `label` between its leading and trailing boxes. An empty or missing `label` MUST render no label.

#### Scenario: with label

- **WHEN** `label` is `Button`
- **THEN** the label is a `span` that shows Button

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no label

### Requirement: Prop variant

The button MUST style its border, background and text after `variant`: `solid`, `outline`, `plain`, `subtle`, `soft` or `link`, solid by default, and its hover and press colors after it. An unknown variant MUST fall back to solid.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it is filled with the color (`bg-(--button-color)`)
- **AND** it has its text in the color's foreground (`text-(--button-color-foreground)`)
- **AND** its fill is at 90% on hover (`interactive:hover:bg-(--button-color)/90`)
- **AND** its fill is at 80% on press (`interactive:active:bg-(--button-color)/80`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the text tone at 40% (`border-(--button-color-text)/40`)
- **AND** it has no background (`bg-transparent`)
- **AND** it has its text in the text tone (`text-(--button-color-text)`)
- **AND** its background is the color at 10% on hover (`interactive:hover:bg-(--button-color)/10`)
- **AND** its background is the color at 20% on press (`interactive:active:bg-(--button-color)/20`)
- **AND** its border is at 60% on press (`interactive:active:border-(--button-color-text)/60`)

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it has no background (`bg-transparent`)
- **AND** it has its text in the text tone (`text-(--button-color-text)`)
- **AND** its background is the color at 10% on hover (`interactive:hover:bg-(--button-color)/10`)
- **AND** its background is the color at 20% on press (`interactive:active:bg-(--button-color)/20`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the text tone at 20% (`border-(--button-color-text)/20`)
- **AND** its background is the color at 10% (`bg-(--button-color)/10`)
- **AND** it has its text in the text tone (`text-(--button-color-text)`)
- **AND** its background is the color at 15% on hover (`interactive:hover:bg-(--button-color)/15`)
- **AND** its background is the color at 25% on press (`interactive:active:bg-(--button-color)/25`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border (`border-transparent`)
- **AND** its background is the color at 10% (`bg-(--button-color)/10`)
- **AND** it has its text in the text tone (`text-(--button-color-text)`)
- **AND** its background is the color at 20% on hover (`interactive:hover:bg-(--button-color)/20`)
- **AND** its background is the color at 30% on press (`interactive:active:bg-(--button-color)/30`)

#### Scenario: with variant link

- **WHEN** `variant` is `link`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it has no background (`bg-transparent`)
- **AND** it has its text in the text tone (`text-(--button-color-text)`)
- **AND** its text is underlined (`underline underline-offset-4`)
- **AND** it loses the underline on hover (`interactive:hover:no-underline`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not given, or not a variant, like `ghost`
- **THEN** it looks like solid

### Requirement: Prop color

The button MUST take its color from the token named by `color`, primary by default, and set it on its root as `--button-color` (the fill `--<color>`), `--button-color-foreground` (`--<color>-foreground`) and `--button-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; an empty value or one that is not a token name, like a CSS color, MUST fall back to primary.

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

The button MUST set its height, text size, gap and side padding, and the box of its icons, after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. Its side padding MUST be smaller when it has a leading or trailing box, and a square button MUST be as wide as it is tall. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it is the shortest (`h-7`)
- **AND** it has extra small text (`text-xs`)
- **AND** it has the tightest gap (`gap-1`)
- **AND** its side padding is the tightest (`px-2.5`)
- **AND** its side padding is tighter with a leading or trailing box (`has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-2`)
- **AND** its icon boxes are the smallest (`size-3`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it is short (`h-8`)
- **AND** it has small text (`text-sm`)
- **AND** it has a small gap (`gap-1.5`)
- **AND** its side padding is small (`px-3`)
- **AND** its side padding is tighter with a leading or trailing box (`has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-2.5`)
- **AND** its icon boxes are small (`size-4`)

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** it has a medium height (`h-9`)
- **AND** it has base text (`text-base`)
- **AND** it has the base gap (`gap-2`)
- **AND** its side padding is medium (`px-4`)
- **AND** its side padding is tighter with a leading or trailing box (`has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-3`)
- **AND** its icon boxes are medium (`size-5`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it is tall (`h-10`)
- **AND** it has large text (`text-lg`)
- **AND** it has the base gap (`gap-2`)
- **AND** its side padding is large (`px-6`)
- **AND** its side padding is tighter with a leading or trailing box (`has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-4`)
- **AND** its icon boxes are large (`size-6`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it is the tallest (`h-11`)
- **AND** it has extra large text (`text-xl`)
- **AND** it has the base gap (`gap-2`)
- **AND** its side padding is the widest (`px-7`)
- **AND** its side padding is tighter with a leading or trailing box (`has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-5`)
- **AND** its icon boxes are the largest (`size-7`)

#### Scenario: with size unknown

- **WHEN** `size` is not given, or not a size, like `xxl`
- **THEN** it looks like md

#### Scenario: with size xs and square

- **WHEN** `size` is `xs` and the button is square
- **THEN** it is as wide as it is tall (`w-7`)

#### Scenario: with size sm and square

- **WHEN** `size` is `sm` and the button is square
- **THEN** it is as wide as it is tall (`w-8`)

#### Scenario: with size md and square

- **WHEN** `size` is `md` and the button is square
- **THEN** it is as wide as it is tall (`w-9`)

#### Scenario: with size lg and square

- **WHEN** `size` is `lg` and the button is square
- **THEN** it is as wide as it is tall (`w-10`)

#### Scenario: with size xl and square

- **WHEN** `size` is `xl` and the button is square
- **THEN** it is as wide as it is tall (`w-11`)

### Requirement: Prop icon

The button MUST render `icon` before the label, in a box of its size that it fills. Without `icon` or the leading slot, there MUST be no leading box.

#### Scenario: with icon

- **WHEN** `icon` is `heart`
- **THEN** the heart icon shows before the label, in a `span`
- **AND** the box does not shrink (`shrink-0`)
- **AND** the icon is centered in the box (`inline-flex items-center justify-center`)
- **AND** the icon fills the box (`size-full`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given
- **THEN** there is no leading box

### Requirement: Prop trailingIcon

The button MUST render `trailingIcon` after the label, in a box of its size that it fills. Without `trailingIcon` or the trailing slot, there MUST be no trailing box.

#### Scenario: with trailingIcon

- **WHEN** `trailingIcon` is `chevronDown`
- **THEN** the chevron icon shows after the label, in a `span`
- **AND** the box does not shrink (`shrink-0`)
- **AND** the icon is centered in the box (`inline-flex items-center justify-center`)
- **AND** the icon fills the box (`size-full`)

#### Scenario: with trailingIcon empty

- **WHEN** `trailingIcon` is empty or not given
- **THEN** there is no trailing box

### Requirement: Prop block

When `block` is true, the button MUST fill the width of its container.

#### Scenario: with block

- **WHEN** `block` is true
- **THEN** it is full width (`w-full`)

### Requirement: Prop square

When `square` is true, the button MUST be as wide as it is tall, with no padding, whatever it holds. When `square` is false, it MUST keep the side padding of its size. Without `square`, it MUST be square only when it has a leading or trailing box and no label.

#### Scenario: with square

- **WHEN** `square` is true, with the label `A`
- **THEN** it has no padding (`p-0`)
- **AND** it is as wide as it is tall (`w-9`)

#### Scenario: without square

- **WHEN** `square` is false, with `icon` and no label
- **THEN** it keeps the side padding of its size (`px-4 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-3`)

#### Scenario: an icon alone

- **WHEN** `icon` is `heart`, without a label or `square`
- **THEN** it has no padding (`p-0`)
- **AND** it is as wide as it is tall (`w-9`)

#### Scenario: a trailing icon alone

- **WHEN** `trailingIcon` is `chevronDown`, without a label or `square`
- **THEN** it has no padding (`p-0`)
- **AND** it is as wide as it is tall (`w-9`)

#### Scenario: an icon with a label

- **WHEN** `icon` is `heart` and `label` is `Button`, without `square`
- **THEN** it keeps the side padding of its size (`px-4 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-3`)

### Requirement: Prop disabled

When `disabled` is true, a press MUST NOT call `onClick` nor submit a form, and the button MUST look faded with a not-allowed cursor and keep its colors under the pointer. It MUST leave the tab order, unless `focusableWhenDisabled` is true: then it MUST stay focusable and be announced as disabled.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** it is disabled (`disabled`)
- **AND** it is marked as disabled (`data-disabled`)
- **AND** it has a not-allowed cursor (`data-disabled:not-data-pending:cursor-not-allowed`)
- **AND** it keeps its colors under the pointer
- **AND** a press does not call `onClick`
- **AND** it is faded (`data-disabled:opacity-50`)

#### Scenario: with disabled and focusableWhenDisabled

- **WHEN** `disabled` and `focusableWhenDisabled` are true
- **THEN** it stays focusable, without the `disabled` attribute
- **AND** it is announced as disabled (`aria-disabled="true"`)
- **AND** it is marked as disabled (`data-disabled`)
- **AND** a press does not call `onClick`
- **AND** a press does not submit its form
- **AND** it is faded (`data-disabled:opacity-50`)

### Requirement: Prop type

The button MUST take its type from `type`, `button` by default, so it submits or resets its form only when asked to.

#### Scenario: with type button

- **WHEN** `type` is `button` or not given
- **THEN** it is a plain button (`type="button"`)

#### Scenario: with type submit

- **WHEN** `type` is `submit`
- **THEN** it is a submit button (`type="submit"`)

#### Scenario: with type reset

- **WHEN** `type` is `reset`
- **THEN** it is a reset button (`type="reset"`)

### Requirement: Prop onClick

A press MUST call `onClick` with its event and details, and not while the button is pending. While a promise `onClick` returns is running, the button MUST be pending: it MUST show a spinning loading icon in its leading box, in place of its icon or leading slot, MUST be announced as busy, MUST NOT be pressed but MUST keep focus, MUST keep its colors under the pointer, and MUST look faded with a wait cursor. Once the promise settles, resolved or rejected, it MUST stop being pending. When it stays pending for a second, it MUST announce `pendingAnnouncement` politely, once; empty, the default, it MUST announce nothing.

#### Scenario: a press calls onClick

- **WHEN** the user presses the button
- **THEN** `onClick` is called once
- **AND** it receives the click event
- **AND** it receives how the button was pressed (`source`)

#### Scenario: with onClick returning a promise

- **WHEN** `onClick` returns a promise that has not settled
- **THEN** it is announced as busy (`aria-busy="true"`)
- **AND** it is marked as pending (`data-pending`)
- **AND** it keeps focus, without the `disabled` attribute
- **AND** it is announced as disabled (`aria-disabled="true"`)
- **AND** it has a wait cursor (`data-pending:cursor-wait`)
- **AND** it keeps its colors under the pointer
- **AND** a leading box shows a spinner icon
- **AND** the spinner spins (`animate-spin`)
- **AND** it is faded (`data-pending:opacity-50`)
- **AND** the spinner fills the box (`size-full`)

#### Scenario: with onClick returning a promise and icon

- **WHEN** `onClick` returns a promise that has not settled and `icon` is `heart`
- **THEN** the spinner icon shows in the leading box, in place of the heart icon

#### Scenario: with onClick returning a promise and leading slot

- **WHEN** `onClick` returns a promise that has not settled and the leading slot is given
- **THEN** the spinner icon shows in the leading box, in place of the slot content

#### Scenario: a pending button ignores presses

- **WHEN** the user presses the button while the promise `onClick` returned is running
- **THEN** `onClick` is not called again
- **AND** with `type` `submit`, its form is not submitted again

#### Scenario: the promise settles

- **WHEN** the promise `onClick` returned resolves or rejects
- **THEN** the button is no longer pending
- **AND** it can be pressed again

#### Scenario: a long pending is announced

- **WHEN** `onClick` returns a promise with `pendingAnnouncement` `Saving`, and it runs for a second
- **THEN** screen readers hear Saving, politely
- **AND** they hear it once

#### Scenario: a short pending is not announced

- **WHEN** `onClick` returns a promise with `pendingAnnouncement` `Publishing`, and it settles before a second
- **THEN** nothing is announced

#### Scenario: with pendingAnnouncement empty

- **WHEN** `onClick` returns a promise that runs for a second, with `pendingAnnouncement` empty or not given
- **THEN** nothing is announced

### Requirement: Slot default

The `default` slot MUST render in place of the label, and its node MUST render when either the slot or `label` is given.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `label`
- **THEN** the slot content shows in the label, in place of its text

### Requirement: Slot leading

The `leading` slot MUST render in place of the icon, and its node MUST render when either the slot or `icon` is given.

#### Scenario: with leading slot

- **WHEN** the leading slot is given, with or without `icon`
- **THEN** the slot content shows in the leading box, in place of the icon

### Requirement: Slot loading

While the button is pending, the `loading` slot MUST render in the leading box in place of the spinner icon.

#### Scenario: with loading slot

- **WHEN** the loading slot is given and the promise `onClick` returned is running
- **THEN** the slot content shows in the leading box, in place of the spinner icon

### Requirement: Slot trailing

The `trailing` slot MUST render in place of the trailing icon, and its node MUST render when either the slot or `trailingIcon` is given.

#### Scenario: with trailing slot

- **WHEN** the trailing slot is given, with or without `trailingIcon`
- **THEN** the slot content shows in the trailing box, in place of the trailing icon

### Requirement: Context ButtonGroup

Inside a button group, the button MUST always take the group's size, over its own.

#### Scenario: in buttonGroup with own size

- **WHEN** the button sets `size` `xs` in a group whose `size` is `lg`
- **THEN** it is lg, the group's size
