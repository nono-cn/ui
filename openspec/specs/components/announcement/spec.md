# Announcement

## Purpose

One line of news, like a release or a maintenance window, with a badge that names its kind. It sits above a headline or at the top of a page, and can be a link or a button as a whole.

## Requirements

### Requirement: Base

Every announcement MUST render as a neutral box in a line of text, as wide as its content and never wider than its container, with its badge, label and trailing content in a row.

#### Scenario: every announcement

- **WHEN** the announcement renders, whatever its props
- **THEN** its root is `AnnouncementRoot`
- **AND** it sits in a line of text (`inline-flex`)
- **AND** it is as wide as its content (`w-fit`)
- **AND** it is never wider than its container (`max-w-full`)
- **AND** its nodes sit in a row, centered vertically (`items-center`)
- **AND** it has a border and fully rounded corners (`rounded-full border border-border`)
- **AND** it has the page background and text (`bg-background text-foreground`)
- **AND** its text is aligned to the start (`text-start`)

### Requirement: Prop label

The announcement MUST render `label` as its title, on one line that ends in an ellipsis when it does not fit. Without `label` or the default slot, there MUST be no label.

#### Scenario: with label

- **WHEN** `label` is `Dark mode is here`
- **THEN** the label is `AnnouncementTitle`, a `span` that shows Dark mode is here
- **AND** its text is semibold (`font-semibold`)

#### Scenario: with label that does not fit

