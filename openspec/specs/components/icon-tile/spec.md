# IconTile

## Purpose

An icon centered in a square tile with rounded corners, in the variants, colors and sizes of the theme.

## Requirements

### Requirement: Base

Every icon tile MUST render as a `span` in a line of text, centered in it: a box with a border and rounded corners that centers its content and does not shrink. Its content MUST NOT be selectable.

#### Scenario: every icon tile

- **WHEN** the icon tile renders, whatever its props
- **THEN** it is a `span`
- **AND** it sits in a line of text (`inline-flex`)
- **AND** it is centered in its line (`align-middle`)
- **AND** it does not shrink (`shrink-0`)
- **AND** it centers its content (`items-center justify-center`)
- **AND** it has a border and rounded corners (`rounded-md border`)
- **AND** its content cannot be selected (`select-none`)

### Requirement: Prop icon

The icon tile MUST show `icon` in the icon size of the tile. Without `icon`, there MUST be no icon.

#### Scenario: with icon

- **WHEN** `icon` is `heart`
- **THEN** the heart icon shows in the tile
- **AND** it is as big as the tile's icon size (`[&_svg]:size-(--icon-tile-icon-size)`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given
- **THEN** there is no icon

### Requirement: Prop variant

The icon tile MUST style its border, its background and the color of its content after `variant`: `solid`, `outline`, `soft`, `subtle` or `frame`, outline by default. `frame` MUST show an inner tile behind its content. An unknown variant MUST fall back to outline.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it is filled with the color (`bg-(--icon-tile-color)`)
- **AND** its content is in the color's foreground (`text-(--icon-tile-color-foreground)`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the text tone at 40% (`border-(--icon-tile-color-text)/40`)
- **AND** it has no background (`bg-transparent`)
- **AND** its content is in the text tone (`text-(--icon-tile-color-text)`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border (`border-transparent`)
- **AND** its background is the color at 10% (`bg-(--icon-tile-color)/10`)
- **AND** its content is in the text tone (`text-(--icon-tile-color-text)`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the text tone at 20% (`border-(--icon-tile-color-text)/20`)
- **AND** its background is the color at 10% (`bg-(--icon-tile-color)/10`)
- **AND** its content is in the text tone (`text-(--icon-tile-color-text)`)

#### Scenario: with variant frame

- **WHEN** `variant` is `frame`
- **THEN** it has a border in the border color (`border-border`)
- **AND** its background is muted at 50% (`bg-muted/50`)
- **AND** its content is in the text tone (`text-(--icon-tile-color-text)`)
- **AND** an inner tile sits inside its edges (`relative` on the tile, `after:absolute after:inset-(--icon-tile-inset)`)
- **AND** the inner tile is behind the content (`after:-z-10`)
- **AND** the inner tile is over the tile's background, not behind it (`isolate` on the tile)
- **AND** the inner tile is in the card color (`after:bg-card`)
- **AND** the inner tile has a border in the border color (`after:border after:border-border`)
- **AND** the inner tile has a light shadow (`after:shadow-xs`)
- **AND** the corners of the inner tile follow the outer ones (`after:rounded-[calc(--theme(--radius-md)-var(--icon-tile-inset))]`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not given, or not a variant, like `ghost`
- **THEN** it looks like outline

### Requirement: Prop color

The icon tile MUST take its color from the token named by `color`, neutral by default, and set it on its root as `--icon-tile-color` (the fill `--<color>`), `--icon-tile-color-foreground` (`--<color>-foreground`) and `--icon-tile-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to neutral for the fill, with its foreground and text tone derived from it; an empty value or one that is not a token name, like a CSS color, MUST fall back to neutral.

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

- **WHEN** `color` is not given, empty, or is not a token of the theme, like `missing` or a CSS color, like `#db2777`
- **THEN** it looks like neutral

### Requirement: Prop size

The icon tile MUST set its width and height, the size of its icon and the gap around the inner tile of `frame` after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. It MUST set the last two on its root, as `--icon-tile-icon-size` and `--icon-tile-inset`. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** the tile is the smallest (`size-6`)
- **AND** its icon is the smallest (`[--icon-tile-icon-size:--spacing(3.5)]`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** the tile is small (`size-8`)
- **AND** its icon is small (`[--icon-tile-icon-size:--spacing(4)]`)

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** the tile is medium (`size-10`)
- **AND** its icon is medium (`[--icon-tile-icon-size:--spacing(4.5)]`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** the tile is large (`size-12`)
- **AND** its icon is large (`[--icon-tile-icon-size:--spacing(5.5)]`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** the tile is the largest (`size-14`)
- **AND** its icon is the largest (`[--icon-tile-icon-size:--spacing(7)]`)

#### Scenario: with size unknown

- **WHEN** `size` is not given, or not a size, like `xxl`
- **THEN** it looks like md

#### Scenario: with size xs and variant frame

- **WHEN** `size` is `xs` and `variant` is `frame`
- **THEN** the gap around the inner tile is the tightest (`[--icon-tile-inset:--spacing(0.5)]`)

#### Scenario: with size sm and variant frame

- **WHEN** `size` is `sm` and `variant` is `frame`
- **THEN** the gap around the inner tile is the tightest (`[--icon-tile-inset:--spacing(0.5)]`)

#### Scenario: with size md and variant frame

- **WHEN** `size` is `md` and `variant` is `frame`
- **THEN** the gap around the inner tile is medium (`[--icon-tile-inset:--spacing(0.75)]`)

#### Scenario: with size lg and variant frame

- **WHEN** `size` is `lg` and `variant` is `frame`
- **THEN** the gap around the inner tile is medium (`[--icon-tile-inset:--spacing(0.75)]`)

#### Scenario: with size xl and variant frame

- **WHEN** `size` is `xl` and `variant` is `frame`
- **THEN** the gap around the inner tile is the widest (`[--icon-tile-inset:--spacing(1)]`)

### Requirement: Slot default

The `default` slot MUST render in the tile, in place of the icon. An icon in it MUST take the icon size of the tile, whatever its own size.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `icon`
- **THEN** the slot content shows in the tile, in place of the icon

#### Scenario: with default slot and an icon in it

- **WHEN** the default slot holds an `Icon` with `size` `xs`
- **THEN** it is as big as the tile's icon size, not as its own (`[&_svg]:size-(--icon-tile-icon-size)`)
