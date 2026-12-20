# Icon

## Purpose

An outlined drawing from the icon set, sized after the theme and colored like the text around it or a theme color.

## Requirements

### Requirement: Base

Every icon MUST render as an outlined svg in a 24 by 24 box that does not shrink, its lines in the current text color with round ends.

#### Scenario: every icon

- **WHEN** the icon renders, whatever its props
- **THEN** it is an svg in a 24 by 24 box (`viewBox="0 0 24 24"`) that does not shrink (`shrink-0`)
- **AND** it is outlined, not filled (`fill="none"`), its lines in the current text color (`stroke="currentColor"`) with round ends and joins (`stroke-linecap="round"`, `stroke-linejoin="round"`)

### Requirement: Prop name

The icon MUST draw the drawing of the icon set named by `name`. A name that is not in the set MUST draw nothing.

#### Scenario: with name check

- **WHEN** `name` is `check`
- **THEN** it draws the check

#### Scenario: with name unknown

- **WHEN** `name` is not an icon, like `unknown`
- **THEN** it is an empty svg, with nothing drawn

### Requirement: Prop size

The icon MUST set its width and height after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it is the smallest (`size-3`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it is small (`size-4`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it is medium (`size-5`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it is large (`size-6`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it is the largest (`size-7`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Prop color

The icon MUST take the color of the text around it by default. When `color` names a token, it MUST set it on its root as `--icon-color` (the fill `--<color>`), `--icon-color-foreground` (`--<color>-foreground`) and `--icon-color-text` (`--<color>-text`), and draw in the text tone. A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it. An empty or blank `color`, or a value that is not a token name, like a CSS color, MUST leave the text color.

#### Scenario: with color empty

- **WHEN** `color` is not given, or blank like `'  '`
- **THEN** it takes the color of the text around it, with no color variables

#### Scenario: with color primary

- **WHEN** `color` is `primary`
- **THEN** `--icon-color`, `--icon-color-foreground` and `--icon-color-text` are `--primary`, `--primary-foreground` and `--primary-text`
- **AND** it draws in the text tone (`text-(--icon-color-text)`)

#### Scenario: with color neutral

- **WHEN** `color` is `neutral`
- **THEN** it draws in the `--neutral` tokens' text tone

#### Scenario: with color info

- **WHEN** `color` is `info`
- **THEN** it draws in the `--info` tokens' text tone

#### Scenario: with color success

- **WHEN** `color` is `success`
- **THEN** it draws in the `--success` tokens' text tone

#### Scenario: with color warning

- **WHEN** `color` is `warning`
- **THEN** it draws in the `--warning` tokens' text tone

#### Scenario: with color error

- **WHEN** `color` is `error`
- **THEN** it draws in the `--error` tokens' text tone

#### Scenario: with color custom token

- **WHEN** `color` names a token of the user's own, like `custom`
- **THEN** it uses `--custom`, `--custom-foreground` and `--custom-text`
- **AND** where the theme does not define `--custom`, it is primary

#### Scenario: with color not a token

- **WHEN** `color` is a CSS color, like `#db2777`
- **THEN** it looks like empty

### Requirement: Prop stroke

The icon MUST draw its lines with the width in `stroke`, read as a number, 2 by default. A value that is not a positive number MUST fall back to 2.

#### Scenario: with stroke 2

- **WHEN** `stroke` is `2` or not given
- **THEN** its lines are 2 wide (`stroke-width="2"`)

#### Scenario: with stroke 1.5

- **WHEN** `stroke` is `1.5`
- **THEN** its lines are thinner (`stroke-width="1.5"`)

#### Scenario: with stroke numeric string

- **WHEN** `stroke` is the string `'3'`
- **THEN** it is read as a number: its lines are thicker (`stroke-width="3"`)

#### Scenario: with stroke 0

- **WHEN** `stroke` is `0`
- **THEN** it looks like 2

#### Scenario: with stroke negative

- **WHEN** `stroke` is `-1`
- **THEN** it looks like 2

#### Scenario: with stroke not a number

- **WHEN** `stroke` is not a number, like `thick`
- **THEN** it looks like 2

### Requirement: Behavior announcements

With an `aria-label` or `aria-labelledby`, the icon MUST be announced as one image named by it. Without either it MUST be hidden from screen readers. A `role` or `aria-hidden` passed to it MUST be ignored.

#### Scenario: an icon without a name is hidden

- **WHEN** the icon renders without `aria-label` or `aria-labelledby`
- **THEN** it is decorative, hidden from screen readers (`aria-hidden="true"`), with no role

#### Scenario: a named icon is an image

- **WHEN** the icon renders with `aria-label` or `aria-labelledby`
- **THEN** it is announced as one image named by it (`role="img"`), not hidden

#### Scenario: an icon ignores a role and aria-hidden of its own

- **WHEN** the icon renders with a `role` or `aria-hidden` of its own
- **THEN** they are ignored: only its name decides its role and whether it is hidden
