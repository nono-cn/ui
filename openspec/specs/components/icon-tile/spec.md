# IconTile

## Purpose

An icon centered in a square tile with rounded corners, in the variants, colors and sizes of the theme.

## Requirements

### Requirement: Default

The tile MUST render `icon` centered in a square tile with rounded corners, outline, neutral and md, when no other props are given. The icon MUST take the tile's icon size, whatever its own size.

#### Scenario: default

- **WHEN** the tile renders with only `icon`
- **THEN** it shows the icon centered in a square tile with rounded corners
- **AND** it is outline, neutral and md
- **AND** the icon takes the tile's icon size, whatever its own size (`--icon-tile-icon-size`)

### Requirement: Icon

The tile MUST render empty when `icon` is not given.

#### Scenario: with icon none

- **WHEN** the tile renders without `icon`
- **THEN** it is an empty tile

### Requirement: Variant

The tile MUST style its border, background and icon after `variant`: `solid`, `outline`, `soft`, `subtle`, `frame` or `elevated`. An unknown variant MUST fall back to outline.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** it has no visible border
- **AND** it is filled with the color, with its icon in the color's foreground

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the text tone at 40%
- **AND** it has no background, with its icon in the text tone

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border
- **AND** its background is the color at 10%, with its icon in the text tone

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the text tone at 20%
- **AND** its background is the color at 10%, with its icon in the text tone

#### Scenario: with variant frame

- **WHEN** `variant` is `frame`
- **THEN** it has a border in the border color and a background muted at 50%
- **AND** an inner tile in the card color sits inset from its edge, with its own border and a light shadow
- **AND** its icon is in the text color, not the color

#### Scenario: with variant elevated

- **WHEN** `variant` is `elevated`
- **THEN** it has a 2px border in the page background, 1px in dark mode
- **AND** it has a drop shadow
- **AND** with neutral, its background is muted and its icon dark (`--accent-foreground`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like outline

### Requirement: Color

The tile MUST take its color from the theme token named by `color`: the color `--<color>`, its foreground `--<color>-foreground` for icons over the color, and its text tone `--<color>-text` for icons on the page. A value that is not a token name MUST fall back to neutral, and so MUST a token the theme does not define. An elevated tile MUST be filled with any color but neutral, and muted with neutral or a value that falls back to it.

#### Scenario: with color primary

- **WHEN** `color` is `primary`
- **THEN** it uses the `--primary` token

#### Scenario: with color neutral

- **WHEN** `color` is `neutral`
- **THEN** it uses the `--neutral` token

#### Scenario: with color info

- **WHEN** `color` is `info`
- **THEN** it uses the `--info` token

#### Scenario: with color success

- **WHEN** `color` is `success`
- **THEN** it uses the `--success` token

#### Scenario: with color warning

- **WHEN** `color` is `warning`
- **THEN** it uses the `--warning` token

#### Scenario: with color error

- **WHEN** `color` is `error`
- **THEN** it uses the `--error` token

#### Scenario: with color custom token

- **WHEN** `color` names a token of the user's own, like `custom`
- **THEN** it uses `--custom`, `--custom-foreground` and `--custom-text`
- **AND** it is neutral where `--custom` is not defined

#### Scenario: with color not a token

- **WHEN** `color` is a CSS color, like `#db2777`
- **THEN** it is neutral

#### Scenario: with color primary and variant elevated

- **WHEN** `variant` is `elevated` and `color` is `primary`
- **THEN** it is filled with the color, with its icon in the color's foreground

#### Scenario: with color blank and variant elevated

- **WHEN** `variant` is `elevated` and `color` is blank, like `'  '`
- **THEN** it is neutral: its background is muted

#### Scenario: with color not a token and variant elevated

- **WHEN** `variant` is `elevated` and `color` is a CSS color, like `#db2777`
- **THEN** it is neutral: its background is muted

### Requirement: Size

The tile MUST set its size and its icon's size after `size`: `xs`, `sm`, `md`, `lg` or `xl`. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** the tile is 24px and the icon 14px

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** the tile is 32px and the icon 16px

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** the tile is 40px and the icon 18px

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** the tile is 48px and the icon 22px

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** the tile is 56px and the icon 28px

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it is md

### Requirement: Slots

The tile MUST render the `default` slot in place of the icon. The slot MUST win over `icon`.

#### Scenario: with default slot (icon prop is ignored)

- **WHEN** the default slot is given along with `icon`
- **THEN** the slot content shows in place of the icon

#### Scenario: with default slot

- **WHEN** the default slot is given without `icon`
- **THEN** the slot content shows in place of the icon

### Requirement: Anatomy

The icon tile anatomy MUST have one part, the root, rendered as a `span`.

#### Scenario: root is a span

- **WHEN** the root part renders
- **THEN** it is a `span`
