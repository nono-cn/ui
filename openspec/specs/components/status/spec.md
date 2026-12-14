# Status

## Purpose

A round dot that tells a state at a glance, with an optional ping ring and an icon inside, in the colors and sizes of the theme.

## Requirements

### Requirement: Default

The status MUST render a round dot, neutral and md, with no ping and no icon, when no props are given. Without a label it MUST be hidden from screen readers.

#### Scenario: default

- **WHEN** the status renders with no props
- **THEN** it is a round dot
- **AND** it is neutral and md
- **AND** it is decorative, hidden from screen readers (`aria-hidden="true"`)
- **AND** it has no ping and no icon

### Requirement: Color

The status MUST take its color from the theme token named by `color`: the color `--<color>`, its foreground `--<color>-foreground` for icons over the color, and its text tone `--<color>-text`. A value that is not a token name MUST fall back to neutral, and so MUST a token the theme does not define.

#### Scenario: with color primary

- **WHEN** `color` is `primary`
- **THEN** the dot uses the `--primary` token

#### Scenario: with color neutral

- **WHEN** `color` is `neutral`
- **THEN** the dot uses the `--neutral` token

#### Scenario: with color info

- **WHEN** `color` is `info`
- **THEN** the dot uses the `--info` token

#### Scenario: with color success

- **WHEN** `color` is `success`
- **THEN** the dot uses the `--success` token

#### Scenario: with color warning

- **WHEN** `color` is `warning`
- **THEN** the dot uses the `--warning` token

#### Scenario: with color error

- **WHEN** `color` is `error`
- **THEN** the dot uses the `--error` token

#### Scenario: with color custom token

- **WHEN** `color` names a token of the user's own, like `custom`
- **THEN** the dot uses `--custom`, `--custom-foreground` and `--custom-text`
- **AND** it is neutral where `--custom` is not defined

#### Scenario: with color not a token

- **WHEN** `color` is a CSS color, like `#db2777`
- **THEN** it is neutral

### Requirement: Size

The status MUST set the size of its dot after `size`: `xs`, `sm`, `md`, `lg` or `xl`. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** the dot is 6px

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** the dot is 8px

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** the dot is 10px

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** the dot is 12px

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** the dot is 14px

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it is md

### Requirement: Pulse

The status MUST show a ping ring behind its dot, in its color, when `pulse` is true.

#### Scenario: with pulse

- **WHEN** `pulse` is true
- **THEN** a ping ring grows and fades behind the dot, in its color at 75%

### Requirement: Icon

The status MUST show `icon` inside its dot, at 80% of its size, in the color's foreground.

#### Scenario: with icon

- **WHEN** `icon` is set and `size` is `xl`
- **THEN** the icon shows inside the dot, at 80% of its size
- **AND** the icon is in the color's foreground (`--status-color-foreground`)

### Requirement: Slots

The status MUST render the `default` slot inside its dot, in place of the icon. The slot MUST win over `icon`.

#### Scenario: with default slot

- **WHEN** the default slot is given without `icon`
- **THEN** the slot content shows inside the dot

#### Scenario: with default slot (icon prop is ignored)

- **WHEN** the default slot is given along with `icon`
- **THEN** the slot content shows inside the dot

### Requirement: Anatomy

The status anatomy MUST have two parts, the root and the ping, each rendered as a `span`. Without `aria-label` or `aria-labelledby` the root MUST be hidden from screen readers; with either it MUST be an image named by it. The `role` and `aria-hidden` passed to it MUST be ignored.

#### Scenario: root is hidden without a label

- **WHEN** the root part renders without `aria-label` or `aria-labelledby`
- **THEN** it is hidden (`aria-hidden="true"`)
- **AND** it has no role

#### Scenario: root is an image named by aria-label

- **WHEN** the root part renders with `aria-label`
- **THEN** it is an image (`role="img"`), not hidden
- **AND** it keeps the `aria-label`

#### Scenario: root is an image named by aria-labelledby

- **WHEN** the root part renders with `aria-labelledby`
- **THEN** it is an image (`role="img"`), not hidden
- **AND** it keeps the `aria-labelledby`
