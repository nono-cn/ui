# Bubble

## Purpose

A chat message: a text in a rounded bubble, aligned to either side of its row, with optional reactions on one of its edges, in the variants and colors of the theme.

## Requirements

### Requirement: Base

Every bubble MUST render as a `div` as wide as its content, up to 80% of its row, that holds its content in a column. Its content MUST have a border and small text that wraps long words.

#### Scenario: every bubble

- **WHEN** the bubble renders, whatever its props
- **THEN** it is a `div`
- **AND** it is a column (`flex flex-col`)
- **AND** it is as wide as its content (`w-fit`)
- **AND** it is never wider than 80% of its row (`max-w-[80%]`)
- **AND** its content is never wider than the bubble (`max-w-full`)
- **AND** its content has a border (`border`)
- **AND** its text is small (`text-sm`)
- **AND** its text is aligned to the start, whatever the alignment around it (`text-start`)
- **AND** its long words wrap (`break-words`)

### Requirement: Prop text

The bubble MUST render `text` in its content. An empty or missing `text` MUST leave the content empty.

#### Scenario: with text

- **WHEN** `text` is `Can you send me the report?`
- **THEN** the content shows Can you send me the report?

#### Scenario: with text empty

- **WHEN** `text` is empty or not given
- **THEN** the content renders, empty

### Requirement: Prop variant

