# Status

## Purpose

A round dot that tells a state at a glance, with an optional ping ring and an icon inside, in the colors and sizes of the theme.

## Requirements

### Requirement: Common

Every status MUST render as a round dot filled with its color that centers what it holds and does not shrink.

#### Scenario: every status

- **WHEN** the status renders, whatever its props
- **THEN** it is a round dot that centers its content and does not shrink (`relative inline-flex shrink-0 items-center justify-center rounded-full`)
- **AND** it is filled with the color, with its content in the color's foreground (`bg-(--status-color) text-(--status-color-foreground)`)

### Requirement: Color

The status MUST take its color from the token named by `color`, neutral by default, and set it on its root as `--status-color` (the fill `--<color>`), `--status-color-foreground` (`--<color>-foreground`) and `--status-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to neutral for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to neutral.

#### Scenario: with color primary

- **WHEN** `color` is `primary`
- **THEN** it uses the `--primary` tokens

#### Scenario: with color neutral

- **WHEN** `color` is `neutral` or not given
- **THEN** `--status-color`, `--status-color-foreground` and `--status-color-text` are `--neutral`, `--neutral-foreground` and `--neutral-text`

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

### Requirement: Size

The status MUST set the size of its dot after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** the dot is the smallest (`size-1.5`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** the dot is small (`size-2`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** the dot is medium (`size-2.5`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** the dot is large (`size-3`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** the dot is the largest (`size-3.5`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Pulse

The status MUST show a ping ring over its dot, in its color, when `pulse` is true, false by default.

#### Scenario: with pulse

- **WHEN** `pulse` is true
- **THEN** a round ring in the color at 75% covers the dot and grows and fades (`absolute inset-0 animate-ping rounded-full bg-(--status-color) opacity-75`)

#### Scenario: without pulse

- **WHEN** `pulse` is false or not given
- **THEN** there is no ping ring

### Requirement: Icon

The status MUST show `icon` inside its dot, above the ping ring, at 80% of its size. Without `icon`, the dot MUST be empty.

#### Scenario: with icon

- **WHEN** `icon` is `check` and `size` is `xl`
- **THEN** the check icon shows inside the dot, above the ping ring, at 80% of its size (`relative size-4/5`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given
- **THEN** there is no icon

### Requirement: Slots

The `default` slot MUST render inside the dot, in place of the icon.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `icon`
- **THEN** the slot content shows inside the dot, in place of the icon

### Requirement: Announcements

Without `aria-label` or `aria-labelledby`, the status MUST be hidden from screen readers. With either, it MUST be announced as an image named by it. A `role` or `aria-hidden` passed to it MUST be ignored.

#### Scenario: a status without a label is hidden

- **WHEN** the status renders without `aria-label` or `aria-labelledby`
- **THEN** it is hidden from screen readers (`aria-hidden="true"`)

#### Scenario: a labelled status is an image

- **WHEN** the status renders with `aria-label` Online
- **THEN** it is announced as an image named Online (`role="img"`, `aria-label="Online"`)

### Requirement: Anatomy

The status anatomy MUST have two parts, the root and the ping, each rendered as a `span`. Without `aria-label` or `aria-labelledby` the root MUST be hidden from screen readers; with either it MUST be an image named by it. The `role` and `aria-hidden` passed to it MUST be ignored.

#### Scenario: root is hidden without a label

- **WHEN** the root part renders without `aria-label` or `aria-labelledby`
- **THEN** it is hidden (`aria-hidden="true"`), with no role

#### Scenario: root is an image named by aria-label

- **WHEN** the root part renders with `aria-label`
- **THEN** it is an image (`role="img"`), not hidden, and keeps the `aria-label`

#### Scenario: root is an image named by aria-labelledby

- **WHEN** the root part renders with `aria-labelledby`
- **THEN** it is an image (`role="img"`), not hidden, and keeps the `aria-labelledby`
