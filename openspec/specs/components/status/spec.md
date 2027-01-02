# Status

## Purpose

A round dot that tells a state at a glance, with an optional ping ring and an icon inside, in the colors and sizes of the theme.

## Requirements

### Requirement: Base

Every status MUST render as a `span` centered on its line of text: a round dot filled with its color, that centers what it holds and does not shrink. An icon placed right in it, from `icon` or the default slot, MUST be at 80% of its size, whatever its own size.

#### Scenario: every status

- **WHEN** the status renders, whatever its props
- **THEN** it is a `span`
- **AND** it sits in a line of text, centered on it (`inline-flex align-middle`)
- **AND** it does not shrink (`shrink-0`)
- **AND** it centers its content (`items-center justify-center`)
- **AND** it is round (`rounded-full`)
- **AND** it is filled with the color (`bg-(--status-color)`)
- **AND** its content is in the color's foreground (`text-(--status-color-foreground)`)

#### Scenario: with an icon in it

- **WHEN** the status holds an icon, from `icon` or an `Icon` with `size` `xl` in the default slot
- **THEN** the icon is 80% of the size of the dot, not as big as its own size (`[&>svg]:size-4/5`)

### Requirement: Prop color

The status MUST take its color from the token named by `color`, neutral by default, and set it on its root as `--status-color` (the fill `--<color>`), `--status-color-foreground` (`--<color>-foreground`) and `--status-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to neutral for the fill, with its foreground and text tone derived from it; an empty value or one that is not a token name, like a CSS color, MUST fall back to neutral.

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
- **THEN** it looks like neutral

### Requirement: Prop size

The status MUST set the size of its dot after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** the dot is the smallest (`size-1.5`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** the dot is small (`size-2`)

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** the dot is medium (`size-2.5`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** the dot is large (`size-3`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** the dot is the largest (`size-3.5`)

#### Scenario: with size unknown

- **WHEN** `size` is not given, or not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Prop pulse

The status MUST show a ping ring over its dot and behind its content, in its color, when `pulse` is true, false by default. The ring MUST stay still when the user prefers reduced motion.

#### Scenario: with pulse

- **WHEN** `pulse` is true
- **THEN** there is a ping ring inside the dot, a `span`
- **AND** it grows and fades (`animate-ping`)
- **AND** it stays still when the user prefers reduced motion (`motion-safe:animate-ping`)
- **AND** it covers the dot (`relative` on the dot, `absolute inset-0` on the ring)
- **AND** it is over the fill of the dot, not behind it (`isolate` on the dot)
- **AND** it is round (`rounded-full`)
- **AND** it is in the color at 75% (`bg-(--status-color) opacity-75`)

#### Scenario: with pulse and content

- **WHEN** `pulse` is true, with an `icon` or the default slot
- **THEN** the ring stays behind the icon or the slot content (`-z-1`)

#### Scenario: without pulse

- **WHEN** `pulse` is false or not given
- **THEN** there is no ping ring

### Requirement: Prop icon

The status MUST show `icon` inside its dot. Without `icon`, there MUST be no icon.

#### Scenario: with icon

- **WHEN** `icon` is `check`
- **THEN** the check icon shows inside the dot

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given
- **THEN** there is no icon

### Requirement: Prop ui

Every attribute a function of `ui` gives MUST reach its node, and no other, over the one the node already has. The ones a node excludes MUST NOT reach it.

#### Scenario: with ui

- **WHEN** a function of `ui` gives attributes, new ones like `data-*` or ones its node already has
- **THEN** `ui.root` reaches only the root, except the props of `StatusRoot` other than `aria-label` and `aria-labelledby`
- **AND** `ui.ping` reaches only the ping ring
- **AND** `ui.icon` reaches only our `Icon`, except the props of `Icon`, `role` and `aria-hidden`

### Requirement: Attrs

Every attribute given to the status MUST reach its root, and no other node, over the one the root already has, except `role` and `aria-hidden`: the name of the root decides them. The ones of `ui.root` MUST win over them.

#### Scenario: with attrs

- **WHEN** the status is given attributes, new ones like `id` or ones its root already has like `class`
- **THEN** they reach only the root, except `role` and `aria-hidden`
- **AND** the ones that `ui.root` gives too are the ones of `ui.root`

### Requirement: Slot default

The status MUST show the `default` slot inside its dot, in place of `icon`, and without `icon` too.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `icon`
- **THEN** the dot shows the slot, without the icon
