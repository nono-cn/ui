# Button

## Purpose

A button that runs an action: a label with optional icons on either side, a loading state, and the variants, colors and sizes of the theme.

## Requirements

### Requirement: Default

The button MUST render a native button that does not submit forms, solid, primary and md when no other props are given. Its keyboard focus MUST show in its color whatever the variant.

#### Scenario: default

- **WHEN** the button renders with only a label
- **THEN** it is a native button with `type="button"`
- **AND** it shows the label alone, with no icon areas
- **AND** the label is medium weight and stays on one line
- **AND** it has rounded corners
- **AND** keyboard focus shows a border in the text tone and a 3px ring in the text tone at 30%
- **AND** it is solid, primary and md

### Requirement: Variant

The button MUST style its border, background, text, hover and press after `variant`: `solid`, `outline`, `plain`, `subtle`, `soft` or `link`. An unknown variant MUST fall back to solid.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** it has no visible border
- **AND** it is filled with the color, with its text in the color's foreground
- **AND** on hover its background is the color at 90%
- **AND** on press its background is the color at 80%

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the text tone at 40%
- **AND** it has no background, with its text in the text tone
- **AND** on hover its background is the color at 10%
- **AND** on press its background is the color at 20% and its border the text tone at 60%

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border and no background
- **AND** its text is in the text tone
- **AND** on hover its background is the color at 10%
- **AND** on press its background is the color at 20%

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the text tone at 20%
- **AND** its background is the color at 10%, with its text in the text tone
- **AND** on hover its background is the color at 15%
- **AND** on press its background is the color at 25%

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border
- **AND** its background is the color at 10%, with its text in the text tone
- **AND** on hover its background is the color at 20%
- **AND** on press its background is the color at 30%

#### Scenario: with variant link

- **WHEN** `variant` is `link`
- **THEN** it has no visible border and no background
- **AND** its text is in the text tone, underlined
- **AND** on hover the underline goes away

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like solid

### Requirement: Color

The button MUST take its color from the theme token named by `color`: the color `--<color>`, its foreground `--<color>-foreground` for text over the color, and its text tone `--<color>-text` for text on the page. A value that is not a token name MUST fall back to primary, and so MUST a token the theme does not define.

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

The button MUST set its height, text size, side padding, gap and icon areas after `size`: `xs`, `sm`, `md`, `lg` or `xl`. Its side padding MUST be smaller when it has an icon area. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it is 28px tall with 12px text
- **AND** its side padding is 10px, 8px with icons
- **AND** its gap is 4px and its icon areas 12px

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it is 32px tall with 14px text
- **AND** its side padding is 12px, 10px with icons
- **AND** its gap is 6px and its icon areas 16px

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** it is 36px tall with 16px text
- **AND** its side padding is 16px, 12px with icons
- **AND** its gap is 8px and its icon areas 20px

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it is 40px tall with 18px text
- **AND** its side padding is 24px, 16px with icons
- **AND** its gap is 8px and its icon areas 24px

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it is 44px tall with 20px text
- **AND** its side padding is 28px, 20px with icons
- **AND** its gap is 8px and its icon areas 28px

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it is md

### Requirement: Icon

The button MUST show `icon` before the label, filling its icon area. Without a label it MUST be square.

#### Scenario: with icon

- **WHEN** `icon` is set with a label
- **THEN** the icon shows before the label, filling its area

#### Scenario: with icon only

- **WHEN** `icon` is set without a label
- **THEN** there is no label node
- **AND** it is square: as wide as it is tall, with no padding

### Requirement: TrailingIcon

The button MUST show `trailingIcon` after the label, filling its icon area. Without a label it MUST be square.

#### Scenario: with trailingIcon

- **WHEN** `trailingIcon` is set with a label
- **THEN** the icon shows after the label, filling its area

#### Scenario: with trailingIcon only

- **WHEN** `trailingIcon` is set without a label
- **THEN** there is no label node
- **AND** it is square: as wide as it is tall, with no padding

### Requirement: Square

The button MUST be square, as wide as it is tall and with no padding, when `square` is true. When `square` is false it MUST keep its side padding, even with icons and no label.

#### Scenario: with square

- **WHEN** `square` is true with a label
- **THEN** it is square: as wide as it is tall, with no padding

#### Scenario: with square false and icon only

- **WHEN** `square` is false with an icon and no label
- **THEN** it is not square and keeps its side padding with icons

### Requirement: Block

The button MUST take the full width of its container when `block` is true.

#### Scenario: with block

- **WHEN** `block` is true
- **THEN** it is as wide as its container

### Requirement: Disabled

The button MUST be disabled when `disabled` is true, and MUST stay focusable while disabled when `focusableWhenDisabled` is also true.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** it is natively disabled (`disabled`, `data-disabled`)
- **AND** it is faded with a not-allowed cursor

#### Scenario: with focusableWhenDisabled

- **WHEN** `disabled` and `focusableWhenDisabled` are true
- **THEN** it is disabled but focusable (`aria-disabled="true"`, no `disabled`)

### Requirement: Type

The button MUST take its native type from `type`.

#### Scenario: with type submit

- **WHEN** `type` is `submit`
- **THEN** it submits its form (`type="submit"`)

### Requirement: Pending

The button MUST show a loading state while `pending` is true: a spinning loading icon in place of the icon, marked as busy, disabled but focusable.

#### Scenario: with pending

- **WHEN** `pending` is true
- **THEN** a spinning loading icon shows before the label
- **AND** it is marked as busy (`aria-busy="true"`, `data-pending`)
- **AND** it is disabled but focusable (`aria-disabled="true"`, `data-disabled`)
- **AND** it is faded with a wait cursor

#### Scenario: with pending and icon

- **WHEN** `pending` is true and `icon` is set
- **THEN** the loading icon shows in place of the icon

### Requirement: Slots

The button MUST render the `default`, `leading`, `trailing` and `loading` slots in place of the label, the icon, the trailing icon and the loading icon. A slot MUST win over the prop it replaces.

#### Scenario: with default slot (label prop is ignored)

- **WHEN** the default slot is given along with `label`
- **THEN** the slot content shows in place of the label text

#### Scenario: with default slot

- **WHEN** the default slot is given without `label`
- **THEN** the slot content shows in place of the label text

#### Scenario: with leading slot (icon prop is ignored)

- **WHEN** the leading slot is given along with `icon`
- **THEN** the slot content shows in place of the icon

#### Scenario: with leading slot

- **WHEN** the leading slot is given without `icon`
- **THEN** the slot content shows in place of the icon

#### Scenario: with trailing slot (trailingIcon prop is ignored)

- **WHEN** the trailing slot is given along with `trailingIcon`
- **THEN** the slot content shows in place of the trailing icon

#### Scenario: with trailing slot

- **WHEN** the trailing slot is given without `trailingIcon`
- **THEN** the slot content shows in place of the trailing icon

#### Scenario: with loading slot

- **WHEN** the loading slot is given while `pending` is true and `icon` is set
- **THEN** the slot content shows in place of the loading icon and the icon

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