The bubble MUST style its content's shape, border, background and text after `variant`: `solid`, `outline`, `subtle`, `soft` or `plain`, soft by default. Where its content can be pressed, its background MUST change on hover and press. An unknown variant MUST fall back to soft.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** its content has rounded corners and padding (`rounded-2xl px-3 py-2`)
- **AND** it has no visible border (`border-transparent`)
- **AND** its background is the color (`bg-(--bubble-color)`)
- **AND** its text is in the color's foreground (`text-(--bubble-color-foreground)`)
- **AND** when pressable, its background is the color at 90% on hover (`pressable:hover:bg-(--bubble-color)/90`)
- **AND** when pressable, its background is the color at 80% on press (`pressable:active:bg-(--bubble-color)/80`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** its content has rounded corners and padding (`rounded-2xl px-3 py-2`)
- **AND** it has a border in the text tone at 40% (`border-(--bubble-color-text)/40`)
- **AND** it has no background (`bg-transparent`)
- **AND** its text is in the text tone (`text-(--bubble-color-text)`)
- **AND** when pressable, its background is the color at 10% on hover (`pressable:hover:bg-(--bubble-color)/10`)
- **AND** when pressable, its background is the color at 20% on press (`pressable:active:bg-(--bubble-color)/20`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** its content has rounded corners and padding (`rounded-2xl px-3 py-2`)
- **AND** it has a border in the text tone at 20% (`border-(--bubble-color-text)/20`)
- **AND** its background is the color at 10% (`bg-(--bubble-color)/10`)
- **AND** its text is in the text tone (`text-(--bubble-color-text)`)
- **AND** when pressable, its background is the color at 15% on hover (`pressable:hover:bg-(--bubble-color)/15`)
- **AND** when pressable, its background is the color at 25% on press (`pressable:active:bg-(--bubble-color)/25`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** its content has rounded corners and padding (`rounded-2xl px-3 py-2`)
- **AND** it has no visible border (`border-transparent`)
- **AND** its background is the color at 10% (`bg-(--bubble-color)/10`)
- **AND** its text is in the text tone (`text-(--bubble-color-text)`)
- **AND** when pressable, its background is the color at 20% on hover (`pressable:hover:bg-(--bubble-color)/20`)
- **AND** when pressable, its background is the color at 30% on press (`pressable:active:bg-(--bubble-color)/30`)

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** its content has square corners and no padding (`rounded-none p-0`)
- **AND** it has no visible border (`border-transparent`)
- **AND** it has no background (`bg-transparent`)
- **AND** its text is in the text tone (`text-(--bubble-color-text)`)
- **AND** when pressable, its background is the color at 10% on hover (`pressable:hover:bg-(--bubble-color)/10`)
- **AND** when pressable, its background is the color at 20% on press (`pressable:active:bg-(--bubble-color)/20`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not given, or not a variant, like `ghost`
- **THEN** it looks like soft

### Requirement: Prop color

The bubble MUST take its color from the token named by `color`, primary by default, and set it on its root as `--bubble-color` (the fill `--<color>`), `--bubble-color-foreground` (`--<color>-foreground`) and `--bubble-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; an empty value or one that is not a token name, like a CSS color, MUST fall back to primary.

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

- **WHEN** `color` is not given, empty, or is not a token of the theme, like `missing` or `#db2777`
- **THEN** it looks like primary

### Requirement: Prop align

The bubble MUST sit at the side of its row given by `align`, `start` or `end`, start by default, and pass it to `BubbleRoot`. An unknown align MUST fall back to start, also in what `BubbleRoot` receives.

#### Scenario: with align start

- **WHEN** `align` is `start`
- **THEN** it sits at the start of its row, even in a column that centers what it holds (`me-auto`)
- **AND** its content sits at its start when the reactions are wider (`items-start`)

#### Scenario: with align end

- **WHEN** `align` is `end`
- **THEN** `BubbleRoot` receives it
- **AND** it sits at the end of its row, even in a column that centers what it holds (`ms-auto`)
- **AND** its content sits at its end when the reactions are wider (`items-end`)

#### Scenario: with align unknown

- **WHEN** `align` is not given, or not an align, like `center`
- **THEN** `BubbleRoot` receives `start`
- **AND** it looks like start

### Requirement: Prop reactionsSide

With the reactions slot, the bubble MUST place its reactions over the edge of its content given by `reactionsSide`, `top` or `bottom`, bottom by default, and pass the side to `BubbleReactions`. An unknown side MUST fall back to bottom, also in what `BubbleReactions` receives.

#### Scenario: with reactionsSide top

- **WHEN** `reactionsSide` is `top` and the reactions slot is given
- **THEN** `BubbleReactions` receives it as `side`
- **AND** the reactions show above the content and overlap its top edge (`order-first -mb-2`)

#### Scenario: with reactionsSide bottom

- **WHEN** `reactionsSide` is `bottom` and the reactions slot is given
- **THEN** the reactions show below the content and overlap its bottom edge (`-mt-2`)

#### Scenario: with reactionsSide unknown

- **WHEN** `reactionsSide` is not given, or not a side, like `left`, and the reactions slot is given
- **THEN** `BubbleReactions` receives `bottom` as `side`
- **AND** it looks like bottom

### Requirement: Prop reactionsAlign

With the reactions slot, the bubble MUST place its reactions near the end of that edge given by `reactionsAlign`, `start` or `end`, end by default, and pass it to `BubbleReactions`. An unknown value MUST fall back to end, also in what `BubbleReactions` receives.

#### Scenario: with reactionsAlign start

- **WHEN** `reactionsAlign` is `start` and the reactions slot is given
- **THEN** `BubbleReactions` receives it as `align`
- **AND** the reactions sit near the start of the edge (`ms-3 self-start`)

#### Scenario: with reactionsAlign end

- **WHEN** `reactionsAlign` is `end` and the reactions slot is given
- **THEN** the reactions sit near the end of the edge (`me-3 self-end`)

#### Scenario: with reactionsAlign unknown

- **WHEN** `reactionsAlign` is not given, or not an align, like `center`, and the reactions slot is given
- **THEN** `BubbleReactions` receives `end` as `align`
- **AND** it looks like end

### Requirement: Prop as

The bubble MUST render its content as the element or component named by `as`, native or your own, a `div` by default. Where the content can be pressed, a link with an `href` or an enabled button, it MUST show it, and show when it has the keyboard focus. Content that is `disabled` or `aria-disabled` MUST look disabled and MUST NOT look pressable.

#### Scenario: with as

- **WHEN** `as` names an element, like `p`, `blockquote` or `button`, or a component
- **THEN** the content is that element or component, with the message inside it

#### Scenario: without as

- **WHEN** `as` is not given
- **THEN** the content is a `div`

#### Scenario: with pressable content

- **WHEN** `as` is `button`, or `a` with an `href`
- **THEN** it shows a pointer (`pressable:cursor-pointer`)
- **AND** its colors and its ring change smoothly (`pressable:transition-[color,background-color,border-color,box-shadow]`)
- **AND** focused from the keyboard, it has a border in the text tone (`focus-visible:border-(--bubble-color-text)`)
- **AND** focused from the keyboard, it has a ring in the text tone at 30%, with no outline (`outline-none focus-visible:ring-[3px] focus-visible:ring-(--bubble-color-text)/30`)

#### Scenario: with content that cannot be pressed

- **WHEN** `as` is `p`, or `a` without an `href`
- **THEN** it shows no pointer
- **AND** its background does not change on hover

#### Scenario: with disabled content

- **WHEN** `as` is `button` with `disabled`, or `as` is `button`, or `a` with an `href`, with `aria-disabled="true"`
- **THEN** it shows a not-allowed cursor (`disabled:cursor-not-allowed aria-disabled:cursor-not-allowed`)
- **AND** its background does not change on hover
- **AND** it is faded (`disabled:opacity-50 aria-disabled:opacity-50`)

### Requirement: Slot default

The `default` slot MUST render in the content, in place of `text`.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `text`
- **THEN** the slot content shows in the content, in place of the text

### Requirement: Slot reactions

The `reactions` slot MUST render in a pill over an edge of the content, which MUST render only when the slot is given. The bubble MUST grow to hold the pill, without widening its content.

#### Scenario: with reactions slot

- **WHEN** the reactions slot is given
- **THEN** the slot content shows in a `div`, after the content and not inside it
- **AND** it is a row with a small gap, centered vertically (`inline-flex items-center gap-1`)
- **AND** it is a pill (`min-h-6 rounded-full px-2`)
- **AND** it is over the content, not behind it (`z-10`)
- **AND** it stays under what covers the bubble, even with its `z-index` (`isolate` on the bubble)
- **AND** it has a border (`border border-border`)
- **AND** it has a light shadow, and a ring in the card color that sets it off (`shadow-xs ring-2 ring-card`)
- **AND** it has the card background and text (`bg-card text-card-foreground`)
- **AND** its text is extra small (`text-xs`)
- **AND** its text stays on one line (`whitespace-nowrap`)

#### Scenario: with reactions slot wider than the content

- **WHEN** the reactions slot is wider than the content, and taller than a line
- **THEN** the bubble is wide enough to hold the reactions
- **AND** it is tall enough to hold them
- **AND** its content is as wide as without them

#### Scenario: with reactions slot and a button

- **WHEN** the reactions slot has a button
- **THEN** the pill has no padding around it (`has-[button]:p-0`)

#### Scenario: without reactions slot

- **WHEN** the reactions slot is not given
- **THEN** there are no reactions
- **AND** the bubble is as tall as its content
