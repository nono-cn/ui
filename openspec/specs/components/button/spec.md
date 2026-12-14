# Button

## Purpose

A button that runs an action: a label with optional icons on either side, a loading state, and the variants, colors and sizes of the theme.

## Requirements

### Requirement: Common

Every button MUST render as a native button that lays out its icons and label in a centered row on one line, with rounded corners and a border, and show its keyboard focus in its color whatever the variant.

#### Scenario: every button

- **WHEN** the button renders, whatever its props
- **THEN** it is a native button
- **AND** it is a centered row that does not shrink, with a gap between its parts (`inline-flex shrink-0 gap-2 items-center justify-center`)
- **AND** it has rounded corners and a border, transparent unless the variant colors it (`rounded-md border border-transparent`)
- **AND** its text is medium weight, on one line and not selectable (`font-medium whitespace-nowrap select-none`)
- **AND** it has a pointer cursor and its colors change smoothly (`cursor-pointer transition-[color,background-color,border-color,box-shadow,opacity]`)
- **AND** keyboard focus shows a border and a ring in the text tone (`focus-visible:border-(--button-color-text) focus-visible:ring-[3px] focus-visible:ring-(--button-color-text)/30`)

### Requirement: Label

The button MUST render `label` between its icons. An empty or missing `label` MUST render no label.

#### Scenario: with label

- **WHEN** `label` is `Button`
- **THEN** the label shows Button

#### Scenario: with label empty

- **WHEN** `label` is empty or not given, with an icon
- **THEN** there is no label

### Requirement: Variant

