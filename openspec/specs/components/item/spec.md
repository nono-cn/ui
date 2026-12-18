# Item

## Purpose

A row with media, a label and description, and actions, for lists of files, people, settings or links.

## Requirements

### Requirement: Common

Every item MUST render as a full-width `div` that lays its parts out in a row, vertically centered, with rounded corners and a border. Its content, when it has one, MUST hold the label, the description and the default slot in a column that takes the room left. Every node it renders other than the icon MUST be a `div`.

#### Scenario: every item

- **WHEN** the item renders, whatever its props
- **THEN** it is a full-width `div` that can shrink in its container, a row of vertically centered parts (`relative flex w-full min-w-0 items-center`)
- **AND** it has rounded corners, a border and text in the foreground color (`rounded-md border text-foreground`)
- **AND** when it has content, the content is a column that grows to take the room left, its parts a tiny gap apart (`flex min-w-0 flex-1 flex-col gap-0.5`)
- **AND** the content, the label and the description are `div`s

### Requirement: Label

The item MUST render `label` at the top of its content. An empty or missing `label` MUST render no label.

#### Scenario: with label

- **WHEN** `label` is `Quarterly report`
- **THEN** the label shows Quarterly report in the content
- **AND** it is medium weight, with snug lines (`leading-snug font-medium`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given, and so are `description` and the default slot
- **THEN** there is no label, and no content

### Requirement: Description

The item MUST render `description` in its content, below the label, in muted text cut at two lines. An empty or missing `description` MUST render no description.

#### Scenario: with description

- **WHEN** `description` is `Updated two hours ago by the finance team.`
- **THEN** the description shows it in the content
- **AND** it is in muted text with balanced lines, cut at two lines (`line-clamp-2 text-muted-foreground text-pretty`)
- **AND** there is no label

#### Scenario: with description empty

- **WHEN** `description` is empty or not given, and so are `label` and the default slot
- **THEN** there is no description, and no content

### Requirement: Icon

The item MUST render `icon` in a rounded tile at the start of its row. With a description, the tile MUST sit at the top of the row; without one, it MUST stay vertically centered. An empty or missing `icon` MUST render no tile.

#### Scenario: with icon

- **WHEN** `icon` is `fileText`, with a label and no description
- **THEN** the icon shows in a rounded tile with a border, on a muted background, at the start of the row (`flex shrink-0 items-center justify-center rounded-md border border-border bg-muted text-foreground`)
- **AND** the tile is vertically centered in the row

#### Scenario: with icon and description

- **WHEN** `icon` is `fileText`, with a label and a description
- **THEN** the tile sits at the top of the row (`self-start`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given, with a label
- **THEN** there is no tile

### Requirement: Variant

The item MUST style its border and background, and its background on hover when it is pressable, after `variant`: `plain`, `outline`, `soft` or `subtle`, subtle by default. An unknown variant MUST fall back to subtle.

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border and no background (`border-transparent`)
- **AND** when pressable, its background is muted at 50% on hover (`pressable:hover:bg-muted/50`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the border color, and no background (`border-border`)
- **AND** when pressable, its background is muted at 50% on hover (`pressable:hover:bg-muted/50`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border, and its background is muted at 50% (`border-transparent bg-muted/50`)
- **AND** when pressable, its background is muted on hover (`pressable:hover:bg-muted`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle` or not given
- **THEN** it has a border in the border color, and its background is muted at 50% (`border-border bg-muted/50`)
- **AND** when pressable, its background is muted on hover (`pressable:hover:bg-muted`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like subtle

### Requirement: Size

The item MUST set its padding and gap, its text size, and the size of its icon tile and icon after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it has the tightest padding and gap, and extra small text (`gap-2 px-2.5 py-1.5 text-xs`)
- **AND** the icon tile and icon are the smallest (`size-6 [&_svg]:size-3.5`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it has a tight padding and gap, and small text (`gap-2.5 px-3 py-2 text-sm`)
- **AND** the icon tile and icon are small (`size-7 [&_svg]:size-4`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it has a medium padding and gap, and small text (`gap-3 px-4 py-3 text-sm`)
- **AND** the icon tile and icon are medium (`size-8 [&_svg]:size-4`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it has a large padding and gap, and base text (`gap-4 p-4 text-base`)
- **AND** the icon tile and icon are large (`size-10 [&_svg]:size-5`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it has the widest padding, a large gap and large text (`gap-4 p-5 text-lg`)
- **AND** the icon tile and icon are the largest (`size-12 [&_svg]:size-6`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: As

The item MUST render its root as the element given by `as`, a `div` by default, with the attrs reaching it. A link or a button MUST be pressable, with its keyboard focus shown in neutral.

#### Scenario: with as a

- **WHEN** `as` is `a` and `href` is `#security`
- **THEN** the root is a link, and `href` reaches it (`href="#security"`)
- **AND** it has a pointer cursor (`pressable:cursor-pointer`), with the hover background of its variant, changing smoothly (`transition-[background-color,box-shadow]`)
- **AND** keyboard focus shows a ring in neutral (`outline-none focus-visible:ring-[3px] focus-visible:ring-neutral/30`)

### Requirement: AsChild

With `asChild`, the item MUST render the first element of the default slot as its root, keeping that element's own attributes and classes, adding its own, and rendering its media, content and actions inside it in place of the element's children. The default slot MUST NOT render again inside the content.

#### Scenario: with asChild

- **WHEN** `asChild` is set and the default slot is a link with `href="#security"`, a class of its own and a text
- **THEN** the root is the link, with its `href` and its own class, and the item's classes
- **AND** it holds the item's icon, label and description in place of its text, and the default slot does not show in the content

### Requirement: Slots

The `default` slot MUST render in the content, below the label and description, and the content MUST render when the default slot alone is given. The `media` slot MUST render at the start of the row in place of the icon, without the tile. The `label` and `description` slots MUST render in place of their props, and their node MUST render when either the slot or the prop is given. The `actions` slot MUST render at the end of the row, and the actions node MUST render only when it is given.

#### Scenario: with default slot

- **WHEN** the default slot is given
- **THEN** the slot content shows in the content, below the label and description

#### Scenario: with default slot alone

- **WHEN** the default slot is given, and `label` and `description` are not
- **THEN** the content shows with the slot content alone

#### Scenario: with media slot

- **WHEN** the media slot is given, with or without `icon`
- **THEN** the slot content shows at the start of the row, in place of the icon, without the tile

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the label, in place of its text

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without `description`
- **THEN** the slot content shows in the description, in place of its text

#### Scenario: with actions slot

- **WHEN** the actions slot is given
- **THEN** the slot content shows at the end of the row, in a `div` that does not shrink, its parts in a row a small gap apart (`flex shrink-0 items-center gap-2`)
