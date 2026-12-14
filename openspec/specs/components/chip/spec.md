# Chip

## Purpose

A dot or a small badge over a corner of its content, to flag it or count something on it, in the colors and sizes of the theme.

## Requirements

### Requirement: Default

The chip MUST render its content with a round dot over its top-right corner, primary and md, when no other props are given. A ring in the page background MUST surround the dot so it stands out from the content.

#### Scenario: default

- **WHEN** the chip renders with only its content
- **THEN** it shows the content with a round dot over it
- **AND** it is primary, md and top-right
- **AND** a 2px ring in the page background surrounds the dot

### Requirement: Text

The chip MUST grow its dot into a badge that shows `text`, growing away from the content. Zero MUST count as a value; an empty text MUST leave a plain dot.

#### Scenario: with text

- **WHEN** `text` is `99+`
- **THEN** the dot grows into a badge with the text
- **AND** the text is in the color's foreground, medium weight, on one line
- **AND** the badge grows outwards, away from the content

#### Scenario: with text zero

- **WHEN** `text` is `0`
- **THEN** it shows a badge with 0

#### Scenario: with text empty

- **WHEN** `text` is empty
- **THEN** it shows a plain dot, like the default

### Requirement: Color

The chip MUST take its color from the theme token named by `color`: the color `--<color>`, its foreground `--<color>-foreground` for text over the color, and its text tone `--<color>-text` for text on the page. A value that is not a token name MUST fall back to primary, and so MUST a token the theme does not define.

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
- **AND** it is primary where `--custom` is not defined

#### Scenario: with color not a token

- **WHEN** `color` is a CSS color, like `#db2777`
- **THEN** it is primary

### Requirement: Size

The chip MUST set its dot size after `size`, from `3xs` to `3xl`, in `--chip-dot-size`, and with text, the height and text size of its badge. An unknown size MUST fall back to md.

#### Scenario: with size 3xs

- **WHEN** `size` is `3xs`
- **THEN** the dot is 4px (`--chip-dot-size`)

#### Scenario: with size 2xs

- **WHEN** `size` is `2xs`
- **THEN** the dot is 5px (`--chip-dot-size`)

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** the dot is 6px (`--chip-dot-size`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** the dot is 7px (`--chip-dot-size`)

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** the dot is 8px (`--chip-dot-size`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** the dot is 9px (`--chip-dot-size`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** the dot is 10px (`--chip-dot-size`)

#### Scenario: with size 2xl

- **WHEN** `size` is `2xl`
- **THEN** the dot is 11px (`--chip-dot-size`)

#### Scenario: with size 3xl

- **WHEN** `size` is `3xl`
- **THEN** the dot is 12px (`--chip-dot-size`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it is md

#### Scenario: with size 3xs and text

- **WHEN** `size` is `3xs` and `text` is set
- **THEN** the badge is 12px tall with 8px text

#### Scenario: with size 2xs and text

- **WHEN** `size` is `2xs` and `text` is set
- **THEN** the badge is 13px tall with 8px text

#### Scenario: with size xs and text

- **WHEN** `size` is `xs` and `text` is set
- **THEN** the badge is 14px tall with 9px text

#### Scenario: with size sm and text

- **WHEN** `size` is `sm` and `text` is set
- **THEN** the badge is 15px tall with 9px text

#### Scenario: with size md and text

- **WHEN** `size` is `md` and `text` is set
- **THEN** the badge is 16px tall with 10px text

#### Scenario: with size lg and text

- **WHEN** `size` is `lg` and `text` is set
- **THEN** the badge is 17px tall with 10px text

#### Scenario: with size xl and text

- **WHEN** `size` is `xl` and `text` is set
- **THEN** the badge is 18px tall with 11px text

#### Scenario: with size 2xl and text

- **WHEN** `size` is `2xl` and `text` is set
- **THEN** the badge is 19px tall with 11px text

#### Scenario: with size 3xl and text

- **WHEN** `size` is `3xl` and `text` is set
- **THEN** the badge is 20px tall with 12px text

### Requirement: Position

The chip MUST place its dot on the corner of the content given by `position`: `top-right`, `bottom-right`, `top-left` or `bottom-left`, half outside the content. An unknown position MUST fall back to top-right.

#### Scenario: with position top-right

- **WHEN** `position` is `top-right`
- **THEN** the dot sits on the top-right corner, half outside the content

#### Scenario: with position bottom-right

- **WHEN** `position` is `bottom-right`
- **THEN** the dot sits on the bottom-right corner, half outside the content

#### Scenario: with position top-left

- **WHEN** `position` is `top-left`
- **THEN** the dot sits on the top-left corner, half outside the content

#### Scenario: with position bottom-left

- **WHEN** `position` is `bottom-left`
- **THEN** the dot sits on the bottom-left corner, half outside the content

#### Scenario: with position unknown

- **WHEN** `position` is not a position, like `center`
- **THEN** the dot is top-right

### Requirement: Show

The chip MUST render no dot when `show` is false, only its content.

#### Scenario: with show false

- **WHEN** `show` is false
- **THEN** it shows only the content, with no dot

### Requirement: Inset

The chip MUST place its dot inside the corner of the content when `inset` is true, instead of half outside it.

#### Scenario: with inset and position top-right

- **WHEN** `inset` is true and `position` is `top-right`
- **THEN** the dot sits inside the top-right corner of the content

#### Scenario: with inset and position bottom-right

- **WHEN** `inset` is true and `position` is `bottom-right`
- **THEN** the dot sits inside the bottom-right corner of the content

#### Scenario: with inset and position top-left

- **WHEN** `inset` is true and `position` is `top-left`
- **THEN** the dot sits inside the top-left corner of the content

#### Scenario: with inset and position bottom-left

- **WHEN** `inset` is true and `position` is `bottom-left`
- **THEN** the dot sits inside the bottom-left corner of the content

### Requirement: Slots

The chip MUST render the `default` slot as its content, with no content node without it, and the `indicator` slot in a badge. The indicator slot MUST win over `text`.

#### Scenario: without default slot

- **WHEN** the default slot is not given
- **THEN** it shows only the dot, with no content node

#### Scenario: with indicator slot (text prop is ignored)

- **WHEN** the indicator slot is given along with `text`
- **THEN** the badge shows the slot content

#### Scenario: with indicator slot

- **WHEN** the indicator slot is given without `text`
- **THEN** the badge shows the slot content

### Requirement: Reactivity

The chip MUST remove its indicator when `show` turns false and add it back when `show` turns true.

#### Scenario: show changes after mounting

- **WHEN** `show` turns false and then true again
- **THEN** the indicator is removed and then shows again

### Requirement: Anatomy

The chip anatomy MUST have three parts: the root and the content, rendered as a `div`, and the indicator, rendered as a `span`. It MUST hold `show` in its state, true by default, and render the indicator only while `show` is true.

#### Scenario: shows the indicator by default

- **WHEN** the chip anatomy is created without the `show` option
- **THEN** its state has `show` true

#### Scenario: hides the indicator when show is false

- **WHEN** the `show` option is false
- **THEN** the indicator part is not present