The button MUST style its border, background and text, and how they change on hover and press while it is interactive, after `variant`: `solid`, `outline`, `plain`, `subtle`, `soft` or `link`, solid by default. An unknown variant MUST fall back to solid.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid` or not given
- **THEN** it is filled with the color, with its text in the color's foreground (`bg-(--button-color) text-(--button-color-foreground)`)
- **AND** its background is the color at 90% on hover and at 80% on press (`interactive:hover:bg-(--button-color)/90 interactive:active:bg-(--button-color)/80`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the text tone at 40% (`border-(--button-color-text)/40`)
- **AND** it has no background, with its text in the text tone (`bg-transparent text-(--button-color-text)`)
- **AND** its background is the color at 10% on hover, and on press the color at 20% with its border at 60% (`interactive:hover:bg-(--button-color)/10 interactive:active:border-(--button-color-text)/60 interactive:active:bg-(--button-color)/20`)

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no background, with its text in the text tone (`bg-transparent text-(--button-color-text)`)
- **AND** its background is the color at 10% on hover and at 20% on press (`interactive:hover:bg-(--button-color)/10 interactive:active:bg-(--button-color)/20`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the text tone at 20% (`border-(--button-color-text)/20`)
- **AND** its background is the color at 10%, with its text in the text tone (`bg-(--button-color)/10 text-(--button-color-text)`)
- **AND** its background is the color at 15% on hover and at 25% on press (`interactive:hover:bg-(--button-color)/15 interactive:active:bg-(--button-color)/25`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** its background is the color at 10%, with its text in the text tone (`bg-(--button-color)/10 text-(--button-color-text)`)
- **AND** its background is the color at 20% on hover and at 30% on press (`interactive:hover:bg-(--button-color)/20 interactive:active:bg-(--button-color)/30`)

#### Scenario: with variant link

- **WHEN** `variant` is `link`
- **THEN** it has no background, with its text in the text tone, underlined (`bg-transparent text-(--button-color-text) underline underline-offset-4`)
- **AND** on hover the underline goes away (`interactive:hover:no-underline`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like solid

### Requirement: Color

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

### Requirement: Size

The button MUST set its height, text size, gap and side padding, and the box of its icons, after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. Its side padding MUST be tighter when it has an icon. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it is the shortest, with extra small text and a tight gap (`h-7 gap-1 text-xs`)
- **AND** its side padding is tighter with an icon (`px-2.5 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-2`)
- **AND** its icon boxes are the smallest (`size-3`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it is short, with small text and a small gap (`h-8 gap-1.5 text-sm`)
- **AND** its side padding is tighter with an icon (`px-3 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-2.5`)
- **AND** its icon boxes are small (`size-4`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it has a medium height and base text (`h-9 text-base`)
- **AND** its side padding is tighter with an icon (`px-4 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-3`)
- **AND** its icon boxes are medium (`size-5`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it is tall, with large text (`h-10 text-lg`)
- **AND** its side padding is tighter with an icon (`px-6 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-4`)
- **AND** its icon boxes are large (`size-6`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it is the tallest, with extra large text (`h-11 text-xl`)
- **AND** its side padding is tighter with an icon (`px-7 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-5`)
- **AND** its icon boxes are the largest (`size-7`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Icon

The button MUST render `icon` before the label, in a box of its size that it fills. With an icon and no label, the button MUST be square unless `square` says otherwise.

#### Scenario: with icon

- **WHEN** `icon` is `heart`, with a label
- **THEN** the heart icon shows before the label, in a centered box that does not shrink (`inline-flex shrink-0 items-center justify-center`), filling it (`size-full`)

#### Scenario: with icon only

- **WHEN** `icon` is `heart`, without a label
- **THEN** the button is square

### Requirement: TrailingIcon

The button MUST render `trailingIcon` after the label, in a box of its size that it fills. With a trailing icon and no label, the button MUST be square unless `square` says otherwise.

#### Scenario: with trailingIcon

- **WHEN** `trailingIcon` is `chevronDown`, with a label
- **THEN** the chevron icon shows after the label, in a centered box that does not shrink (`inline-flex shrink-0 items-center justify-center`), filling it (`size-full`)

#### Scenario: with trailingIcon only

- **WHEN** `trailingIcon` is `chevronDown`, without a label
- **THEN** the button is square

### Requirement: Block

The button MUST fill the width of its container when `block` is true, false by default.

#### Scenario: with block

- **WHEN** `block` is true
- **THEN** it is as wide as its container (`w-full`)

### Requirement: Square

The button MUST be a square as wide as it is tall, with no padding, when `square` is true. Without `square`, it MUST be square only when it has an icon and no label.

#### Scenario: with square

- **WHEN** `square` is true, with the label `A`
- **THEN** it has no padding and is as wide as its size's height (`p-0 w-9` at md)

#### Scenario: without square

- **WHEN** `square` is false, with an icon and no label
- **THEN** it keeps its side padding

### Requirement: Disabled

The button MUST look faded with a not-allowed cursor, and not react to presses, when `disabled` is true. With `focusableWhenDisabled`, it MUST stay focusable while disabled.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** it is disabled (`disabled`) and marked as such (`data-disabled`)
- **AND** it is faded with a not-allowed cursor (`data-disabled:opacity-50 data-disabled:not-data-pending:cursor-not-allowed`)

#### Scenario: with disabled and focusableWhenDisabled

- **WHEN** `disabled` and `focusableWhenDisabled` are true
- **THEN** it stays focusable and is announced as disabled (`aria-disabled="true"`, `data-disabled`), without the native `disabled`

### Requirement: Type

The button MUST take `type` as its native type, `button` by default, so it does not submit forms unless asked to.

#### Scenario: with type button

- **WHEN** `type` is `button` or not given
- **THEN** it has `type="button"`

#### Scenario: with type submit

- **WHEN** `type` is `submit`
- **THEN** it has `type="submit"`

### Requirement: Pending

While `pending` is true, the button MUST show a spinning icon in place of its leading icon, or before the label without one, be marked busy, and not react to presses while staying focusable.

#### Scenario: with pending

- **WHEN** `pending` is true
- **THEN** a spinner shows before the label, spinning (`animate-spin`)
- **AND** it is marked busy (`aria-busy="true"`, `data-pending`), disabled but focusable (`aria-disabled="true"`, `data-disabled`)
- **AND** it is faded with a wait cursor (`data-pending:cursor-wait data-pending:opacity-50`)

#### Scenario: with pending and icon

- **WHEN** `pending` is true and `icon` is set
- **THEN** the spinner shows in place of the icon

### Requirement: Slots

The `default`, `leading` and `trailing` slots MUST render in place of the label, the icon and the trailing icon, and their node MUST render when either the slot or the prop is given. The `loading` slot MUST render in place of the spinner while pending.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `label`
- **THEN** the slot content shows in the label, in place of its text

#### Scenario: with leading slot

- **WHEN** the leading slot is given, with or without `icon`
- **THEN** the slot content shows in the leading box, in place of the icon

#### Scenario: with trailing slot

- **WHEN** the trailing slot is given, with or without `trailingIcon`
- **THEN** the slot content shows in the trailing box, in place of the trailing icon

#### Scenario: with loading slot

- **WHEN** the loading slot is given and `pending` is true
- **THEN** the slot content shows in the leading box, in place of the spinner and the icon

### Requirement: ButtonGroup

Inside a button group, the button MUST take the group's size, over its own.

#### Scenario: in buttonGroup with own size

- **WHEN** the button sets `size` `xs` in a group with `size` `lg`
- **THEN** it is lg

### Requirement: Events

The button MUST call its click listeners with the click event when pressed. It MUST NOT call them while disabled or pending. A promise a listener returns MUST NOT make the button pending: only `pending` does.

#### Scenario: pressing calls the click listeners

- **WHEN** the user presses the button
- **THEN** each click listener is called with the click event

#### Scenario: pressing while disabled or pending does nothing

- **WHEN** the user presses the button while `disabled` or `pending` is true
- **THEN** no click listener is called

#### Scenario: a returned promise does not make it pending

- **WHEN** a click listener returns a promise that has not settled
- **THEN** the button is not marked as busy

### Requirement: Announcements

The button MUST announce `pendingAnnouncement` through a polite live region once it has been pending for one second. It MUST announce nothing without `pendingAnnouncement`, or when `pending` turns false before the second has passed.

#### Scenario: announces after one second pending

- **WHEN** `pending` is true and `pendingAnnouncement` is Saving
- **THEN** screen readers hear Saving after one second

#### Scenario: no announcement without pendingAnnouncement

- **WHEN** `pending` is true without `pendingAnnouncement`
- **THEN** nothing is announced

#### Scenario: no announcement when pending ends early

- **WHEN** `pending` turns false before one second has passed
- **THEN** nothing is announced
