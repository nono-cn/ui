# Button

## Purpose

A button that runs an action: a label with optional icons on either side, in the variants, colors and sizes of the theme, with a pending state while the action runs.

## Requirements

### Requirement: Base

Every button MUST render as a `button` as wide as its content, with a border and rounded corners, laying out its icons and label in a centered row on one line, and showing keyboard focus in its color.

#### Scenario: every button

- **WHEN** the button renders, whatever its props
- **THEN** it is a `button` as wide as its content that does not shrink, with a border and rounded corners (`inline-flex shrink-0 rounded-md border`)
- **AND** its icons and label sit in a centered row (`items-center justify-center`)
- **AND** its text is medium weight, on one line and not selectable (`font-medium whitespace-nowrap select-none`)
- **AND** it has a pointer cursor, and its colors change smoothly (`cursor-pointer transition-[color,background-color,border-color,box-shadow,opacity]`)
- **AND** keyboard focus shows a border and a ring in the text tone (`outline-none focus-visible:border-(--button-color-text) focus-visible:ring-[3px] focus-visible:ring-(--button-color-text)/30`)

### Requirement: Prop label

The button MUST render `label` between its leading and trailing boxes. An empty or missing `label` MUST render no label.

#### Scenario: with label

- **WHEN** `label` is `Button`
- **THEN** the label shows Button, in a `span`
- **AND** there is no leading or trailing box

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no label, and the button is empty

### Requirement: Prop variant

The button MUST style its border, background and text after `variant`: `solid`, `outline`, `plain`, `subtle`, `soft` or `link`, solid by default, and its hover and press colors after it, only while it is neither disabled nor pending. An unknown variant MUST fall back to solid.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid` or not given
- **THEN** it has no visible border (`border-transparent`)
- **AND** it is filled with the color, with its text in the color's foreground (`bg-(--button-color) text-(--button-color-foreground)`)
- **AND** its fill is at 90% on hover and at 80% on press (`interactive:hover:bg-(--button-color)/90 interactive:active:bg-(--button-color)/80`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the text tone at 40% (`border-(--button-color-text)/40`)
- **AND** it has no background, with its text in the text tone (`bg-transparent text-(--button-color-text)`)
- **AND** its background is the color at 10% on hover, and at 20% on press with its border at 60% (`interactive:hover:bg-(--button-color)/10 interactive:active:bg-(--button-color)/20 interactive:active:border-(--button-color-text)/60`)

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it has no background, with its text in the text tone (`bg-transparent text-(--button-color-text)`)
- **AND** its background is the color at 10% on hover and at 20% on press (`interactive:hover:bg-(--button-color)/10 interactive:active:bg-(--button-color)/20`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the text tone at 20% (`border-(--button-color-text)/20`)
- **AND** its background is the color at 10%, with its text in the text tone (`bg-(--button-color)/10 text-(--button-color-text)`)
- **AND** its background is the color at 15% on hover and at 25% on press (`interactive:hover:bg-(--button-color)/15 interactive:active:bg-(--button-color)/25`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border (`border-transparent`)
- **AND** its background is the color at 10%, with its text in the text tone (`bg-(--button-color)/10 text-(--button-color-text)`)
- **AND** its background is the color at 20% on hover and at 30% on press (`interactive:hover:bg-(--button-color)/20 interactive:active:bg-(--button-color)/30`)

#### Scenario: with variant link

- **WHEN** `variant` is `link`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it has no background, with its text in the text tone and underlined (`bg-transparent text-(--button-color-text) underline underline-offset-4`)
- **AND** it loses the underline on hover (`interactive:hover:no-underline`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like solid

### Requirement: Prop color

The button MUST take its color from the token named by `color`, primary by default, and set it on its root as `--button-color` (the fill `--<color>`), `--button-color-foreground` (`--<color>-foreground`) and `--button-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** `--button-color`, `--button-color-foreground` and `--button-color-text` are `--primary`, `--primary-foreground` and `--primary-text`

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

