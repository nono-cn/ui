# Alert

## Purpose

A box that calls attention to a message: a title and a description with an optional icon, in the variants and colors of the theme, announced as soon as it appears, and optionally closable.

## Requirements

### Requirement: Common

Every alert MUST render as a full-width `div` announced as an alert, with a border, rounded corners and small text, laying out its icon, title, description and close control on a grid, and MUST mark itself as shown while open.

#### Scenario: every alert

- **WHEN** the alert renders, whatever its props
- **THEN** it is a full-width `div` with a border, rounded corners and padding, and small text (`w-full rounded-lg border px-4 py-3 text-sm`)
- **AND** it lays out its parts on a grid of three columns, the icon, the text and the close control, aligned to the top, with the title and description close together (`grid items-start gap-y-0.5`)
- **AND** it is announced as an alert (`role="alert"`) and marked as shown (`data-open`)
- **AND** it fades out when it closes (`transition-opacity duration-150 data-ending-style:opacity-0`)

### Requirement: Label

The alert MUST render `label` as its title, in the text column. An empty or missing `label` MUST render no title.

#### Scenario: with label

- **WHEN** `label` is `Heads up!`
- **THEN** a `div` in the text column shows Heads up!, on one line at most, at least an icon tall (`col-start-2 line-clamp-1 min-h-4`)
- **AND** it is medium weight and tight (`font-medium tracking-tight`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no title

### Requirement: Description

The alert MUST render `description` under the title, in the text column. An empty or missing `description` MUST render no description.

#### Scenario: with description

- **WHEN** `description` is `You can add components to your app using the CLI.`
- **THEN** a `div` in the text column shows it, in the text color at 80% (`col-start-2 text-current/80`)
- **AND** the paragraphs inside it have relaxed lines (`[&_p]:leading-relaxed`)

#### Scenario: with description empty

- **WHEN** `description` is empty or not given
- **THEN** there is no description

### Requirement: Icon

The alert MUST render `icon` in a box at its start and open a column for it. An empty or missing `icon` MUST render no box, and the icon column MUST take no room.

#### Scenario: with icon

- **WHEN** `icon` is `info`
- **THEN** the icon shows in a `span` at the start, an icon-sized box nudged down to the first line, that the icon fills (`flex size-4 translate-y-0.5 items-center justify-center [&>svg]:size-full`)
- **AND** the grid has an icon-wide first column, apart from the text (`grid-cols-[calc(var(--spacing)*4)_1fr_auto] gap-x-3`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given
- **THEN** there is no icon box, and the first column takes no room (`grid-cols-[0_1fr_auto]`)

### Requirement: Variant

The alert MUST style its border, background and text after `variant`: `solid`, `outline`, `plain`, `subtle` or `soft`, soft by default, and give its close button the same variant. An unknown variant MUST fall back to soft.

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

The alert MUST take its color from the token named by `color`, primary by default, and set it on its root as `--alert-color` (the fill `--<color>`), `--alert-color-foreground` (`--<color>-foreground`) and `--alert-color-text` (`--<color>-text`), and give its close button the same color. A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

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
- **THEN** it and its close button use `--custom`, `--custom-foreground` and `--custom-text`
- **AND** where the theme does not define `--custom`, they are primary

#### Scenario: with color not a token

- **WHEN** `color` is a CSS color, like `#db2777`
- **THEN** it and its close button are primary

### Requirement: Closable

The alert MUST render a close button in its last column when `closable` is true, false by default: an extra small, round, icon-only button with an x, in the alert's variant and color. `closeButton` MUST set the props of that button over those defaults, except its click, which always closes the alert.

#### Scenario: with closable

- **WHEN** `closable` is true
- **THEN** a `div` in the last column, spanning the title and description rows, holds the close control, pulled toward the top and end corner (`col-start-3 row-span-2 row-start-1 -my-1.5 ms-2 -me-2 flex items-center gap-2 self-start`)
- **AND** the close control is an extra small, round button with only an x icon (`h-7 w-7 p-0 text-xs rounded-full`)

#### Scenario: without closable

- **WHEN** `closable` is false or not given
- **THEN** there is no close button

#### Scenario: with closable and closeButton

- **WHEN** `closable` is true and `closeButton` sets a `Dismiss` label, a check icon, the outline variant and the small size
- **THEN** the close button is a small outline button with the check icon and Dismiss, still round (`h-8 rounded-full`)

### Requirement: Slots

The `icon`, `label` and `description` slots MUST render in place of their props, in the same node, and that node MUST render when either the slot or the prop is given; the icon slot MUST open the icon column too. The `close` slot MUST render in place of the close button, only when `closable` is true.

#### Scenario: with icon slot

- **WHEN** the icon slot is given, with or without `icon`
- **THEN** the slot content shows in the icon box, and the grid has the icon column

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the title

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without `description`
- **THEN** the slot content shows in the description

#### Scenario: with close slot

- **WHEN** the close slot is given and `closable` is true
- **THEN** the slot content shows in the last column, in place of the close button

### Requirement: Model

The alert MUST take `open` as its v-model, and start shown without it. It MUST emit `update:open` with the new value each time it shows or hides from inside: its close button, its close slot or its expose. While `open` is set, it MUST show or hide only as `open` says. Once hidden, it MUST render nothing.

#### Scenario: closing updates the model

- **WHEN** the user presses the close button
- **THEN** it emits `update:open` with false, and the alert is no longer rendered

#### Scenario: follows the model

- **WHEN** `open` is true and the user presses the close button, without the parent changing it
- **THEN** the alert stays shown
- **AND** when the parent sets `open` to false it is no longer rendered, and when it sets it back to true it shows again

### Requirement: Events

The alert MUST emit `close` each time it closes from inside, with why, `reason`, and the `event` behind it: `close-press` and the click from the close button or the close slot, `imperative` from its expose unless it passes another. It MUST NOT emit `close` when the parent sets `open` to false.

#### Scenario: the close button closes it

- **WHEN** the user presses the close button
- **THEN** it emits `close` once, with the `reason` `close-press` and the click event

#### Scenario: the parent closes it

- **WHEN** the parent sets `open` to false
- **THEN** the alert hides without emitting `close`

#### Scenario: a click listener of closeButton does not stop it

- **WHEN** `closeButton` has its own click listener and the user presses the close button
- **THEN** the alert closes and emits `close`

### Requirement: Slot props

The `close` slot MUST receive `close`, which closes the alert like the close button: it hides it and emits `close` with the `reason` `close-press`.

#### Scenario: the close slot closes it

- **WHEN** a control in the close slot calls `close`
- **THEN** the alert hides and emits `close` with the `reason` `close-press`

### Requirement: Expose

The alert MUST expose `open`, `close`, `setOpen` and `isOpen`. `open`, `close` and `setOpen` MUST take an optional cause, a `reason`, `imperative` by default, and the `event` behind it, and return false when nothing changes or the change is canceled. `isOpen` MUST return whether it is shown.

#### Scenario: expose closes and opens it

- **WHEN** `close` is called on a shown alert
- **THEN** it returns true, `isOpen` returns false, it emits `close` with the `reason` `imperative`, and the alert hides
- **AND** `open` on a shown alert returns false, and `setOpen(true)` on a hidden one shows it again

### Requirement: Focus

When the alert closes while focus is inside it, it MUST move focus to `finalFocus`: a CSS selector, an element, or a function that returns one. With `none` or without `finalFocus`, it MUST leave focus where the page puts it.

#### Scenario: focus moves to finalFocus

- **WHEN** `finalFocus` is a selector, an element or a function that returns a button after the alert, and the user presses the close button
- **THEN** focus is on that button

### Requirement: Announcements

The alert MUST be announced as soon as it appears (`role="alert"`). A `role` given to it MUST replace that one: `status` to announce it when the screen reader is idle, `none` to not announce it. The icon MUST be hidden from screen readers.

#### Scenario: announced as an alert

- **WHEN** the alert renders without a `role`
- **THEN** screen readers announce its content right away

### Requirement: Localization

The close button MUST be named by the `close` message of the locale given to `provideLocale`, even when `closeButton` gives it a label.

#### Scenario: names the close button in the locale of the app

- **WHEN** the locale's `close` message is `Close`, and `closeButton` gives the label `Dismiss`
- **THEN** the close button is named Close (`aria-label`)
