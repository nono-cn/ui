# Alert

## Purpose

A box that communicates important information, a status or an action, with a label, a description and a leading icon, in the variants and colors of the theme, that the user can close.

## Requirements

### Requirement: Common

Every alert MUST render as a full-width box announced as an alert, with its content laid out in three columns: the icon, the text, with the label above the description, and the close button. It MUST fade out when it closes.

#### Scenario: every alert

- **WHEN** the alert renders, whatever its props
- **THEN** it is announced as an alert (`role="alert"`)
- **AND** it is full width, with a 1px border, corners rounded to the theme radius (`--radius`, 8px by default), 16px of padding on the sides and 12px on top and bottom
- **AND** its text is 14px
- **AND** its content sits in three columns, the icon, the text and the close button, aligned to the top, with 2px between the label and the description
- **AND** it is marked as open (`data-open`)
- **AND** it fades out over 150ms when it closes (`data-ending-style`)

### Requirement: Label

The alert MUST render `label` as its title, on one line. An empty `label` MUST render no title.

#### Scenario: with label

- **WHEN** `label` is `Heads up!`
- **THEN** the title shows Heads up!, in medium weight with tight letter spacing
- **AND** it is cut to one line, and at least 16px tall

#### Scenario: with label empty

- **WHEN** `label` is empty
- **THEN** there is no title

### Requirement: Description

The alert MUST render `description` below the label, softer than the label. An empty `description` MUST render no description.

#### Scenario: with description

- **WHEN** `description` is set
- **THEN** the description shows it below the label, at 80% of the text color
- **AND** its paragraphs have relaxed line height

#### Scenario: with description empty

- **WHEN** `description` is empty
- **THEN** there is no description

### Requirement: Icon

The alert MUST render `icon` at the start, in a 16px column next to the text. Without an icon, the column MUST collapse so the text starts at the padding.

#### Scenario: with icon

- **WHEN** `icon` is `info`
- **THEN** the info icon shows at the start, 16px, nudged 2px down to line up with the label
- **AND** the text sits 12px away from it

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given
- **THEN** there is no icon, and the text starts at the padding

### Requirement: Variant

The alert MUST style its border, background and text after `variant`: `solid`, `outline`, `plain`, `subtle` or `soft`, soft by default, and give the same variant to its close button. An unknown variant MUST fall back to soft.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** it has no visible border
- **AND** it is filled with the color, with its text in the color's foreground
- **AND** its close button is solid

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the text tone at 40%
- **AND** it has no background, with its text in the text tone
- **AND** its close button is outline

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border
- **AND** it has no background, with its text in the text tone
- **AND** its close button is plain

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the text tone at 20%
- **AND** its background is the color at 10%, with its text in the text tone
- **AND** its close button is subtle

#### Scenario: with variant soft

- **WHEN** `variant` is `soft` or not given
- **THEN** it has no visible border
- **AND** its background is the color at 10%, with its text in the text tone
- **AND** its close button is soft

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like soft, and so does its close button

### Requirement: Color

The alert MUST take its color from the theme token named by `color`, primary by default: the color `--<color>`, its foreground `--<color>-foreground` for text over the color, and its text tone `--<color>-text` for text on the page, through `--alert-color`, `--alert-color-foreground` and `--alert-color-text`. Its close button MUST take the same color. A value that is not a token name MUST fall back to primary, and so MUST a token the theme does not define.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** it and its close button use the `--primary` token

#### Scenario: with color neutral

- **WHEN** `color` is `neutral`
- **THEN** it and its close button use the `--neutral` token

#### Scenario: with color info

- **WHEN** `color` is `info`
- **THEN** it and its close button use the `--info` token

#### Scenario: with color success

- **WHEN** `color` is `success`
- **THEN** it and its close button use the `--success` token

#### Scenario: with color warning

- **WHEN** `color` is `warning`
- **THEN** it and its close button use the `--warning` token

#### Scenario: with color error

- **WHEN** `color` is `error`
- **THEN** it and its close button use the `--error` token

#### Scenario: with color custom token

- **WHEN** `color` names a token of the user's own, like `custom`
- **THEN** it and its close button use `--custom`, `--custom-foreground` and `--custom-text`
- **AND** they are primary where `--custom` is not defined

#### Scenario: with color not a token

- **WHEN** `color` is a CSS color, like `#db2777`
- **THEN** it and its close button are primary

### Requirement: Closable

The alert MUST render a close button at the end only when `closable` is true, false by default: a round, 28px, icon-only button with the x icon, in the alert's variant and color. `closeButton` MUST set the button's props over those defaults.

#### Scenario: with closable

- **WHEN** `closable` is true
- **THEN** a close button shows in the last column, at the top, spanning the label and description rows
- **AND** it sits 8px from the text, and reaches 8px into the end padding and 6px past the top and bottom of its rows
- **AND** it is round, 28px, with the x icon, in the variant and color of the alert
- **AND** it is named Close (`aria-label="Close"`)

#### Scenario: without closable

- **WHEN** `closable` is false or not given
- **THEN** there is no close button

#### Scenario: with closable and closeButton

- **WHEN** `closable` is true and `closeButton` sets `variant` to `solid`
- **THEN** the close button is solid while the alert keeps its own variant

### Requirement: Open

The alert MUST render while `open` is true, true by default, and render nothing while it is false.

#### Scenario: with open false

- **WHEN** `open` is false
- **THEN** nothing renders

### Requirement: Slots

