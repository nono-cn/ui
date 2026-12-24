# Item

## Purpose

A row with a media, a label with a description, and actions, for lists of files, people, settings or links, in the variants and sizes of the theme.

## Requirements

### Requirement: Base

Every item MUST render as a full-width row with rounded corners that holds its media, its content and its actions, in that order, centered vertically, with text that wraps long words.

#### Scenario: every item

- **WHEN** the item renders, whatever its props
- **THEN** it is a full-width row that centers its parts vertically (`flex w-full items-center`)
- **AND** it can shrink below its content (`min-w-0`)
- **AND** it has rounded corners and a border (`rounded-md border`)
- **AND** its text is in the foreground and aligned to the start (`text-foreground text-start`)
- **AND** its long words wrap (`break-words`)
- **AND** it is positioned relative (`relative`)

### Requirement: Prop label

The item MUST show `label` in its content, a column that fills the space the media and the actions leave. An empty or missing `label` MUST render no label. The item MUST show the description under the label when both are set, and MUST render no content when it has no label, description or default slot.

#### Scenario: with label

- **WHEN** `label` is `Quarterly report`
- **THEN** the content shows Quarterly report, in a `div`
- **AND** the content is a column that fills the space left (`flex min-w-0 flex-1 flex-col`)
- **AND** the label is medium weight, with a snug line height (`font-medium leading-snug`)

#### Scenario: with label and description

