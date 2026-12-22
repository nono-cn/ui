# Marker

## Purpose

An inline note in a conversation or log: a muted label with an optional icon before it, as a plain row, a bordered row or a labeled separator, that can show a step running.

## Requirements

### Requirement: Base

Every marker MUST render as a row of its icon and label aligned to the top, with small muted text and slightly rounded corners.

#### Scenario: every marker

- **WHEN** the marker renders, whatever its props
- **THEN** its icon and label sit in a row aligned to the top, with a small gap, and it can shrink below its content (`flex min-w-0 items-start gap-2`)
- **AND** it has slightly rounded corners and no outline (`rounded-sm outline-none`)
- **AND** its text is small and muted (`text-sm text-muted-foreground`)
- **AND** its text color and ring change with a transition (`transition-[color,box-shadow]`)

### Requirement: Prop label

The marker MUST render `label` after its leading box. An empty or missing `label` MUST render no label.

#### Scenario: with label

- **WHEN** `label` is `Marker`
- **THEN** the label is a span that shows Marker
- **AND** long words break to fit its width (`min-w-0 break-words`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no label

### Requirement: Prop icon

The marker MUST render `icon` before the label, in a leading box hidden from screen readers. Without `icon`, there MUST be no leading box.

#### Scenario: with icon

- **WHEN** `icon` is `check`
- **THEN** the check icon shows before the label, in a span, a centered box one line tall that does not shrink (`inline-flex h-5 shrink-0 items-center justify-center`)
- **AND** the icon is small (`size-4`)
- **AND** the leading box is hidden from screen readers (`aria-hidden="true"`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given
- **THEN** there is no leading box

### Requirement: Prop variant

The marker MUST set its width, the alignment of its text and its lines after `variant`: `plain`, `border` or `separator`, plain by default. An unknown variant MUST fall back to plain.

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it is as wide as its content, up to its container (`w-fit max-w-full`)
- **AND** its text starts at the start (`text-start`)
- **AND** it has no lines

#### Scenario: with variant border

- **WHEN** `variant` is `border`
- **THEN** it fills the width (`w-full`)
- **AND** its text starts at the start (`text-start`)
- **AND** it has a line under it, with space above that line (`border-b border-border pb-2.5`)

#### Scenario: with variant separator

- **WHEN** `variant` is `separator`
- **THEN** it fills the width (`w-full`)
- **AND** its content and text are centered (`justify-center text-center`)
- **AND** a line on each side of its content, centered on it, fills the space left (`before:h-px before:min-w-4 before:flex-1 before:self-center before:bg-border` and the same with `after:`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not given, or not a variant, like `ghost`
- **THEN** it looks like plain

### Requirement: Prop loading

While `loading` is true, the marker MUST show `loadingIcon`, spinner by default, spinning in the leading box in place of the icon, make its label shimmer and be announced as a status, whatever role is passed to it. `loading` is false by default.

#### Scenario: with loading

- **WHEN** `loading` is true, with or without `icon`
- **THEN** the spinner icon shows in the leading box, in place of the icon, small and spinning (`size-4 animate-spin`)
- **AND** the label shimmers (`shimmer`)
- **AND** it is announced as a status (`role="status"`)

#### Scenario: with loading and loadingIcon

- **WHEN** `loading` is true and `loadingIcon` is `search`
- **THEN** the search icon shows in the leading box, in place of the spinner

#### Scenario: with loading and a role

- **WHEN** `loading` is true and a `role` like `note` is passed to it
- **THEN** it is still announced as a status (`role="status"`)

#### Scenario: without loading

- **WHEN** `loading` is false or not given
- **THEN** there is no loading icon
- **AND** the label does not shimmer
- **AND** it has no role

### Requirement: Prop as

The marker MUST render its root as the element or component named by `as`, native or your own, a div by default. Where the root can be pressed, a link with an `href` or an enabled button, it MUST show it.

#### Scenario: with as

- **WHEN** `as` names an element, like `div`, `li` or `button`, or a component
- **THEN** the root is that element or component, with the icon and label inside it

#### Scenario: without as

- **WHEN** `as` is not given
- **THEN** the root is a div

#### Scenario: with a pressable root

- **WHEN** `as` is `button`, or `a` with an `href`
- **THEN** it shows a pointer, and its text turns to the foreground on hover and press (`pressable:cursor-pointer pressable:hover:text-foreground pressable:active:text-foreground`)
- **AND** focused from the keyboard, its text turns to the foreground with a neutral ring at 30% (`focus-visible:text-foreground focus-visible:ring-[3px] focus-visible:ring-neutral/30`)

#### Scenario: with a root that cannot be pressed

- **WHEN** `as` is `li`, `a` without an `href`, or a disabled `button`
- **THEN** it shows no pointer

### Requirement: Slot label

The `label` slot MUST render in place of the label text, and its node MUST render when either the slot or `label` is given.

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the label, in place of its text

### Requirement: Slot icon

The `icon` slot MUST render in place of the icon, and the leading box MUST render when either the slot or `icon` is given. While loading, the loading icon MUST show in its place.

#### Scenario: with icon slot

- **WHEN** the icon slot is given, with or without `icon`
- **THEN** the slot content shows in the leading box, in place of the icon

#### Scenario: with icon slot and loading

- **WHEN** the icon slot is given and `loading` is true
- **THEN** the loading icon shows in the leading box, not the slot content

### Requirement: Slot loading

The `loading` slot MUST render in place of the loading icon while `loading` is true, and never while it is false.

#### Scenario: with loading slot

- **WHEN** the loading slot is given and `loading` is true
- **THEN** the slot content shows in the leading box, in place of the loading icon

#### Scenario: with loading slot without loading

- **WHEN** the loading slot is given and `loading` is false
- **THEN** the slot content does not show
