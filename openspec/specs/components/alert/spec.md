# Alert

## Purpose

A box that communicates important information, a status or an action, with a label, a description and a leading icon, in the variants and colors of the theme, that the user can close.

## Requirements

### Requirement: Common

Every alert MUST render as a full-width box announced as an alert, laid out as a grid of three columns: the icon, the text, with the label above the description, and the close button. It MUST fade out when it closes.

#### Scenario: every alert

- **WHEN** the alert renders, whatever its props
- **THEN** it is announced as an alert (`role="alert"`)
- **AND** it is a full-width box with a border and rounded corners (`w-full border rounded-lg px-4 py-3`)
- **AND** its text is small (`text-sm`)
- **AND** its content sits in a grid aligned to the top, with a small gap between the label and the description (`grid items-start gap-y-0.5`)
- **AND** it is marked as open (`data-open`)
- **AND** it fades out when it closes (`transition-opacity duration-150`, `opacity-0` while `data-ending-style`)

### Requirement: Label

The alert MUST render `label` as its title, in the text column, on one line. An empty or missing `label` MUST render no title.

#### Scenario: with label

- **WHEN** `label` is `Heads up!`
- **THEN** the title shows Heads up! in the text column (`col-start-2`)
- **AND** it is medium weight with tight letter spacing (`font-medium tracking-tight`)
- **AND** it is cut to one line, and keeps at least the height of a line (`line-clamp-1 min-h-4`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no title

### Requirement: Description

The alert MUST render `description` in the text column, below the label, softer than the label. An empty or missing `description` MUST render no description.

#### Scenario: with description

- **WHEN** `description` is set
- **THEN** the description shows it in the text column (`col-start-2`), below the label
- **AND** it is at 80% of the text color (`text-current/80`)
- **AND** its paragraphs have relaxed line height (`[&_p]:leading-relaxed`)

#### Scenario: with description empty

- **WHEN** `description` is empty or not given
- **THEN** there is no description

### Requirement: Icon

The alert MUST render `icon` at the start, in a column of its own next to the text. Without an icon, the column MUST collapse so the text starts at the padding.

#### Scenario: with icon

- **WHEN** `icon` is `info`
- **THEN** the columns are the icon, the text and the close button, with a gap between them (`grid-cols-[calc(var(--spacing)*4)_1fr_auto] gap-x-3`)
- **AND** the info icon shows at the start, centered in a box nudged down to line up with the label (`flex size-4 translate-y-0.5 items-center justify-center`), filling it (`[&>svg]:size-full`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given
- **THEN** there is no icon, and its column collapses (`grid-cols-[0_1fr_auto]`)

### Requirement: Variant

The alert MUST style its border, background and text after `variant`: `solid`, `outline`, `plain`, `subtle` or `soft`, soft by default, and give the same variant to its close button. An unknown variant MUST fall back to soft, for the alert and its close button.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it is filled with the color, with its text in the color's foreground (`bg-(--alert-color) text-(--alert-color-foreground)`)
- **AND** its close button is solid

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the text tone at 40% (`border-(--alert-color-text)/40`)
- **AND** it has no background, with its text in the text tone (`bg-transparent text-(--alert-color-text)`)
- **AND** its close button is outline

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it has no background, with its text in the text tone (`bg-transparent text-(--alert-color-text)`)
- **AND** its close button is plain

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the text tone at 20% (`border-(--alert-color-text)/20`)
- **AND** its background is the color at 10%, with its text in the text tone (`bg-(--alert-color)/10 text-(--alert-color-text)`)
- **AND** its close button is subtle

#### Scenario: with variant soft

- **WHEN** `variant` is `soft` or not given
- **THEN** it has no visible border (`border-transparent`)
- **AND** its background is the color at 10%, with its text in the text tone (`bg-(--alert-color)/10 text-(--alert-color-text)`)
- **AND** its close button is soft

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like soft, and so does its close button

### Requirement: Color

The alert MUST take its color from the token named by `color`, primary by default, and set it on its root as `--alert-color` (the fill `--<color>`), `--alert-color-foreground` (`--<color>-foreground`) and `--alert-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary. Its close button MUST take the same `color`.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** `--alert-color`, `--alert-color-foreground` and `--alert-color-text` are `--primary`, `--primary-foreground` and `--primary-text`
- **AND** its close button is primary

#### Scenario: with color neutral

- **WHEN** `color` is `neutral`
- **THEN** it and its close button use the `--neutral` tokens

#### Scenario: with color info

- **WHEN** `color` is `info`
- **THEN** it and its close button use the `--info` tokens

#### Scenario: with color success

- **WHEN** `color` is `success`
- **THEN** it and its close button use the `--success` tokens

#### Scenario: with color warning

- **WHEN** `color` is `warning`
- **THEN** it and its close button use the `--warning` tokens

#### Scenario: with color error

- **WHEN** `color` is `error`
- **THEN** it and its close button use the `--error` tokens

#### Scenario: with color custom token

- **WHEN** `color` names a token of the user's own, like `custom`
- **THEN** it uses `--custom`, `--custom-foreground` and `--custom-text`
- **AND** where the theme does not define `--custom`, it is primary

#### Scenario: with color not a token

- **WHEN** `color` is a CSS color, like `#db2777`
- **THEN** it is primary

### Requirement: Closable

The alert MUST render a close button in its last column only when `closable` is true, false by default: a round, extra small, icon-only button with the x icon, in the alert's variant and color. `closeButton` MUST set the button's props over those defaults, except its click, which MUST always close the alert.

#### Scenario: with closable

- **WHEN** `closable` is true
- **THEN** a close button shows in the last column, at the top, spanning the label and description rows (`col-start-3 row-span-2 row-start-1 self-start`)
- **AND** it sits a little away from the text, and reaches into the end padding and past the top and bottom of its rows (`ms-2 -me-2 -my-1.5`)
- **AND** it is a round, extra small button with the x icon (`rounded-full`, size `xs`), in the variant and color of the alert
- **AND** it is named Close (`aria-label="Close"`)

#### Scenario: without closable

- **WHEN** `closable` is false or not given
- **THEN** there is no close button

#### Scenario: with closable and closeButton

- **WHEN** `closable` is true and `closeButton` sets `variant` to `solid`
- **THEN** the close button is solid while the alert keeps its own variant

#### Scenario: with closable and closeButton onClick

- **WHEN** `closable` is true and `closeButton` has an `onClick`
- **THEN** pressing the close button closes the alert, and that `onClick` is not called

### Requirement: Slots

The `icon`, `label` and `description` slots MUST render in place of their props, and their node MUST render when either the slot or the prop is given. The `close` slot MUST render in place of the close button, in the last column, only while `closable` is true.

#### Scenario: with icon slot

- **WHEN** the icon slot is given, with or without `icon`
- **THEN** the slot content shows at the start, in the icon's box, in place of the icon

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the title, in place of the label

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without `description`
- **THEN** the slot content shows in the description, in place of its text

#### Scenario: with close slot

- **WHEN** the close slot is given and `closable` is true
- **THEN** the slot content shows in the last column, in place of the close button

#### Scenario: with close slot without closable

- **WHEN** the close slot is given and `closable` is false
- **THEN** nothing shows in the last column

### Requirement: Model

The alert MUST take `open` as its v-model, true by default: it MUST render while `open` is true and render nothing while it is false. It MUST emit `update:open` each time it opens or closes from inside, and follow `open` when the parent changes it.

#### Scenario: open by default

- **WHEN** `open` is not given
- **THEN** the alert renders

#### Scenario: closed by the model

- **WHEN** `open` is false
- **THEN** nothing renders

#### Scenario: closing updates the model

- **WHEN** the user presses the close button
- **THEN** it emits `update:open` with false

#### Scenario: opening from the expose updates the model

- **WHEN** `open` of its expose is called on a closed alert
- **THEN** it emits `update:open` with true

#### Scenario: the parent closes it

- **WHEN** the parent sets `open` to false
- **THEN** the alert fades out and is removed

### Requirement: Events

The alert MUST emit `close` once each time it closes from inside: the close button, the close slot, or `close` and `setOpen(false)` of its expose. It MUST emit it with why it closed, `reason`, and the event behind it, `event`: `close-press` from the close button, with its click, and from the close slot, with the event its `close` is given, and from the expose the cause it was given, `imperative` and no event by default. It MUST NOT emit `close` when the parent sets `open` to false.

#### Scenario: the close button closes it

- **WHEN** the user presses the close button
- **THEN** the alert fades out and is removed
- **AND** it emits `close` once, with `reason` `close-press` and the click as `event`

#### Scenario: the expose closes it

- **WHEN** `close` of its expose is called without a cause
- **THEN** it emits `close` with `reason` `imperative` and no `event`

#### Scenario: the expose passes its cause

- **WHEN** `close` of its expose is called with `reason` `close-press` and an event
- **THEN** it emits `close` with that `reason` and that `event`

#### Scenario: the parent closing emits nothing

- **WHEN** the parent sets `open` to false
- **THEN** it does not emit `close`

### Requirement: Slot props

The `close` slot MUST receive `close`, which closes the alert like the close button.

#### Scenario: the close slot closes it

- **WHEN** the close slot calls `close`
- **THEN** the alert fades out and is removed
- **AND** it emits `close` once

### Requirement: Expose

The alert MUST expose `open`, `close`, `setOpen` and `isOpen`. `open`, `close` and `setOpen` MUST take an optional cause, a `reason` and the `event` behind it, and return whether the state changed: false when it was already in that state.

#### Scenario: expose closes and opens it

- **WHEN** `close` is called on an open alert
- **THEN** it returns true, the alert is removed, `isOpen` returns false, and it emits `close`
- **AND** when `open` is called, it returns true, the alert shows again and `isOpen` returns true

#### Scenario: expose does nothing when unchanged

- **WHEN** `setOpen(true)` is called on an open alert
- **THEN** it returns false, and nothing is emitted

### Requirement: Focus

When the alert closes while focus is inside it, it MUST move focus to `finalFocus`: the element a CSS selector matches, an element, or the element a function returns. With `finalFocus` not set or `none`, focus MUST fall to the page. Focus outside the alert MUST NOT move.

#### Scenario: focus goes to a selector

- **WHEN** `finalFocus` is `#target` and the user closes the alert from the keyboard
- **THEN** focus is on `#target`

#### Scenario: focus goes to an element

- **WHEN** `finalFocus` is an element and the user closes the alert from the keyboard
- **THEN** focus is on that element

#### Scenario: focus goes to a function's element

- **WHEN** `finalFocus` is a function that returns an element and the user closes the alert from the keyboard
- **THEN** focus is on that element

#### Scenario: focus falls to the page

- **WHEN** `finalFocus` is not set or `none`, and the user closes the alert from the keyboard
- **THEN** focus is on the page body

#### Scenario: focus outside stays

- **WHEN** focus is outside the alert and it closes
- **THEN** focus does not move

### Requirement: Localization

The alert MUST name its close button with the `close` message of the current locale, unless `closeButton` sets its `aria-label`.

#### Scenario: close button is named from the locale

- **WHEN** the close button shows under a locale whose `close` message is Cerrar
- **THEN** it is named Cerrar (`aria-label="Cerrar"`)

### Requirement: Anatomy

The alert anatomy MUST have four parts, the root, title, description and action, each rendered as a `div`. The root MUST be announced as an alert (`role="alert"`) unless it is given another `role`, which it MUST take as is. It MUST hold whether it is open, open by default, and keep the root present while it is open or exiting, marked `data-open` or `data-closed`. Its api MUST open and close it, report the reason of each change, `imperative` by default, and do nothing when the state does not change.

#### Scenario: root is an alert by default

- **WHEN** the anatomy renders its root without a `role`
- **THEN** it has `role="alert"`

#### Scenario: root takes the role it is given

- **WHEN** the root is given `role="status"`
- **THEN** it has `role="status"`

#### Scenario: root is open by default

- **WHEN** the anatomy is created without `open` or `defaultOpen`
- **THEN** it is open, and the root is present and marked `data-open`

#### Scenario: starts closed with defaultOpen false

- **WHEN** the `defaultOpen` option is false
- **THEN** it is closed, and the root is not present

#### Scenario: root stays while it exits

- **WHEN** it closes
- **THEN** the root is still present while it exits, marked `data-closed`, and is removed when its exit animation ends

#### Scenario: a close is imperative by default

- **WHEN** `close` is called without a reason
- **THEN** it returns true, it is closed, and `onOpenChange` receives false with the reason `imperative`

#### Scenario: a close reports its reason

- **WHEN** `close` is called with the reason `close-press`
- **THEN** `onOpenChange` receives false with the reason `close-press`

#### Scenario: an unchanged state does nothing

- **WHEN** `open` is called on an open alert
- **THEN** it returns false, and `onOpenChange` is not called

#### Scenario: an outside open is not a change

- **WHEN** the `open` option changes from outside
- **THEN** the state follows it, and `onOpenChange` is not called
