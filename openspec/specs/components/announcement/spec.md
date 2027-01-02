# Announcement

## Purpose

One line of news, like a release or a maintenance window, with a badge that names its kind. It sits above a headline or at the top of a page, and can be a link or a button as a whole.

## Requirements

### Requirement: Base

Every announcement MUST render as a neutral box in a line of text, as wide as its content and never wider than its container, with its badge and label in a row.

#### Scenario: every announcement

- **WHEN** the announcement renders, whatever its props
- **THEN** its root is `AnnouncementRoot`
- **AND** it sits in a line of text (`inline-flex`)
- **AND** it is as wide as its content (`w-fit`)
- **AND** it is never wider than its container (`max-w-full`)
- **AND** its nodes sit in a row, centered vertically (`items-center`)
- **AND** it has a border and fully rounded corners (`rounded-full border border-border`)
- **AND** it has the page background and text (`bg-background text-foreground`)
- **AND** it has little padding above and below (`py-1`)

### Requirement: Prop label

The announcement MUST render `label` as its title, on one line that ends in an ellipsis when it does not fit, before the badge is cut. Without `label` or the label slot, there MUST be no label.

#### Scenario: with label

- **WHEN** `label` is `Dark mode is here`
- **THEN** the label is `AnnouncementTitle`, a `span` that shows Dark mode is here
- **AND** its text is semibold (`font-semibold`)

#### Scenario: with label that does not fit

- **WHEN** `label` is longer than the space the container leaves
- **THEN** the label stays on one line and ends in an ellipsis (`truncate`)
- **AND** the badge stays whole (`shrink-[99999]` on the label)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no label

### Requirement: Prop badge

The announcement MUST render `badge` as the text of a badge before the label and as tall as it, on one line that ends in an ellipsis when it does not fit. Without `badge`, `icon` or the badge slot, there MUST be no badge.

#### Scenario: with badge

- **WHEN** `badge` is `Release` and `label` is given
- **THEN** the badge is `AnnouncementBadge`, a `span` before the label that shows Release
- **AND** it has a border and fully rounded corners (`rounded-full border`)
- **AND** its icon and text sit in a row, centered vertically (`flex items-center`)
- **AND** its text is medium weight (`font-medium`)
- **AND** it is as tall as the label (`self-stretch`)

#### Scenario: with badge that does not fit

- **WHEN** `badge` is longer than the container, and `label` is given
- **THEN** the badge's text stays on one line and ends in an ellipsis (`truncate`)
- **AND** the start of the label still shows (`min-w-[3ch]`)
- **AND** both stay inside the announcement

#### Scenario: with badge and icon empty

- **WHEN** `badge` and `icon` are empty or not given, without the badge slot
- **THEN** there is no badge

### Requirement: Prop icon

The announcement MUST render `icon` in the badge, before its text, in our `Icon`, and without `badge` too.

#### Scenario: with icon

- **WHEN** `icon` is `heart` and `badge` is `Release`
- **THEN** our `Icon` shows in the badge, before its text, and receives `heart`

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

The announcement MUST set its text size, side padding and gap, and the text, padding, gap and icon of its badge, after `size`: `md`, `lg` or `xl`, md by default. The badge MUST sit closer to the border than the label does without one. An unknown size MUST fall back to md.

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** its text is small (`text-sm`)
- **AND** its nodes have a gap (`gap-2`)
- **AND** it has side padding (`px-3`)
- **AND** the badge goes into the padding at the start, close to the border (`-ms-2`)
- **AND** the badge has side padding (`px-1.5`)
- **AND** the badge's icon and text have a gap (`gap-1`)
- **AND** the badge's text is smaller than the label (`text-xs`)
- **AND** the icon is as tall as the badge's font size (`size-3`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** its text is base (`text-base`)
- **AND** its nodes have a gap (`gap-2.5`)
- **AND** it has side padding (`px-3.5`)
- **AND** the badge goes into the padding at the start, close to the border (`-ms-2.5`)
- **AND** the badge has side padding (`px-2`)
- **AND** the badge's icon and text have a gap (`gap-1`)
- **AND** the badge's text is smaller than the label (`text-sm`)
- **AND** the icon is as tall as the badge's font size (`size-3.5`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** its text is large (`text-lg`)
- **AND** its nodes have a gap (`gap-3`)
- **AND** it has side padding (`px-4`)
- **AND** the badge goes into the padding at the start, close to the border (`-ms-3`)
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

- **WHEN** `as` is empty or not given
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

### Requirement: Prop ui

Every attribute a function of `ui` gives MUST reach its node, and no other, over the one the node already has. The ones a node excludes MUST NOT reach it.

#### Scenario: with ui

- **WHEN** a function of `ui` gives attributes, new ones like `data-*` or ones its node already has
- **THEN** `ui.root` reaches only the root, except the props of `AnnouncementRoot` other than `role`
- **AND** `ui.badge` reaches only the badge
- **AND** `ui.icon` reaches only our `Icon`, except the props of `Icon`, `role` and `aria-hidden`
- **AND** `ui.badgeLabel` reaches only the badge's text
- **AND** `ui.label` reaches only the label

### Requirement: Attrs

Every attribute given to the announcement MUST reach its root, and no other node, over the one the root already has. The ones of `ui.root` MUST win over them.

#### Scenario: with attrs

- **WHEN** the announcement is given attributes, new ones like `id` or ones its root already has like `role`
- **THEN** they reach only the root
- **AND** the ones that `ui.root` gives too are the ones of `ui.root`

### Requirement: Slot label

The `label` slot MUST render in place of the label's text, and its node MUST render when either the slot or `label` is given. A slot that shows nothing, without `label`, MUST leave no space.

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the label, in place of its text

#### Scenario: with label slot empty

- **WHEN** the label slot shows nothing and `label` is not given
- **THEN** the label is hidden and leaves no space (`empty:hidden`)

### Requirement: Slot badge

The `badge` slot MUST render right in the badge, in place of its icon and its text, and the badge MUST render when the slot is given, without `badge` or `icon` too. What does not fit MUST be cut at the edge of the badge. A slot that shows nothing, without `badge` or `icon`, MUST leave no space.

#### Scenario: with badge slot

- **WHEN** the badge slot is given, with or without `badge` and `icon`
- **THEN** the badge shows the slot content right in it, without its icon and its text

#### Scenario: with an Icon and a text in the badge slot

- **WHEN** the badge slot has an `Icon` and a text
- **THEN** they sit in a row, centered vertically, with the gap of the badge

#### Scenario: with badge slot that does not fit

- **WHEN** the badge slot has a text longer than the container
- **THEN** the text stays on one line, cut at the edge of the badge (`overflow-hidden whitespace-nowrap`)
- **AND** the badge stays inside the announcement

#### Scenario: with badge slot empty

- **WHEN** the badge slot shows nothing, and `badge` and `icon` are not given
- **THEN** the badge is hidden and leaves no space (`empty:hidden`)
