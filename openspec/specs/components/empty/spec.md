# Empty

## Purpose

A placeholder for a place with nothing to show yet: a centered box with an icon in a tile, a label, a description and room for actions.

## Requirements

### Requirement: Base

Every empty MUST render as a full-width `div` with rounded corners that centers everything in a column. Its header, when it has one, MUST center its parts in a narrow column. Every node it renders other than the icon MUST be a `div`.

#### Scenario: every empty

- **WHEN** the empty renders, whatever its props
- **THEN** it is a full-width `div` that grows to fill its container, with rounded corners and a border (`relative flex w-full min-w-0 flex-1 rounded-xl border`)
- **AND** its parts sit centered in a column, with centered text (`flex-col items-center justify-center text-center`)
- **AND** when it has a header, the header is a narrow centered column with a small gap (`flex max-w-sm flex-col items-center gap-2 text-center`)
- **AND** the header, the icon tile, the label, the description and the content are `div`s

### Requirement: Prop icon

The empty MUST render `icon` in a rounded tile at the top of its header. An empty or missing `icon` MUST render no tile.

#### Scenario: with icon

- **WHEN** `icon` is `folder`
- **THEN** the folder icon shows in a rounded tile at the top of the header, apart from what follows (`mb-2 flex shrink-0 items-center justify-center rounded-lg text-foreground`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given, with a label
- **THEN** there is no tile

### Requirement: Prop label

The empty MUST render `label` in its header, below the icon. An empty or missing `label` MUST render no label.

#### Scenario: with label

- **WHEN** `label` is `No projects yet`
- **THEN** the label shows No projects yet in the header
- **AND** it is medium weight, in the foreground color, with balanced line breaks (`font-medium text-pretty text-foreground`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given, and so are `icon` and `description`
- **THEN** there is no label, and no header

### Requirement: Prop description

The empty MUST render `description` in its header, below the label, in muted text. An empty or missing `description` MUST render no description.

#### Scenario: with description

- **WHEN** `description` is set
- **THEN** the description shows it in the header, centered, in muted text with balanced lines (`text-center text-balance text-muted-foreground`)
- **AND** links in it are underlined, and take the foreground color on hover (`[&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-foreground`)

#### Scenario: with description empty

- **WHEN** `description` is empty or not given, and so are `icon` and `label`
- **THEN** there is no description, and no header

### Requirement: Prop variant

The empty MUST style its border and background, and the background of its icon tile, after `variant`: `plain`, `outline`, `soft` or `subtle`, outline by default. An unknown variant MUST fall back to outline.

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border and no background (`border-transparent`)
- **AND** the icon tile is on a muted background (`bg-muted`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline` or not given
- **THEN** it has a dashed border in the border color, and no background (`border-dashed border-border`)
- **AND** the icon tile is on a muted background (`bg-muted`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border, and its background is muted at 50% (`border-transparent bg-muted/50`)
- **AND** the icon tile is on the page background, to stand out (`bg-background`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a solid border in the border color, and its background is muted at 50% (`border-border bg-muted/50`)
- **AND** the icon tile is on the page background, to stand out (`bg-background`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `solid`
- **THEN** it looks like outline

### Requirement: Prop size

The empty MUST set its padding and gap, the size of its icon tile and icon, and the text size of its label and description after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it has the tightest padding and gap (`gap-3 p-4`)
- **AND** the icon tile and icon are the smallest (`size-8 [&_svg]:size-4`)
- **AND** the label is small and the description extra small (`text-sm`, `text-xs`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it has a tight padding and gap (`gap-4 p-6`)
- **AND** the icon tile and icon are small (`size-9 [&_svg]:size-4.5`)
- **AND** the label is small and the description extra small (`text-sm`, `text-xs`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it has a medium padding and gap (`gap-5 p-8`)
- **AND** the icon tile and icon are medium (`size-10 [&_svg]:size-5`)
- **AND** the label is base and the description small (`text-base`, `text-sm`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it has a large padding and gap (`gap-6 p-10`)
- **AND** the icon tile and icon are large (`size-11 [&_svg]:size-5.5`)
- **AND** the label is base and the description small (`text-base`, `text-sm`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it has the widest padding and a large gap (`gap-6 p-12`)
- **AND** the icon tile and icon are the largest (`size-12 [&_svg]:size-6`)
- **AND** the label is large and the description base (`text-lg`, `text-base`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Slot default

The `default` slot MUST render below the header, in a centered row that wraps.

#### Scenario: with default slot

- **WHEN** the default slot is given
- **THEN** the slot content shows below the header, in a narrow centered row that wraps, with a small gap (`flex w-full max-w-sm min-w-0 flex-wrap items-center justify-center gap-2`)

### Requirement: Slot media

The `media` slot MUST render at the top of the header in place of the icon, without the tile.

#### Scenario: with media slot

- **WHEN** the media slot is given, with or without `icon`
- **THEN** the slot content shows at the top of the header, in place of the icon, without the tile

### Requirement: Slot label

The `label` slot MUST render in place of the `label` prop, and its node MUST render when either the slot or the prop is given.

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the label, in place of its text

### Requirement: Slot description

The `description` slot MUST render in place of the `description` prop, and its node MUST render when either the slot or the prop is given.

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without `description`
- **THEN** the slot content shows in the description, in place of its text
