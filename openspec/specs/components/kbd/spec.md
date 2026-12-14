# Kbd

## Purpose

A keyboard key or shortcut, written the way the user's platform names its keys, in the variants, colors and sizes of the theme.

## Requirements

### Requirement: Default

The key MUST render `shortcut` uppercase and monospace, subtle, neutral and md, when no other props are given. Its text MUST read left to right on right-to-left pages.

#### Scenario: default

- **WHEN** the key renders with only `shortcut` set to `k`
- **THEN** it shows K, uppercase and monospace
- **AND** it has rounded corners
- **AND** its text is isolated so it reads left to right on right-to-left pages (U+2066…U+2069)
- **AND** it is subtle, neutral and md

### Requirement: Shortcut

The key MUST show `shortcut` with `mod` as the modifier key of the platform. Without a shortcut, or with an empty one, it MUST render empty.

#### Scenario: with shortcut mod+k

- **WHEN** `shortcut` is `mod+k`
- **THEN** mod shows as the platform's modifier: Ctrl+K in the test browser

#### Scenario: with shortcut none

- **WHEN** the key renders without `shortcut`
- **THEN** it is an empty key, with no text

#### Scenario: with shortcut empty

- **WHEN** `shortcut` is empty
- **THEN** it is an empty key, with no text

### Requirement: Variant

The key MUST style its border, background and text after `variant`: `solid`, `outline`, `soft` or `subtle`. An unknown variant MUST fall back to subtle.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** it has no visible border
- **AND** it is filled with the color, with its text in the color's foreground

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a border in the text tone at 40%
- **AND** it has no background, with its text in the text tone

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border
- **AND** its background is the color at 10%, with its text in the text tone

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a border in the text tone at 20%
- **AND** its background is the color at 10%, with its text in the text tone

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like subtle

### Requirement: Color

The key MUST take its color from the theme token named by `color`: the color `--<color>`, its foreground `--<color>-foreground` for text over the color, and its text tone `--<color>-text` for text on the page. A value that is not a token name MUST fall back to neutral, and so MUST a token the theme does not define.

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

### Requirement: Size

The key MUST set its height and text size after `size`: `sm`, `md` or `lg`. An unknown size MUST fall back to md.

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it is 16px tall with 10px text

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** it is 20px tall with 11px text

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it is 24px tall with 12px text

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it is md

### Requirement: Slots

The key MUST render the `default` slot in place of the shortcut text. The slot MUST win over `shortcut`.

#### Scenario: with default slot

- **WHEN** the default slot is given without `shortcut`
- **THEN** the slot content shows in place of the shortcut text

#### Scenario: with default slot (shortcut prop is ignored)

- **WHEN** the default slot is given along with `shortcut`
- **THEN** the slot content shows in place of the shortcut text

### Requirement: Slot props

The key MUST pass the `default` slot the shortcut as it would show it.

#### Scenario: default slot receives the text

- **WHEN** the default slot is given and `shortcut` is `mod+k`
- **THEN** the slot receives `text`, Ctrl+K in the test browser

### Requirement: Reactivity

The key MUST update its text when `shortcut` changes.

#### Scenario: shortcut changes after mounting

- **WHEN** `shortcut` changes from `k` to `j`
- **THEN** it shows J

### Requirement: Anatomy

The kbd anatomy MUST have one part, the root, rendered as a `kbd`.

#### Scenario: root is a kbd

- **WHEN** the root part renders
- **THEN** it is a `kbd`