- **WHEN** `label` is longer than the space the container leaves
- **THEN** the label stays on one line and ends in an ellipsis (`min-w-0 truncate`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no label

### Requirement: Prop badge

The announcement MUST render `badge` as the text of a badge before the label, as tall as it. Without `badge`, `icon` or the leading slot, there MUST be no badge.

#### Scenario: with badge

- **WHEN** `badge` is `Release` and `label` is given
- **THEN** the badge is `AnnouncementBadge`, a `span` before the label that shows Release
- **AND** it has a border and fully rounded corners (`rounded-full border`)
- **AND** its icon and text sit in a row, centered vertically (`flex items-center`)
- **AND** its text is medium weight and on one line (`font-medium whitespace-nowrap`)
- **AND** it is as tall as the label (`self-stretch`)

#### Scenario: with badge empty

- **WHEN** `badge` is empty or not given, without `icon` or the leading slot
- **THEN** there is no badge

### Requirement: Prop icon

The announcement MUST render `icon` in the badge, before its text. The badge MUST render when either `icon` or `badge` is given.

#### Scenario: with icon

- **WHEN** `icon` is `heart` and `badge` is `Release`
- **THEN** the heart icon shows in the badge, before its text

#### Scenario: with icon and badge empty

- **WHEN** `icon` is `heart` and `badge` is empty or not given
- **THEN** the badge shows only the heart icon

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given, and `badge` is given
- **THEN** there is no icon

### Requirement: Prop variant

The announcement MUST style its badge's border, background and text after `variant`: `solid`, `outline`, `plain`, `subtle` or `soft`, solid by default. The announcement around it MUST stay neutral. An unknown variant MUST fall back to solid.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** the badge has no visible border (`border-transparent`)
- **AND** it is filled with the color (`bg-(--announcement-color)`)
- **AND** its text is in the color's foreground (`text-(--announcement-color-foreground)`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** the badge has a border in the text tone at 40% (`border-(--announcement-color-text)/40`)
- **AND** it has no background (`bg-transparent`)
- **AND** its text is in the text tone (`text-(--announcement-color-text)`)

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** the badge has no visible border (`border-transparent`)
- **AND** it has no background (`bg-transparent`)
- **AND** its text is in the text tone (`text-(--announcement-color-text)`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** the badge has a border in the text tone at 20% (`border-(--announcement-color-text)/20`)
- **AND** its background is the color at 10% (`bg-(--announcement-color)/10`)
- **AND** its text is in the text tone (`text-(--announcement-color-text)`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** the badge has no visible border (`border-transparent`)
- **AND** its background is the color at 10% (`bg-(--announcement-color)/10`)
- **AND** its text is in the text tone (`text-(--announcement-color-text)`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not given, or not a variant, like `ghost`
- **THEN** it looks like solid

### Requirement: Prop color

The announcement MUST take the color of its badge from the token named by `color`, primary by default, and set it on its root as `--announcement-color` (the fill `--<color>`), `--announcement-color-foreground` (`--<color>-foreground`) and `--announcement-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; an empty value or one that is not a token name, like a CSS color, MUST fall back to primary.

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

### Requirement: Prop size

The announcement MUST set its text size, padding and gap, and the text, padding, gap and icon of its badge, after `size`: `md`, `lg` or `xl`, md by default. Its padding at the start MUST be small before a badge or the leading slot, and match the one at the end without them. What the leading and trailing slots hold MUST keep its own size. An unknown size MUST fall back to md.

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** its text is small (`text-sm`)
- **AND** its nodes have a gap (`gap-2`)
- **AND** it has padding above and below (`py-1`)
- **AND** it has little padding before the badge, and more at its end (`ps-1 pe-3`)
- **AND** it has the same padding before the leading slot as before a badge (`ps-1`)
- **AND** without them, it has the same padding at its start as at its end (`ps-3`)
- **AND** the badge has side padding (`px-1.5`)
- **AND** the badge's icon and text have a gap (`gap-1`)
- **AND** the badge's text is smaller than the label (`text-xs`)
- **AND** the icon is as tall as the badge's font size (`size-3`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** its text is base (`text-base`)
- **AND** its nodes have a gap (`gap-2.5`)
- **AND** it has padding above and below (`py-1`)
- **AND** it has little padding before the badge, and more at its end (`ps-1 pe-3.5`)
- **AND** it has the same padding before the leading slot as before a badge (`ps-1`)
- **AND** without them, it has the same padding at its start as at its end (`ps-3.5`)
- **AND** the badge has side padding (`px-2`)
- **AND** the badge's icon and text have a gap (`gap-1`)
- **AND** the badge's text is smaller than the label (`text-sm`)
- **AND** the icon is as tall as the badge's font size (`size-3.5`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** its text is large (`text-lg`)
- **AND** its nodes have a gap (`gap-3`)
- **AND** it has padding above and below (`py-1`)
- **AND** it has little padding before the badge, and more at its end (`ps-1 pe-4`)
- **AND** it has the same padding before the leading slot as before a badge (`ps-1`)
- **AND** without them, it has the same padding at its start as at its end (`ps-4`)
- **AND** the badge has side padding (`px-2.5`)
- **AND** the badge's icon and text have a gap (`gap-1.5`)
- **AND** the badge's text is smaller than the label (`text-base`)
- **AND** the icon is as tall as the badge's font size (`size-4`)

#### Scenario: with size unknown

- **WHEN** `size` is not given, or not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Prop as

The announcement MUST render its root as the element or component named by `as`, native or your own, a `div` by default. With `as`, `AnnouncementRoot` MUST receive an empty `role` unless one is given. Where the root can be pressed, a link with an `href` or an enabled button, it MUST show it. One that is `disabled` or `aria-disabled` MUST look disabled and MUST NOT look pressable.

#### Scenario: with as

- **WHEN** `as` names an element, like `a`, `button` or `section`, or a component
- **THEN** the root is that element or component, with the badge and the label inside it
- **AND** `AnnouncementRoot` receives an empty `role`

#### Scenario: with as and role

- **WHEN** `as` is `section` and `role` is `status`
- **THEN** `AnnouncementRoot` receives `status`

#### Scenario: without as

- **WHEN** `as` is not given
- **THEN** the root is a `div`
- **AND** `AnnouncementRoot` receives no `role`

#### Scenario: with a root that can be pressed

- **WHEN** `as` is `button`, or `a` with an `href`
- **THEN** it shows a pointer (`pressable:cursor-pointer`)
- **AND** its background and its ring change smoothly (`transition-[background-color,box-shadow]`)
- **AND** its background is muted at 50% on hover (`pressable:hover:bg-muted/50`)
- **AND** its background is muted on press (`pressable:active:bg-muted`)
- **AND** keyboard focus shows a neutral ring, with no outline (`outline-none focus-visible:ring-[3px] focus-visible:ring-neutral/30`)

#### Scenario: with a root that cannot be pressed

- **WHEN** `as` is not given, or is `a` without an `href`
- **THEN** it shows no pointer
- **AND** its background does not change on hover

#### Scenario: with a disabled root

- **WHEN** `as` is `button` and it is `disabled`, or it is `button` or `a` with an `href` and `aria-disabled="true"`
- **THEN** it shows a not-allowed cursor (`disabled:cursor-not-allowed aria-disabled:cursor-not-allowed`)
- **AND** it is faded (`disabled:opacity-50 aria-disabled:opacity-50`)
- **AND** its background does not change on hover

### Requirement: Slot default

The `default` slot MUST render in place of the label's text, and its node MUST render when either the slot or `label` is given.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `label`
- **THEN** the slot content shows in the label, in place of its text

### Requirement: Slot leading

The `leading` slot MUST render in place of the whole badge, before the label, with no node of its own around it.

#### Scenario: with leading slot

- **WHEN** the leading slot is given, with or without `badge` and `icon`
- **THEN** the slot content shows in the root, before the label
- **AND** there is no badge

### Requirement: Slot trailing

The `trailing` slot MUST render after the label, in a node that MUST render only when the slot is given.

#### Scenario: with trailing slot

- **WHEN** the trailing slot is given
- **THEN** the slot content shows in a `span` after the label
- **AND** it is centered vertically in it (`flex items-center`)
- **AND** the `span` is as tall as the row (`self-stretch`)
- **AND** it keeps its width when the label does not fit (`shrink-0`)

#### Scenario: without trailing slot

- **WHEN** the trailing slot is not given
- **THEN** there is no trailing node