The button MUST set its height, text size, gap and side padding, and the box of its icons, after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. Its side padding MUST be smaller when it has a leading or trailing box, and a square button MUST be as wide as it is tall. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it is the shortest, with extra small text and the tightest gap (`h-7 gap-1 text-xs`)
- **AND** its side padding is the tightest, tighter with a leading or trailing box (`px-2.5 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-2`)
- **AND** its icon boxes are the smallest (`size-3`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it is short, with small text and a small gap (`h-8 gap-1.5 text-sm`)
- **AND** its side padding is small, tighter with a leading or trailing box (`px-3 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-2.5`)
- **AND** its icon boxes are small (`size-4`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it has a medium height, base text and gap (`h-9 gap-2 text-base`)
- **AND** its side padding is medium, tighter with a leading or trailing box (`px-4 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-3`)
- **AND** its icon boxes are medium (`size-5`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it is tall, with large text and the base gap (`h-10 gap-2 text-lg`)
- **AND** its side padding is large, tighter with a leading or trailing box (`px-6 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-4`)
- **AND** its icon boxes are large (`size-6`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it is the tallest, with extra large text and the base gap (`h-11 gap-2 text-xl`)
- **AND** its side padding is the widest, tighter with a leading or trailing box (`px-7 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-5`)
- **AND** its icon boxes are the largest (`size-7`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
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

The button MUST render `icon` before the label, in a box of its size that it fills. Without `icon` or the leading slot, there MUST be no leading box. A button with an icon and no label MUST be square unless `square` is false.

#### Scenario: with icon

- **WHEN** `icon` is `heart`
- **THEN** the heart icon shows before the label, in a centered `span` that does not shrink (`inline-flex shrink-0 items-center justify-center`), filling it (`size-full`)

#### Scenario: with icon only

- **WHEN** `icon` is `heart`, without a label
- **THEN** the button is square, as wide as it is tall and with no padding (`p-0 w-9`)

### Requirement: Prop trailingIcon

The button MUST render `trailingIcon` after the label, in a box of its size that it fills. Without `trailingIcon` or the trailing slot, there MUST be no trailing box. A button with a trailing icon and no label MUST be square unless `square` is false.

#### Scenario: with trailingIcon

- **WHEN** `trailingIcon` is `chevronDown`
- **THEN** the chevron icon shows after the label, in a centered `span` that does not shrink (`inline-flex shrink-0 items-center justify-center`), filling it (`size-full`)

#### Scenario: with trailingIcon only

- **WHEN** `trailingIcon` is `chevronDown`, without a label
- **THEN** the button is square, as wide as it is tall and with no padding (`p-0 w-9`)

### Requirement: Prop block

When `block` is true, the button MUST fill the width of its container.

#### Scenario: with block

- **WHEN** `block` is true
- **THEN** it is full width (`w-full`)

### Requirement: Prop square

When `square` is true, the button MUST be as wide as it is tall, with no padding, whatever it holds. When `square` is false, it MUST keep the side padding of its size. Without `square`, it MUST be square only when it has a leading or trailing box and no label.

#### Scenario: with square

- **WHEN** `square` is true, with the label `A`
- **THEN** it has no padding (`p-0`), and is as wide as it is tall (`w-9`)

#### Scenario: without square

- **WHEN** `square` is false, with `icon` and no label
- **THEN** it keeps the side padding of its size (`px-4 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-3`)

### Requirement: Prop disabled

When `disabled` is true, the button MUST NOT be pressed, MUST look faded with a not-allowed cursor, and MUST lose its hover and press colors. It MUST leave the tab order, unless `focusableWhenDisabled` is true: then it MUST stay focusable and be announced as disabled.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** it is disabled and marked so (`disabled`, `data-disabled`)
- **AND** it is faded, with a not-allowed cursor (`data-disabled:opacity-50 data-disabled:not-data-pending:cursor-not-allowed`)

#### Scenario: with disabled and focusableWhenDisabled

- **WHEN** `disabled` and `focusableWhenDisabled` are true
- **THEN** it stays focusable, announced as disabled and marked so (`aria-disabled="true"`, `data-disabled`), without the `disabled` attribute
- **AND** it looks like a disabled button

### Requirement: Prop type

The button MUST take its type from `type`, `button` by default, so it submits or resets its form only when asked to.

#### Scenario: with type button

- **WHEN** `type` is `button` or not given
- **THEN** it is a plain button (`type="button"`)

#### Scenario: with type submit

- **WHEN** `type` is `submit`
- **THEN** it submits its form (`type="submit"`)

### Requirement: Prop onClick

A press MUST call `onClick` with its event and details, and not while the button is disabled or pending. While a promise `onClick` returns is running, the button MUST be pending: it MUST show a spinning loading icon in its leading box, in place of its icon, MUST be marked busy, MUST NOT be pressed but MUST stay focusable, and MUST look faded with a wait cursor. Once the promise settles, resolved or rejected, it MUST stop being pending. When it stays pending for a second, it MUST announce `pendingAnnouncement` politely, once, Loading by default; an empty `pendingAnnouncement` MUST announce nothing.

#### Scenario: a press calls onClick

- **WHEN** the user presses the button
- **THEN** `onClick` is called once, with the click event and how it was pressed (`source`)

#### Scenario: a disabled button ignores presses

- **WHEN** the user presses a button that is disabled
- **THEN** `onClick` is not called

#### Scenario: with onClick returning a promise

- **WHEN** `onClick` returns a promise that has not settled
- **THEN** it is marked busy (`aria-busy="true"`, `data-pending`)
- **AND** it stays focusable and is announced as disabled (`aria-disabled="true"`)
- **AND** it is faded, with a wait cursor (`data-pending:opacity-50 data-pending:cursor-wait`)
- **AND** a leading box shows a spinner icon that spins and fills it (`animate-spin size-full`)

#### Scenario: with onClick returning a promise and icon

- **WHEN** `onClick` returns a promise that has not settled and `icon` is `heart`
- **THEN** the spinner icon shows in the leading box, in place of the heart icon

#### Scenario: a pending button ignores presses

- **WHEN** the user presses the button while the promise `onClick` returned is running
- **THEN** `onClick` is not called again

#### Scenario: the promise settles

- **WHEN** the promise `onClick` returned resolves or rejects
- **THEN** the button is no longer marked busy, and can be pressed again

#### Scenario: a long pending is announced

- **WHEN** `onClick` returns a promise with `pendingAnnouncement` `Saving`, and it runs for a second
- **THEN** screen readers hear Saving, politely

#### Scenario: a short pending is not announced

- **WHEN** `onClick` returns a promise with `pendingAnnouncement` `Saving`, and it settles before a second
- **THEN** nothing is announced

#### Scenario: without pendingAnnouncement

- **WHEN** `onClick` returns a promise that runs for a second, without `pendingAnnouncement`
- **THEN** screen readers hear Loading, politely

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
