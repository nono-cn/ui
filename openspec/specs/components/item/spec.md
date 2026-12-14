# Item

## Purpose

A row for a list: an icon in a tile or other media, a label and a description, and actions at its end, that can be a link or another element.

## Requirements

### Requirement: Common

Every item MUST render as a full-width row with rounded corners and a border, laying out its media, content and actions in a centered line, and show its keyboard focus in neutral.

#### Scenario: every item

- **WHEN** the item renders, whatever its props
- **THEN** it is a full-width row that can shrink, centering its parts (`relative flex w-full min-w-0 items-center`)
- **AND** it has rounded corners and a border, transparent unless the variant colors it (`rounded-md border border-transparent`)
- **AND** its text is in the foreground color (`text-foreground`)
- **AND** its background changes smoothly (`transition-[background-color,box-shadow]`)
- **AND** keyboard focus shows a ring in neutral (`focus-visible:ring-[3px] focus-visible:ring-neutral/30`)

### Requirement: Label

The item MUST render `label` as the title of its content, a column that takes the remaining width. An empty or missing `label` MUST render no title, and no content when there is nothing else to hold.

#### Scenario: with label

- **WHEN** `label` is `Quarterly report`
- **THEN** the content takes the remaining width, as a column with a small gap (`flex min-w-0 flex-1 flex-col gap-0.5`)
- **AND** its title shows Quarterly report, medium weight with snug line height (`leading-snug font-medium`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given, with nothing else in the content
- **THEN** there is no title and no content

### Requirement: Description

The item MUST render `description` in its content, under the label, in muted text cut after two lines. An empty or missing `description` MUST render no description.

#### Scenario: with description

- **WHEN** `description` is `Updated two hours ago.`
- **THEN** the content shows the description, muted, balanced and cut after two lines (`line-clamp-2 text-muted-foreground text-pretty`)

#### Scenario: with description empty

- **WHEN** `description` is empty or not given, with nothing else in the content
- **THEN** there is no description and no content

#### Scenario: with label and description

- **WHEN** `label` and `description` are set
- **THEN** the title shows above the description

### Requirement: Icon

The item MUST render `icon` in a tile before its content, centered in the row, and aligned to the top when there is a description. Without `icon`, there MUST be no media.

#### Scenario: with icon

- **WHEN** `icon` is `fileText`, with a label
- **THEN** the media is a centered box that does not shrink (`flex shrink-0 items-center justify-center`), centered in the row
- **AND** it is a tile with rounded corners, a border and a muted background (`rounded-md border border-border bg-muted text-foreground`), sized after the item's size

#### Scenario: with icon and description

- **WHEN** `icon`, `label` and `description` are set
- **THEN** the tile is aligned to the top, next to the title (`self-start`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given
- **THEN** there is no media

### Requirement: Variant

The item MUST style its border and background after `variant`: `plain`, `outline`, `soft` or `subtle`, subtle by default. When it is pressable, its background MUST get stronger on hover. An unknown variant MUST fall back to subtle.

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border and no background
- **AND** when pressable, its background is muted at 50% on hover (`pressable:hover:bg-muted/50`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the border color (`border-border`), and no background
- **AND** when pressable, its background is muted at 50% on hover (`pressable:hover:bg-muted/50`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border, and its background is muted at 50% (`bg-muted/50`)
- **AND** when pressable, its background is muted on hover (`pressable:hover:bg-muted`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle` or not given
- **THEN** it has a border in the border color and its background is muted at 50% (`border-border bg-muted/50`)
- **AND** when pressable, its background is muted on hover (`pressable:hover:bg-muted`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like subtle

### Requirement: Size

The item MUST set its gap, padding and text size, and the size of its icon tile and icon, after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it has the tightest gap and padding, with extra small text (`gap-2 px-2.5 py-1.5 text-xs`)
- **AND** its icon tile is the smallest (`size-6 [&_svg]:size-3.5`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it has a tight gap and padding, with small text (`gap-2.5 px-3 py-2 text-sm`)
- **AND** its icon tile is small (`size-7 [&_svg]:size-4`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it has a medium gap and padding, with small text (`gap-3 px-4 py-3 text-sm`)
- **AND** its icon tile is medium (`size-8 [&_svg]:size-4`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it has a large gap and padding, with base text (`gap-4 p-4 text-base`)
- **AND** its icon tile is large (`size-10 [&_svg]:size-5`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it has a large gap, the widest padding and large text (`gap-4 p-5 text-lg`)
- **AND** its icon tile is the largest (`size-12 [&_svg]:size-6`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: As

The item MUST render its row as the element given by `as`, a `div` by default, with the attrs reaching it. A link or a button MUST be pressable, with a pointer cursor.

#### Scenario: with as li

- **WHEN** `as` is `li`
- **THEN** the row is an `li`

#### Scenario: with as a

- **WHEN** `as` is `a` and `href` is set
- **THEN** the row is a link, and `href` reaches it (`href="#security"`)
- **AND** it has a pointer cursor (`pressable:cursor-pointer`), with the hover background of its variant

### Requirement: AsChild

When `asChild` is true, false by default, the item MUST render its row as the element of its default slot, with the item's look, keeping that element's own attributes and holding the media, content and actions in place of its text. `asChild` MUST win over `as`, and without a default slot the item MUST render nothing.

#### Scenario: with asChild

- **WHEN** `asChild` is true and the default slot is a link
- **THEN** the slot's link is the row, with the item's look
- **AND** it keeps its own `href` and class (`href="#security"`, `own-class`)
- **AND** it holds the media, content and actions in place of its own text

#### Scenario: with asChild and as

- **WHEN** `asChild` is true, `as` is `li` and the default slot is a link
- **THEN** the row is the slot's link, not an `li`

#### Scenario: with asChild without default slot

- **WHEN** `asChild` is true and there is no default slot
- **THEN** it renders nothing

### Requirement: Slots

The `default` slot MUST render in the content after the description, and alone MUST render the content. The `media` slot MUST render in place of the icon and its tile. The `label` and `description` slots MUST render in place of their props, and their node MUST render when either the slot or the prop is given. The `actions` slot MUST render at the end of the row, and the actions node only when it is given.

#### Scenario: with default slot

- **WHEN** the default slot is given along with an icon, a label and a description
- **THEN** the slot content shows in the content, after the description

#### Scenario: with default slot alone

- **WHEN** the default slot is the only thing given
- **THEN** the content holds only the slot content

#### Scenario: with media slot

- **WHEN** the media slot is given, with or without `icon`
- **THEN** the slot content shows in the media, in place of the icon, without the tile

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the title, in place of the label

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without `description`
- **THEN** the slot content shows in the description, in place of its text

#### Scenario: with actions slot

- **WHEN** the actions slot is given
- **THEN** the slot content shows at the end of the row, in a row with a gap that does not shrink (`flex shrink-0 items-center gap-2`)

### Requirement: Anatomy

The item anatomy MUST have six parts: the root, media, content, title, description and actions, each rendered as a `div`.

#### Scenario: parts are divs

- **WHEN** any part renders
- **THEN** it is a `div`
