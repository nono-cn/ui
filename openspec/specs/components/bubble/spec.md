# Bubble

## Purpose

A chat message: a text in a rounded bubble, aligned to either side of its row, with optional reactions on one of its edges, in the variants and colors of the theme.

## Requirements

### Requirement: Common

Every bubble MUST render as a box as wide as its content, holding its content in a column, with small text that wraps long words.

#### Scenario: every bubble

- **WHEN** the bubble renders, whatever its props
- **THEN** it is a column as wide as its content that can shrink in its row (`relative flex w-fit min-w-0 flex-col`)
- **AND** its content has a border and small text, aligned to the start, that wraps long words (`border text-start text-sm break-words`)
- **AND** it is marked with its align (`data-align`)

### Requirement: Text

The bubble MUST render `text` in its content. An empty or missing `text` MUST leave the content empty.

#### Scenario: with text

- **WHEN** `text` is `Can you send me the report?`
- **THEN** the content shows Can you send me the report?

#### Scenario: with text empty

- **WHEN** `text` is empty or not given
- **THEN** the content renders, empty

### Requirement: Variant

The bubble MUST style its content's shape, border, background and text, and its width, after `variant`: `solid`, `outline`, `subtle`, `soft` or `plain`, soft by default. When it is pressable, a button or a link, its background MUST change on hover and press. An unknown variant MUST fall back to soft.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** its content has rounded corners and padding (`rounded-2xl px-3 py-2`)
- **AND** it has no visible border (`border-transparent`)
- **AND** it is filled with the color, with its text in the color's foreground (`bg-(--bubble-color) text-(--bubble-color-foreground)`)
- **AND** it is up to 80% of its row wide (`max-w-[80%]`)
- **AND** when pressable, its background is the color at 90% on hover and at 80% on press (`pressable:hover:bg-(--bubble-color)/90 pressable:active:bg-(--bubble-color)/80`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** its content has rounded corners and padding (`rounded-2xl px-3 py-2`)
- **AND** it has a border in the text tone at 40% (`border-(--bubble-color-text)/40`)
- **AND** it has no background, with its text in the text tone (`bg-transparent text-(--bubble-color-text)`)
- **AND** it is up to 80% of its row wide (`max-w-[80%]`)
- **AND** when pressable, its background is the color at 10% on hover and at 20% on press (`pressable:hover:bg-(--bubble-color)/10 pressable:active:bg-(--bubble-color)/20`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** its content has rounded corners and padding (`rounded-2xl px-3 py-2`)
- **AND** it has a border in the text tone at 20% (`border-(--bubble-color-text)/20`)
- **AND** its background is the color at 10%, with its text in the text tone (`bg-(--bubble-color)/10 text-(--bubble-color-text)`)
- **AND** it is up to 80% of its row wide (`max-w-[80%]`)
- **AND** when pressable, its background is the color at 15% on hover and at 25% on press (`pressable:hover:bg-(--bubble-color)/15 pressable:active:bg-(--bubble-color)/25`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft` or not given
- **THEN** its content has rounded corners and padding (`rounded-2xl px-3 py-2`)
- **AND** it has no visible border (`border-transparent`)
- **AND** its background is the color at 10%, with its text in the text tone (`bg-(--bubble-color)/10 text-(--bubble-color-text)`)
- **AND** it is up to 80% of its row wide (`max-w-[80%]`)
- **AND** when pressable, its background is the color at 20% on hover and at 30% on press (`pressable:hover:bg-(--bubble-color)/20 pressable:active:bg-(--bubble-color)/30`)

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** its content has square corners and no padding (`rounded-none p-0`)
- **AND** it has no visible border and no background, with its text in the text tone (`border-transparent bg-transparent text-(--bubble-color-text)`)
- **AND** it can be as wide as its row (`max-w-full`)
- **AND** when pressable, its background is the color at 10% on hover and at 20% on press (`pressable:hover:bg-(--bubble-color)/10 pressable:active:bg-(--bubble-color)/20`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like soft

### Requirement: Color

The bubble MUST take its color from the token named by `color`, primary by default, and set it on its root as `--bubble-color` (the fill `--<color>`), `--bubble-color-foreground` (`--<color>-foreground`) and `--bubble-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** `--bubble-color`, `--bubble-color-foreground` and `--bubble-color-text` are `--primary`, `--primary-foreground` and `--primary-text`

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

- **WHEN** `color` names a token of the user's own, like `custom`
- **THEN** it uses `--custom`, `--custom-foreground` and `--custom-text`
- **AND** where the theme does not define `--custom`, it is primary

#### Scenario: with color not a token

- **WHEN** `color` is a CSS color, like `#db2777`
- **THEN** it is primary

### Requirement: Align

The bubble MUST sit at the side of its row given by `align`, `start` or `end`, start by default, and mark it in `data-align`. An unknown align MUST fall back to start.

#### Scenario: with align start

- **WHEN** `align` is `start` or not given
- **THEN** it sits at the start of its row (`me-auto`)
- **AND** it is marked as start (`data-align="start"`)

#### Scenario: with align end

- **WHEN** `align` is `end`
- **THEN** it sits at the end of its row (`ms-auto`)
- **AND** it is marked as end (`data-align="end"`)

#### Scenario: with align unknown

- **WHEN** `align` is not an align, like `center`
- **THEN** it looks like start

### Requirement: ReactionsSide

With the reactions slot, the bubble MUST place its reactions over the edge given by `reactionsSide`, `top` or `bottom`, bottom by default, leave room for them outside the content, and mark the side in `data-side`. An unknown side MUST fall back to bottom.

#### Scenario: with reactionsSide top

- **WHEN** `reactionsSide` is `top` and the reactions slot is given
- **THEN** it leaves room above the content (`pt-4`)
- **AND** the reactions overlap the top edge of the content (`bottom-[calc(100%-1.5rem)]`)
- **AND** they are marked as top (`data-side="top"`)

#### Scenario: with reactionsSide bottom

- **WHEN** `reactionsSide` is `bottom` or not given, and the reactions slot is given
- **THEN** it leaves room below the content (`pb-4`)
- **AND** the reactions overlap the bottom edge of the content (`top-[calc(100%-1.5rem)]`)
- **AND** they are marked as bottom (`data-side="bottom"`)

#### Scenario: with reactionsSide unknown

- **WHEN** `reactionsSide` is not a side, like `left`, and the reactions slot is given
- **THEN** it looks like bottom

### Requirement: ReactionsAlign

With the reactions slot, the bubble MUST place its reactions near the corner given by `reactionsAlign`, `start` or `end`, end by default, and mark it in `data-align`. An unknown value MUST fall back to end.

#### Scenario: with reactionsAlign start

- **WHEN** `reactionsAlign` is `start` and the reactions slot is given
- **THEN** the reactions sit near the start edge (`start-3`)
- **AND** they are marked as start (`data-align="start"`)

#### Scenario: with reactionsAlign end

- **WHEN** `reactionsAlign` is `end` or not given, and the reactions slot is given
- **THEN** the reactions sit near the end edge (`end-3`)
- **AND** they are marked as end (`data-align="end"`)

#### Scenario: with reactionsAlign unknown

- **WHEN** `reactionsAlign` is not an align, like `center`, and the reactions slot is given
- **THEN** it looks like end

### Requirement: As

The bubble MUST render its content as the element given by `as`, a `div` by default. A button or a link MUST be pressable, with its keyboard focus shown in its color, and a disabled one MUST look disabled.

#### Scenario: with as button

- **WHEN** `as` is `button` and `type` is `button`
- **THEN** the content is a button, and attrs reach it (`type="button"`)
- **AND** it has a pointer cursor and its colors change smoothly (`pressable:cursor-pointer pressable:transition-[color,background-color,border-color,box-shadow]`), with the hover and press background of its variant
- **AND** keyboard focus shows a border and a ring in the text tone (`focus-visible:border-(--bubble-color-text) focus-visible:ring-[3px] focus-visible:ring-(--bubble-color-text)/30`)
- **AND** when disabled, it is faded with a not-allowed cursor (`disabled:cursor-not-allowed disabled:opacity-50`)

### Requirement: Slots

The `default` slot MUST render in place of `text`. The `reactions` slot MUST render in a pill on an edge of the content, and the reactions node MUST render only when it is given.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `text`
- **THEN** the slot content shows in the content, in place of the text

#### Scenario: with reactions slot

- **WHEN** the reactions slot is given
- **THEN** the slot content shows in a rounded pill over an edge of the content, above it (`absolute z-10 inline-flex min-h-6 items-center gap-1 rounded-full px-2`)
- **AND** the pill has a border, the card background and text, and a light shadow, set off by a ring in the card color (`border border-border bg-card text-card-foreground shadow-xs ring-2 ring-card`)
- **AND** its text is extra small and on one line (`text-xs whitespace-nowrap`)
- **AND** it has no padding when it holds a button (`has-[button]:p-0`)

### Requirement: Anatomy

The bubble anatomy MUST have three parts, the root, the content and the reactions, each rendered as a `div`. The root MUST mark its align in `data-align`, start by default. The reactions MUST mark their side in `data-side`, bottom by default, and their align in `data-align`, end by default.

#### Scenario: root is at the start by default

- **WHEN** the root part renders without `align`
- **THEN** it is marked as start (`data-align="start"`)

#### Scenario: reactions are at the end of the bottom edge by default

- **WHEN** the reactions part renders without `side` or `align`
- **THEN** they are marked as bottom (`data-side="bottom"`) and end (`data-align="end"`)