- **WHEN** `label` and `description` are set
- **THEN** the label shows above the description
- **AND** they are a tiny gap apart (`gap-0.5`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no label

#### Scenario: with label and description empty

- **WHEN** `label` and `description` are empty or not given, without a default slot
- **THEN** there is no content

### Requirement: Prop description

The item MUST show `description` in its content, up to two lines, and align its media to the top. An empty or missing `description` MUST render no description.

#### Scenario: with description

- **WHEN** `description` is `Updated two hours ago.`
- **THEN** the content shows it, in a `div`
- **AND** it is muted (`text-muted-foreground`)
- **AND** it is cut after two lines (`line-clamp-2`)
- **AND** its last line has no lone word (`text-pretty`)
- **AND** the media is aligned to the top (`self-start`)

#### Scenario: with description empty

- **WHEN** `description` is empty or not given
- **THEN** there is no description
- **AND** the media is centered vertically

### Requirement: Prop icon

The item MUST show `icon` in a tile before the content, hidden from screen readers. An empty or missing `icon` MUST render no media.

#### Scenario: with icon

- **WHEN** `icon` is `fileText`
- **THEN** the fileText icon shows before the content, in a `div`, the media
- **AND** the icon is hidden from screen readers (`aria-hidden="true"`)
- **AND** the media centers it and does not shrink (`flex shrink-0 items-center justify-center`)
- **AND** the media is a tile with rounded corners and a border (`rounded-md border border-border`)
- **AND** the tile has a muted background and an icon in the foreground (`bg-muted text-foreground`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given
- **THEN** there is no media

### Requirement: Prop variant

The item MUST style its border and background after `variant`: `plain`, `outline`, `soft` or `subtle`, subtle by default. Where its root can be pressed, its background MUST change on hover. An unknown variant MUST fall back to subtle.

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it has no background
- **AND** when pressable, its background is muted at 50% on hover (`pressable:hover:bg-muted/50`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a visible border (`border-border`)
- **AND** it has no background
- **AND** when pressable, its background is muted at 50% on hover (`pressable:hover:bg-muted/50`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border (`border-transparent`)
- **AND** its background is muted at 50% (`bg-muted/50`)
- **AND** when pressable, its background is muted on hover (`pressable:hover:bg-muted`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a visible border (`border-border`)
- **AND** its background is muted at 50% (`bg-muted/50`)
- **AND** when pressable, its background is muted on hover (`pressable:hover:bg-muted`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not given, or not a variant, like `ghost`
- **THEN** it looks like subtle

### Requirement: Prop size

The item MUST set its padding, its gaps, its text size and the size of its icon and tile after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** its padding is extra small (`px-2.5 py-1.5`)
- **AND** its parts are an extra small gap apart (`gap-2`)
- **AND** its text is extra small (`text-xs`)
- **AND** its tile and icon are extra small (`size-6` and `size-3.5`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** its padding is small (`px-3 py-2`)
- **AND** its parts are a small gap apart (`gap-2.5`)
- **AND** its text is small (`text-sm`)
- **AND** its tile and icon are small (`size-7` and `size-4`)

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** its padding is medium (`px-4 py-3`)
- **AND** its parts are a medium gap apart (`gap-3`)
- **AND** its text is small (`text-sm`)
- **AND** its tile is medium, with a small icon (`size-8` and `size-4`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** its padding is large (`p-4`)
- **AND** its parts are a large gap apart (`gap-4`)
- **AND** its text is base (`text-base`)
- **AND** its tile and icon are large (`size-10` and `size-5`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** its padding is extra large (`p-5`)
- **AND** its parts are a large gap apart (`gap-4`)
- **AND** its text is large (`text-lg`)
- **AND** its tile and icon are extra large (`size-12` and `size-6`)

#### Scenario: with size unknown

- **WHEN** `size` is not given, or not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Prop as

The item MUST render its root as the element or component named by `as`, native or your own, a `div` by default. Where the root can be pressed, a link with an `href` or an enabled button, it MUST show it. A root that is `disabled` or `aria-disabled` MUST look disabled and MUST NOT look pressable.

#### Scenario: with as

- **WHEN** `as` names an element, like `li`, `article` or `button`, or a component
- **THEN** the root is that element or component, with the item's parts inside it

#### Scenario: without as

- **WHEN** `as` is not given
- **THEN** the root is a `div`

#### Scenario: with a pressable root

- **WHEN** `as` is `button`, or `a` with an `href`
- **THEN** it shows a pointer (`pressable:cursor-pointer`)
- **AND** its background and ring change smoothly (`transition-[background-color,box-shadow]`)
- **AND** focused from the keyboard, it has a neutral ring at 30% (`outline-none focus-visible:ring-[3px] focus-visible:ring-neutral/30`)

#### Scenario: with a root that cannot be pressed

- **WHEN** `as` is `li`, or `a` without an `href`
- **THEN** it shows no pointer
- **AND** its background does not change on hover

#### Scenario: with a disabled root

- **WHEN** `as` is `button` and it is `disabled`, or it is `button` or `a` with an `href` and `aria-disabled="true"`
- **THEN** it shows a not-allowed cursor (`disabled:cursor-not-allowed aria-disabled:cursor-not-allowed`)
- **AND** its background does not change on hover
- **AND** it is faded (`disabled:opacity-50 aria-disabled:opacity-50`)

### Requirement: Slot default

The `default` slot MUST render in the content, under the label and the description, and the content MUST render when the slot is given.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `label` and `description`
- **THEN** the slot content shows last in the content

### Requirement: Slot media

The `media` slot MUST render before the content, in place of the icon and without its tile, and its node MUST render when either the slot or `icon` is given.

#### Scenario: with media slot

- **WHEN** the media slot is given, with or without `icon`
- **THEN** the slot content shows in the media, in place of the icon
- **AND** the media has no border or background

### Requirement: Slot label

The `label` slot MUST render in place of the label text, and its node MUST render when either the slot or `label` is given.

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the label, in place of its text

### Requirement: Slot description

The `description` slot MUST render in place of the description text, and its node MUST render when either the slot or `description` is given.

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without `description`
- **THEN** the slot content shows in the description, in place of its text

### Requirement: Slot actions

The `actions` slot MUST render at the end of the row, in a node that MUST render only when the slot is given.

#### Scenario: with actions slot

- **WHEN** the actions slot is given
- **THEN** the slot content shows after the content, in a `div`
- **AND** it is a row with a small gap, centered vertically (`flex items-center gap-2`)
- **AND** it does not shrink (`shrink-0`)

#### Scenario: without actions slot

- **WHEN** the actions slot is not given
- **THEN** there are no actions
