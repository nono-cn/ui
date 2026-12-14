# Icon

## Purpose

An outlined drawing from the icon set, sized after the theme and colored like the text around it or a theme color.

## Requirements

### Requirement: Default

The icon MUST render the drawing named by `name` as an outlined svg in a 24 by 24 box, md, in the color of the text around it, with a 2px stroke with round ends. Without a label it MUST be hidden from screen readers.

#### Scenario: default

- **WHEN** the icon renders with only `name` set to `check`
- **THEN** it draws the check in a 24 by 24 box (`viewBox="0 0 24 24"`)
- **AND** it is outlined, not filled (`fill="none"`)
- **AND** it takes the color of the text around it (`stroke="currentColor"`)
- **AND** it is md
- **AND** its stroke is 2px with round ends (`stroke-width="2"`)
- **AND** it is decorative, hidden from screen readers (`aria-hidden="true"`)

### Requirement: Name

The icon MUST draw nothing when `name` is not in the icon set.

#### Scenario: with name unknown

- **WHEN** `name` is not an icon, like `unknown`
- **THEN** it is an empty icon, with nothing drawn

### Requirement: Size

The icon MUST set its width and height after `size`: `xs`, `sm`, `md`, `lg` or `xl`. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it is 12px

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it is 16px

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** it is 20px

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it is 24px

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it is 28px

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it is md

### Requirement: Color

The icon MUST take its color, instead of the text color, from the theme token named by `color`: the color `--<color>`, its foreground `--<color>-foreground` and its text tone `--<color>-text`. A token the theme does not define MUST fall back to primary. A value that is not a token name, or a blank one, MUST leave the text color.

#### Scenario: with color primary

- **WHEN** `color` is `primary`
- **THEN** it uses the `--primary` token instead of the text color

#### Scenario: with color neutral

- **WHEN** `color` is `neutral`
- **THEN** it uses the `--neutral` token instead of the text color

#### Scenario: with color info

- **WHEN** `color` is `info`
- **THEN** it uses the `--info` token instead of the text color

#### Scenario: with color success

- **WHEN** `color` is `success`
- **THEN** it uses the `--success` token instead of the text color

#### Scenario: with color warning

- **WHEN** `color` is `warning`
- **THEN** it uses the `--warning` token instead of the text color

#### Scenario: with color error

- **WHEN** `color` is `error`
- **THEN** it uses the `--error` token instead of the text color

#### Scenario: with color custom token

- **WHEN** `color` names a token of the user's own, like `custom`
- **THEN** it uses `--custom`, `--custom-foreground` and `--custom-text`
- **AND** it is primary where `--custom` is not defined

#### Scenario: with color not a token

- **WHEN** `color` is a CSS color, like `#db2777`
- **THEN** it takes the text color, like the default

#### Scenario: with color blank

- **WHEN** `color` is blank, like `'  '`
- **THEN** it takes the text color, like the default

### Requirement: Stroke

The icon MUST draw its lines with the width in `stroke`, read as a number. A value that is not a positive number MUST fall back to 2.

#### Scenario: with stroke 1.5

- **WHEN** `stroke` is `1.5`
- **THEN** its stroke is thinner (`stroke-width="1.5"`)

#### Scenario: with stroke numeric string

- **WHEN** `stroke` is the string `'3'`
- **THEN** it is read as a number: its stroke is thicker (`stroke-width="3"`)

#### Scenario: with stroke 0

- **WHEN** `stroke` is `0`
- **THEN** its stroke is 2

#### Scenario: with stroke negative

- **WHEN** `stroke` is `-1`
- **THEN** its stroke is 2

#### Scenario: with stroke not a number

- **WHEN** `stroke` is not a number, like `thick`
- **THEN** its stroke is 2

### Requirement: Anatomy

The icon anatomy MUST have one part, the root, rendered as an `svg`. Without `aria-label` or `aria-labelledby` it MUST be hidden from screen readers; with either it MUST be an image named by it. The `role` and `aria-hidden` passed to it MUST be ignored.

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
