# Bubble

## Purpose

A chat message: a text in a rounded bubble, aligned to either side of its row, with optional reactions on one of its edges, in the variants and colors of the theme.

## Requirements

### Requirement: Default

The bubble MUST render its text in a div, soft, primary and aligned to the start when no other props are given, with no room for reactions. Long words MUST wrap.

#### Scenario: default

- **WHEN** the bubble renders with only a text
- **THEN** it shows the text in a div, in 14px text
- **AND** it is soft, primary and aligned to the start
- **AND** it has no reactions node and no room for them
- **AND** long words wrap

### Requirement: Variant

The bubble MUST style its shape, border, background, text and width after `variant`: `solid`, `outline`, `subtle`, `soft` or `plain`. When it is pressable (a button or a link), its background MUST change on hover and press. An unknown variant MUST fall back to soft.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** it has rounded corners, 12px side padding and 8px top and bottom padding
- **AND** it has no visible border
- **AND** it is filled with the color, with its text in the color's foreground
- **AND** it is up to 80% of its row wide
- **AND** when pressable, its background is the color at 90% on hover and at 80% on press

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has rounded corners, 12px side padding and 8px top and bottom padding
- **AND** it has a border in the text tone at 40%
- **AND** it has no background, with its text in the text tone
- **AND** it is up to 80% of its row wide
- **AND** when pressable, its background is the color at 10% on hover and at 20% on press

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has rounded corners, 12px side padding and 8px top and bottom padding
- **AND** it has a border in the text tone at 20%
- **AND** its background is the color at 10%, with its text in the text tone
- **AND** it is up to 80% of its row wide
- **AND** when pressable, its background is the color at 15% on hover and at 25% on press

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has rounded corners, 12px side padding and 8px top and bottom padding
- **AND** it has no visible border
- **AND** its background is the color at 10%, with its text in the text tone
- **AND** it is up to 80% of its row wide
- **AND** when pressable, its background is the color at 20% on hover and at 30% on press

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has square corners and no padding
- **AND** it has no visible border and no background
- **AND** its text is in the text tone
- **AND** it can be as wide as its row
- **AND** when pressable, its background is the color at 10% on hover and at 20% on press

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like soft

### Requirement: Color

The bubble MUST take its color from the theme token named by `color`: the color `--<color>`, its foreground `--<color>-foreground` for text over the color, and its text tone `--<color>-text` for text on the page. A value that is not a token name MUST fall back to primary, and so MUST a token the theme does not define.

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

### Requirement: Align

The bubble MUST sit at the side of its row given by `align`, `start` or `end`, and mark it in `data-align`. An unknown align MUST fall back to start.

#### Scenario: with align start

- **WHEN** `align` is `start`
- **THEN** it sits at the start of its row
- **AND** it is marked as start (`data-align="start"`)

#### Scenario: with align end

- **WHEN** `align` is `end`
- **THEN** it sits at the end of its row
- **AND** it is marked as end (`data-align="end"`)

#### Scenario: with align unknown

- **WHEN** `align` is not an align, like `center`
- **THEN** it is aligned to the start

### Requirement: ReactionsSide

The bubble MUST place its reactions over the edge given by `reactionsSide`, `top` or `bottom`, leave room for them outside the content, and mark the side in `data-side`. An unknown side MUST fall back to bottom.

#### Scenario: with reactionsSide top

- **WHEN** `reactionsSide` is `top` and the reactions slot is given
- **THEN** it leaves 16px of room above the content
- **AND** the reactions overlap the top edge of the content by 8px
- **AND** they are marked as top (`data-side="top"`)

#### Scenario: with reactionsSide bottom

- **WHEN** `reactionsSide` is `bottom` and the reactions slot is given
- **THEN** it leaves 16px of room below the content
- **AND** the reactions overlap the bottom edge of the content by 8px
- **AND** they are marked as bottom (`data-side="bottom"`)

#### Scenario: with reactionsSide unknown

- **WHEN** `reactionsSide` is not a side, like `left`
- **THEN** the reactions are on the bottom

### Requirement: ReactionsAlign

The bubble MUST place its reactions near the corner given by `reactionsAlign`, `start` or `end`, and mark it in `data-align`. An unknown value MUST fall back to end.

#### Scenario: with reactionsAlign start

- **WHEN** `reactionsAlign` is `start` and the reactions slot is given
- **THEN** the reactions sit 12px from the start edge
- **AND** they are marked as start (`data-align="start"`)

#### Scenario: with reactionsAlign end

- **WHEN** `reactionsAlign` is `end` and the reactions slot is given
- **THEN** the reactions sit 12px from the end edge
- **AND** they are marked as end (`data-align="end"`)

#### Scenario: with reactionsAlign unknown

- **WHEN** `reactionsAlign` is not an align, like `center`
- **THEN** the reactions are near the end corner

### Requirement: As

The bubble MUST render its content as the element given by `as`. A button or a link MUST be pressable, with its keyboard focus shown in its color.

#### Scenario: with as button

- **WHEN** `as` is `button` and `type` is `button`
- **THEN** the bubble is a button
- **AND** attrs reach it (`type="button"`)
- **AND** it has a pointer cursor and a stronger background on hover and press
- **AND** keyboard focus shows a border in the text tone and a 3px ring in the text tone at 30%

### Requirement: Slots

The bubble MUST render the `default` slot in place of the text, and the `reactions` slot in a pill on its edge. The default slot MUST win over `text`.

#### Scenario: with default slot (text prop is ignored)

- **WHEN** the default slot is given along with `text`
- **THEN** the slot content shows in place of the text

#### Scenario: with default slot

- **WHEN** the default slot is given without `text`
- **THEN** the slot content shows in place of the text

#### Scenario: with reactions slot

- **WHEN** the reactions slot is given
- **THEN** the slot content shows in a rounded pill on the bottom end edge of the bubble
- **AND** the pill has a border, the card background, 12px text and a light shadow

### Requirement: Anatomy

The bubble anatomy MUST have three parts: the root, the content and the reactions, each rendered as a `div`. The root MUST mark its align in `data-align`, start by default. The reactions MUST mark their side in `data-side`, bottom by default, and their align in `data-align`, end by default.

#### Scenario: root is at the start by default

- **WHEN** the root part renders without `align`
- **THEN** it is marked as start (`data-align="start"`)

#### Scenario: reactions are at the end of the bottom edge by default

- **WHEN** the reactions part renders without `side` or `align`
- **THEN** it is marked as bottom (`data-side="bottom"`)
- **AND** it is marked as end (`data-align="end"`)
