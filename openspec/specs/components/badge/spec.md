# Badge

## Purpose

A small label that marks or counts something: a text with optional icons on either side, in the variants, colors and sizes of the theme.

## Requirements

### Requirement: Default

The badge MUST render its label alone, solid, primary and md when no other props are given.

#### Scenario: default

- **WHEN** the badge renders with only a label
- **THEN** it shows the label alone, with no icons
- **AND** the label is medium weight and stays on one line
- **AND** it has rounded corners
- **AND** it is solid, primary and md

### Requirement: Label

The badge MUST render no label node when `label` is not given.

#### Scenario: with label none

- **WHEN** the badge renders without `label`
- **THEN** it is an empty badge, with no label node

### Requirement: Variant

The badge MUST style its border, background and text after `variant`: `solid`, `outline`, `plain`, `subtle` or `soft`. An unknown variant MUST fall back to solid.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** it has no visible border
- **AND** it is filled with the color, with its text in the color's foreground

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the text tone at 40%
- **AND** it has no background, with its text in the text tone

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border and no background
- **AND** its text is in the text tone

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the text tone at 20%
- **AND** its background is the color at 10%, with its text in the text tone

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border
- **AND** its background is the color at 10%, with its text in the text tone

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like solid

### Requirement: Color

The badge MUST take its color from the theme token named by `color`: the color `--<color>`, its foreground `--<color>-foreground` for text over the color, and its text tone `--<color>-text` for text on the page. A value that is not a token name MUST fall back to primary, and so MUST a token the theme does not define.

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
- **AND** it is primary where `--custom` is not defined

#### Scenario: with color not a token

- **WHEN** `color` is a CSS color, like `#db2777`
- **THEN** it is primary

### Requirement: Size

The badge MUST set its text size, side padding, gap and icon areas after `size`: `xs`, `sm`, `md`, `lg` or `xl`. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it has 12px text and 2px side padding
- **AND** its gap is 2px and its icon areas 12px

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it has 14px text and 2px side padding
- **AND** its gap is 2px and its icon areas 16px

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** it has 16px text and 4px side padding
- **AND** its gap is 4px and its icon areas 20px

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it has 18px text and 8px side padding
- **AND** its gap is 6px and its icon areas 24px

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it has 20px text and 10px side padding
- **AND** its gap is 8px and its icon areas 28px

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it is md

### Requirement: Icon

The badge MUST show `icon` before the label, filling its icon area.

#### Scenario: with icon

- **WHEN** `icon` is set with a label
- **THEN** the icon shows before the label, filling its area

### Requirement: TrailingIcon

The badge MUST show `trailingIcon` after the label, filling its icon area.

#### Scenario: with trailingIcon

- **WHEN** `trailingIcon` is set with a label
- **THEN** the icon shows after the label, filling its area

### Requirement: Slots

The badge MUST render the `default`, `leading` and `trailing` slots in place of the label, the icon and the trailing icon. A slot MUST win over the prop it replaces.

#### Scenario: with default slot (label prop is ignored)

- **WHEN** the default slot is given along with `label`
- **THEN** the slot content shows in place of the label text

#### Scenario: with default slot

- **WHEN** the default slot is given without `label`
- **THEN** the slot content shows in place of the label text

#### Scenario: with leading slot (icon prop is ignored)

- **WHEN** the leading slot is given along with `icon`
- **THEN** the slot content shows in place of the icon

#### Scenario: with leading slot

- **WHEN** the leading slot is given without `icon`
- **THEN** the slot content shows in place of the icon

#### Scenario: with trailing slot (trailingIcon prop is ignored)

- **WHEN** the trailing slot is given along with `trailingIcon`
- **THEN** the slot content shows in place of the trailing icon

#### Scenario: with trailing slot

- **WHEN** the trailing slot is given without `trailingIcon`
- **THEN** the slot content shows in place of the trailing icon

### Requirement: Anatomy

The badge anatomy MUST have one part, the root, rendered as a `span`.

#### Scenario: root is a span

- **WHEN** the root part renders
- **THEN** it is a `span`