The alert MUST render the `icon`, `label` and `description` slots in place of their props, and render their area when either the slot or the prop is given. It MUST render the `close` slot in place of the close button, only while `closable` is true.

#### Scenario: with icon slot (icon prop is ignored)

- **WHEN** the icon slot is given along with `icon`
- **THEN** the slot content shows at the start, in place of the icon

#### Scenario: with icon slot

- **WHEN** the icon slot is given without `icon`
- **THEN** the slot content shows at the start, in place of the icon

#### Scenario: with label slot (label prop is ignored)

- **WHEN** the label slot is given along with `label`
- **THEN** the slot content shows in the title, in place of the label

#### Scenario: with label slot

- **WHEN** the label slot is given without `label`
- **THEN** the slot content shows in the title, in place of the label

#### Scenario: with description slot (description prop is ignored)

- **WHEN** the description slot is given along with `description`
- **THEN** the slot content shows in the description, in place of the text

#### Scenario: with description slot

- **WHEN** the description slot is given without `description`
- **THEN** the slot content shows in the description, in place of the text

#### Scenario: with close slot

- **WHEN** the close slot is given and `closable` is true
- **THEN** the slot content shows in the last column, in place of the close button

### Requirement: Model

The alert MUST emit `update:open` with false when the user closes it, and follow `open` when the parent changes it.

#### Scenario: closing updates the model

- **WHEN** the user presses the close button
- **THEN** it emits `update:open` with false

#### Scenario: the parent closes it

- **WHEN** the parent sets `open` to false
- **THEN** the alert fades out and is removed

### Requirement: Events

The alert MUST emit `close` once each time it closes from the close button, the close slot or `close` of its expose, and MUST NOT emit it when the parent sets `open` to false. A `closeButton` with its own `onClick` MUST still close it.

#### Scenario: the close button closes it

- **WHEN** the user presses the close button
- **THEN** the alert fades out and is removed
- **AND** it emits `close` once

#### Scenario: the parent closing emits nothing

- **WHEN** the parent sets `open` to false
- **THEN** it does not emit `close`

#### Scenario: closeButton onClick keeps closing

- **WHEN** `closeButton` has an `onClick` and the user presses the close button
- **THEN** the alert is removed

### Requirement: Slot props

The `close` slot MUST receive `close`, which closes the alert and emits `close`.

#### Scenario: the close slot closes it

- **WHEN** the close slot calls `close`
- **THEN** the alert is removed
- **AND** it emits `close` once

### Requirement: Expose

The alert MUST expose `open`, `close`, `setOpen` and `isOpen`. `open`, `close` and `setOpen` MUST return whether the state changed, and return false when it was already in that state.

#### Scenario: expose closes and opens it

- **WHEN** `close` is called
- **THEN** it returns true, the alert is removed, `isOpen` returns false, and it emits `close`
- **AND** when `open` is called, it returns true, the alert shows again and `isOpen` returns true

#### Scenario: expose does nothing when unchanged

- **WHEN** `setOpen(true)` is called on an open alert
- **THEN** it returns false

### Requirement: Focus

When the alert closes while focus is inside it, it MUST move focus to `finalFocus`: the element a CSS selector matches, an element, or the element a function returns. Without `finalFocus`, focus MUST fall back to the page. Focus outside the alert MUST NOT move.

#### Scenario: focus goes to a selector

- **WHEN** `finalFocus` is `#target` and the user closes the alert from the keyboard
- **THEN** focus is on `#target`

#### Scenario: focus goes to an element

- **WHEN** `finalFocus` is an element and the user closes the alert from the keyboard
- **THEN** focus is on that element

#### Scenario: focus goes to a function's element

- **WHEN** `finalFocus` is a function that returns an element and the user closes the alert from the keyboard
- **THEN** focus is on that element

#### Scenario: focus falls to the page without finalFocus

- **WHEN** `finalFocus` is not set and the user closes the alert from the keyboard
- **THEN** focus is on the page body

#### Scenario: focus outside stays

- **WHEN** focus is outside the alert and it closes
- **THEN** focus does not move

### Requirement: Localization

The alert MUST name its close button with the `close` message of the current locale.

#### Scenario: close button is named from the locale

- **WHEN** the close button shows under a locale whose `close` message is Cerrar
- **THEN** it is named Cerrar (`aria-label="Cerrar"`)

### Requirement: Anatomy

The alert anatomy MUST have four parts, the root, title, description and action, each rendered as a `div`. It MUST hold whether it is open, open by default, and keep the root present while it is open or exiting, marked `data-open` or `data-closed`. Its api MUST open and close it, report the reason of each change, `imperative` by default, and do nothing when the state does not change.

#### Scenario: root is open by default

- **WHEN** the anatomy is created without `open` or `defaultOpen`
- **THEN** it is open, and the root is present and marked `data-open`

#### Scenario: starts closed with defaultOpen false

- **WHEN** the `defaultOpen` option is false
- **THEN** it is closed, and the root is not present

#### Scenario: root stays while it exits

- **WHEN** it closes
- **THEN** the root is still present while it exits, marked `data-closed`

#### Scenario: a close is imperative by default

- **WHEN** `close` is called without a reason
- **THEN** it returns true, it is closed, and `onOpenChange` receives false with the reason `imperative`

#### Scenario: a close reports its reason

- **WHEN** `close` is called with the reason `close-press`
- **THEN** `onOpenChange` receives false with the reason `close-press`

#### Scenario: an unchanged state does nothing

- **WHEN** `open` is called on an open alert
- **THEN** it returns false, and `onOpenChange` is not called
