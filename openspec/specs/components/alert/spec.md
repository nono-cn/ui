# Alert

## Purpose

A box that tells the user something important, like a result or a warning, with a label, a description and a leading icon, in the variants and colors of the theme. It can have a button that closes it, and code can open, close and focus it through what it exposes.

## Requirements

### Requirement: Base

Every alert MUST render, while open, as `AlertRoot`, a full-width box with a border and rounded corners that lays out its icon, its text and its close button in a grid.

#### Scenario: every alert

- **WHEN** the alert is open, whatever its props
- **THEN** its root is `AlertRoot`, a `div`
- **AND** it is full width (`w-full`)
- **AND** it has a border and rounded corners (`rounded-lg border`)
- **AND** it has padding, wider at the sides (`px-4 py-3`)
- **AND** its text is small (`text-sm`)
- **AND** its content sits in a grid, aligned to the top (`grid items-start`)
- **AND** there is a small gap between its rows (`gap-y-0.5`)

### Requirement: Prop label

The alert MUST render `label` in the text column. An empty or missing `label` MUST render no label.

#### Scenario: with label

- **WHEN** `label` is `Heads up!`
- **THEN** the label is `AlertTitle`, a `div` that shows Heads up!
- **AND** it sits in the text column (`col-start-2`)
- **AND** it is medium weight with tight letter spacing (`font-medium tracking-tight`)
- **AND** it is cut to one line (`line-clamp-1`)
- **AND** it has a minimum height, for a slot content shorter than a line (`min-h-4`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no label
- **AND** the description takes its place, at the top

### Requirement: Prop description

The alert MUST render `description` in the text column, below the label. An empty or missing `description` MUST render no description.

#### Scenario: with description

- **WHEN** `description` is `Your report is up to date.`
- **THEN** the description is `AlertDescription`, a `div` that shows Your report is up to date.
- **AND** it sits in the text column, below the label (`col-start-2`)
- **AND** it is at 80% of the text color (`text-current/80`)
- **AND** a word too long for the column, like a URL, breaks instead of widening it (`min-w-0 break-words`)

#### Scenario: with description empty

- **WHEN** `description` is empty or not given
- **THEN** there is no description

### Requirement: Prop icon

The alert MUST render `icon` at its start, in a column of its own. Without an icon, that column MUST collapse, so the text starts at the padding.

#### Scenario: with icon

- **WHEN** `icon` is `info`
- **THEN** the info icon shows in a `span` before the text
- **AND** its columns are the icon, the text and the close button (`grid-cols-[calc(var(--spacing)*4)_1fr_auto]`)
- **AND** there is a gap between its columns (`gap-x-3`)
- **AND** the box of the icon is small (`size-4`)
- **AND** the icon is centered in the box (`flex items-center justify-center`)
- **AND** the icon fills the box (`[&>svg]:size-full`)
- **AND** the box is nudged down to line up with the label (`translate-y-0.5`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given
- **THEN** there is no icon
- **AND** its column collapses, with no gap (`grid-cols-[0_1fr_auto]`)

### Requirement: Prop variant

The alert MUST style its border, background and text after `variant`: `solid`, `outline`, `plain`, `subtle` or `soft`, soft by default, and give the same variant to its close button. An unknown variant MUST fall back to soft, also in the close button.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** it has no visible border (`border-transparent`)
- **AND** its background is the color (`bg-(--alert-color)`)
- **AND** its text is in the color's foreground (`text-(--alert-color-foreground)`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the text tone at 40% (`border-(--alert-color-text)/40`)
- **AND** it has no background (`bg-transparent`)
- **AND** its text is in the text tone (`text-(--alert-color-text)`)

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it has no background (`bg-transparent`)
- **AND** its text is in the text tone (`text-(--alert-color-text)`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the text tone at 20% (`border-(--alert-color-text)/20`)
- **AND** its background is the color at 10% (`bg-(--alert-color)/10`)
- **AND** its text is in the text tone (`text-(--alert-color-text)`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border (`border-transparent`)
- **AND** its background is the color at 10% (`bg-(--alert-color)/10`)
- **AND** its text is in the text tone (`text-(--alert-color-text)`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not given, or not a variant, like `ghost`
- **THEN** it looks like soft

#### Scenario: with variant and closable

- **WHEN** `variant` is any of its values and `closable` is true
- **THEN** the close button has the same variant, and soft with an unknown one

### Requirement: Prop color

The alert MUST take its color from the token named by `color`, primary by default, and set it on its root as `--alert-color` (the fill `--<color>`), `--alert-color-foreground` (`--<color>-foreground`) and `--alert-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; an empty value or one that is not a token name, like a CSS color, MUST fall back to primary. Its close button MUST take the same `color`.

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

- **WHEN** `color` is not given, empty, or is not a token of the theme, like `missing` or `#db2777`
- **THEN** it looks like primary

#### Scenario: with color and closable

- **WHEN** `color` is `error` and `closable` is true
- **THEN** the close button is in the error color

### Requirement: Prop closable

The alert MUST render a close box in its last column only while `closable` is true, false by default. The box MUST hold the close button: `AlertClose`, rendered as an extra small, round Button with the x icon, named with the `close` text of the locale. The button MUST take the props in `closeButton` over its own, and a `label` in them MUST name it in place of that text.

#### Scenario: with closable

- **WHEN** `closable` is true
- **THEN** the close box is a `span` inside `AlertAction`, a `div`
- **AND** the close button is `AlertClose`, inside that box
- **AND** it is an extra small, round Button with only the x icon (size `xs`, `rounded-full`)
- **AND** it is named with the locale's `close` text (`aria-label`)
- **AND** `AlertAction` sits after the text, at the top (`col-start-3 row-start-1`)
- **AND** it spans the rows of the label and the description, so a taller close button does not push them apart (`row-span-2`)
- **AND** it is set apart from the text (`ms-2`)
- **AND** it reaches into the padding around it (`-me-2 -my-1.5`)

#### Scenario: without closable

- **WHEN** `closable` is false or not given
- **THEN** there is no close box
- **AND** `AlertAction` is empty and takes no space (`empty:hidden`)

#### Scenario: with closable and closeButton

- **WHEN** `closable` is true and `closeButton` is `{ icon: 'check', variant: 'solid', color: 'neutral', size: 'sm' }`
- **THEN** the close button takes those props over its own: it has the check icon, and is solid, neutral and small

#### Scenario: with closable and closeButton label

- **WHEN** `closable` is true and `closeButton` is `{ label: 'Dismiss' }`
- **THEN** the close button is named Dismiss, not with the locale's `close` text

### Requirement: Prop defaultOpen

`defaultOpen` MUST be passed to `AlertRoot`.

#### Scenario: with defaultOpen

- **WHEN** `defaultOpen` is true
- **THEN** `AlertRoot` receives it

### Requirement: Prop finalFocus

`finalFocus` MUST be passed to `AlertRoot`.

#### Scenario: with finalFocus

- **WHEN** `finalFocus` is `#target`
- **THEN** `AlertRoot` receives it

### Requirement: Emit openChange

The alert MUST emit `openChange` when `AlertRoot` does, with the same values.

#### Scenario: openChange

- **WHEN** `AlertRoot` emits `openChange`
- **THEN** the alert emits it once, with the same values

### Requirement: Slot icon

The `icon` slot MUST render in the icon's box, in place of `icon`. The box MUST render when either is given.

#### Scenario: with icon slot

- **WHEN** the icon slot is given, with or without `icon`
- **THEN** the slot content shows in the icon's box, in place of the icon
- **AND** its columns are the ones it has with `icon`

### Requirement: Slot label

The `label` slot MUST render in the label, in place of `label`. The label MUST render when either is given.

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the label, in place of its text

### Requirement: Slot description

The `description` slot MUST render in the description, in place of `description`. The description MUST render when either is given.

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without `description`
- **THEN** the slot content shows in the description, in place of its text

### Requirement: Slot close

The `close` slot MUST render in the close box, in place of the close button, only while `closable` is true. Its first element MUST be the `AlertClose`, and the rest of the slot MUST NOT render.

#### Scenario: with close slot

- **WHEN** the close slot is given and `closable` is true
- **THEN** only its first element shows in the close box, in place of the close button
- **AND** the close box is as big as that element, with no space around it (`flex`)
- **AND** pressing it closes the alert

#### Scenario: with close slot without closable

- **WHEN** the close slot is given and `closable` is false or not given
- **THEN** the slot does not render

### Requirement: Expose open, close, toggle and focus

The alert MUST expose `open(cause?)`, `close(cause?)`, `toggle(cause?)` and `focus()`, the ones of its anatomy, and `open`, `close` and `toggle` MUST return what those return.

#### Scenario: the methods of the anatomy

- **WHEN** any of them is called
- **THEN** it calls the one of the anatomy, with the same cause
- **AND** `open`, `close` and `toggle` return what it returns
