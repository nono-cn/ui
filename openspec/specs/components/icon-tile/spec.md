# IconTile

## Purpose

An icon centered in a square tile with rounded corners, in the variants, colors and sizes of the theme.

## Requirements

### Requirement: Common

Every icon tile MUST render as a square span with rounded corners and a border, centering its content, and size any icon inside to the tile's icon size, whatever its own size.

#### Scenario: every icon tile

- **WHEN** the icon tile renders, whatever its props
- **THEN** it is a span that centers its content and does not shrink, aligned with the text around it (`relative isolate inline-flex shrink-0 items-center justify-center align-middle select-none`)
- **AND** it has rounded corners and a border (`rounded-md border`), thicker when elevated
- **AND** any icon inside takes the tile's icon size, whatever its own size (`[&_svg]:size-(--icon-tile-icon-size)`)

### Requirement: Icon

The icon tile MUST render `icon` in its center. An empty or missing `icon` MUST leave the tile empty.

#### Scenario: with icon

- **WHEN** `icon` is `heart`
- **THEN** the heart icon shows in the center of the tile

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given
- **THEN** the tile is empty

### Requirement: Variant

The icon tile MUST style its border, background and icon after `variant`: `solid`, `outline`, `soft`, `subtle`, `frame` or `elevated`, outline by default. An unknown variant MUST fall back to outline.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** it has no visible border (`border-transparent`)
- **AND** it is filled with the color, with its icon in the color's foreground (`bg-(--icon-tile-color) text-(--icon-tile-color-foreground)`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline` or not given
- **THEN** it has a border in the text tone at 40% (`border-(--icon-tile-color-text)/40`)
- **AND** it has no background, with its icon in the text tone (`bg-transparent text-(--icon-tile-color-text)`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border (`border-transparent`)
- **AND** its background is the color at 10%, with its icon in the text tone (`bg-(--icon-tile-color)/10 text-(--icon-tile-color-text)`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the text tone at 20% (`border-(--icon-tile-color-text)/20`)
- **AND** its background is the color at 10%, with its icon in the text tone (`bg-(--icon-tile-color)/10 text-(--icon-tile-color-text)`)

#### Scenario: with variant frame

- **WHEN** `variant` is `frame`
- **THEN** it has a border in the border color and a background muted at 50%, padded by its inset (`border-border bg-muted/50 p-(--icon-tile-inset)`)
- **AND** an inner tile in the card color sits inset from its edge, behind the icon, with its own border, corners following the outer ones and a light shadow (`after:absolute after:inset-(--icon-tile-inset) after:-z-10 after:rounded-[calc(--theme(--radius-md)-var(--icon-tile-inset))] after:border after:border-border after:bg-card after:shadow-xs`)
- **AND** its icon keeps the text color, not the color

#### Scenario: with variant elevated

- **WHEN** `variant` is `elevated`
- **THEN** it has a thick border in the page background, thin in dark mode (`border-2 border-background dark:border`)
- **AND** it has a drop shadow (`shadow-[0_1px_3px_0_rgb(0_0_0/0.14)]`)
- **AND** with neutral, its background is muted with its icon in the accent foreground (`bg-muted text-accent-foreground`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like outline

### Requirement: Color

The icon tile MUST take its color from the token named by `color`, neutral by default, and set it on its root as `--icon-tile-color` (the fill `--<color>`), `--icon-tile-color-foreground` (`--<color>-foreground`) and `--icon-tile-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to neutral for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to neutral. An elevated tile MUST be filled with any color but neutral, and muted with neutral or a value that falls back to it.

#### Scenario: with color primary

- **WHEN** `color` is `primary`
- **THEN** it uses the `--primary` tokens

#### Scenario: with color neutral

- **WHEN** `color` is `neutral` or not given
- **THEN** `--icon-tile-color`, `--icon-tile-color-foreground` and `--icon-tile-color-text` are `--neutral`, `--neutral-foreground` and `--neutral-text`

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

- **WHEN** `color` names a token of the user's own, like `custom`
- **THEN** it uses `--custom`, `--custom-foreground` and `--custom-text`
- **AND** where the theme does not define `--custom`, it is neutral

#### Scenario: with color not a token

- **WHEN** `color` is a CSS color, like `#db2777`
- **THEN** it is neutral

#### Scenario: with color primary and variant elevated

- **WHEN** `variant` is `elevated` and `color` is `primary`
- **THEN** it is filled with the color, with its icon in the color's foreground (`bg-(--icon-tile-color) text-(--icon-tile-color-foreground)`)

#### Scenario: with color empty and variant elevated

- **WHEN** `variant` is `elevated` and `color` is blank, like `'  '`
- **THEN** it is neutral: its background is muted (`bg-muted text-accent-foreground`)

#### Scenario: with color not a token and variant elevated

- **WHEN** `variant` is `elevated` and `color` is a CSS color, like `#db2777`
- **THEN** it is neutral: its background is muted (`bg-muted text-accent-foreground`)

### Requirement: Size

The icon tile MUST set its size, its icon's size (`--icon-tile-icon-size`) and the inset of its frame (`--icon-tile-inset`) after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** the tile is the smallest (`size-6`), with the smallest icon and inset (`[--icon-tile-icon-size:calc(var(--spacing)*3.5)] [--icon-tile-inset:calc(var(--spacing)*0.5)]`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** the tile is small (`size-8`), with a small icon and the smallest inset (`[--icon-tile-icon-size:calc(var(--spacing)*4)] [--icon-tile-inset:calc(var(--spacing)*0.5)]`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** the tile is medium (`size-10`), with a medium icon and inset (`[--icon-tile-icon-size:calc(var(--spacing)*4.5)] [--icon-tile-inset:calc(var(--spacing)*0.75)]`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** the tile is large (`size-12`), with a large icon and a medium inset (`[--icon-tile-icon-size:calc(var(--spacing)*5.5)] [--icon-tile-inset:calc(var(--spacing)*0.75)]`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** the tile is the largest (`size-14`), with the largest icon and inset (`[--icon-tile-icon-size:calc(var(--spacing)*7)] [--icon-tile-inset:calc(var(--spacing)*1)]`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Slots

The `default` slot MUST render in place of the icon.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `icon`
- **THEN** the slot content shows in the center of the tile, in place of the icon

### Requirement: Anatomy

The icon tile anatomy MUST have one part, the root, rendered as a `span`.

#### Scenario: root is a span

- **WHEN** the root part renders
- **THEN** it is a `span`
