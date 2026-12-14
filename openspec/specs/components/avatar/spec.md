# Avatar

## Purpose

An image that represents a person, with a fallback of text or an icon while the image loads, fails or is missing, in the variants, colors and sizes of the theme.

## Requirements

### Requirement: Default

The avatar MUST render a round, soft, neutral, md box announced as one image, showing the `user` icon as its fallback, when no props are given. Its fallback text MUST be uppercase.

#### Scenario: default

- **WHEN** the avatar renders with no props
- **THEN** it is announced as one image (`role="img"`)
- **AND** it is round, soft, neutral and md
- **AND** its fallback shows the user icon, at half the avatar's size
- **AND** it has no image, and its status is idle (`data-loading-status="idle"`)

### Requirement: Image

The avatar MUST render `image` as the source of an image with an empty alt, since the root carries the name. The image MUST cover the box once loaded, and the fallback MUST show while it is missing, loading or broken. An empty `image` MUST render no image.

#### Scenario: with image

- **WHEN** `image` is a URL that loads
- **THEN** the image covers the box, with an empty alt (`alt=""`)
- **AND** there is no fallback
- **AND** it is marked as loaded (`data-loading-status="loaded"`)

#### Scenario: with image broken

- **WHEN** `image` is a URL that fails to load
- **THEN** the image is out of sight and hidden from screen readers (`aria-hidden="true"`)
- **AND** the fallback shows the text
- **AND** it is marked as failed (`data-loading-status="error"`)

#### Scenario: with image empty

- **WHEN** `image` is empty
- **THEN** there is no image, and the fallback shows the text

### Requirement: Text

The avatar MUST show `text`, trimmed, as its fallback, hidden from screen readers. Text that is empty once trimmed MUST fall back to the icon.

#### Scenario: with text

- **WHEN** `text` is `AL`
- **THEN** the fallback shows AL, uppercase and in medium weight, hidden from screen readers (`aria-hidden="true"`)
- **AND** there is no icon

#### Scenario: with text blank

- **WHEN** `text` is only spaces
- **THEN** the fallback shows the user icon

### Requirement: Icon

The avatar MUST show `icon` as its fallback when there is no text. Text MUST win over the icon.

#### Scenario: with icon

- **WHEN** `icon` is `heart`
- **THEN** the fallback shows the heart icon

#### Scenario: with icon and text

- **WHEN** `icon` and `text` are both set
- **THEN** the fallback shows the text, with no icon

### Requirement: Variant

The avatar MUST style the border, background and text of its fallback after `variant`: `solid`, `outline`, `soft` or `subtle`. An unknown variant MUST fall back to soft.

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
- **THEN** it looks like soft

### Requirement: Color

The avatar MUST take its color from the theme token named by `color`: the color `--<color>`, its foreground `--<color>-foreground` for text over the color, and its text tone `--<color>-text` for text on the page. A value that is not a token name MUST fall back to neutral, and so MUST a token the theme does not define.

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

The avatar MUST set its box and text size after `size`: `xs`, `sm`, `md`, `lg`, `xl` or `2xl`. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it is 24px with 10px text

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it is 32px with 12px text

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** it is 40px with 14px text

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it is 48px with 16px text

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it is 56px with 18px text

#### Scenario: with size 2xl

- **WHEN** `size` is `2xl`
- **THEN** it is 64px with 20px text

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it is md

### Requirement: Delay

The avatar MUST wait `delay` milliseconds before showing its fallback, so a fast image does not flash it first.

#### Scenario: with delay

- **WHEN** `delay` is `1000`
- **THEN** there is no fallback until one second has passed

### Requirement: Slots

The avatar MUST render the `default` slot as its fallback, in place of the text and the icon.

#### Scenario: with default slot (text prop is ignored)

- **WHEN** the default slot is given along with `text`
- **THEN** the slot content shows in the fallback, in place of the text

#### Scenario: with default slot (icon prop is ignored)

- **WHEN** the default slot is given along with `icon`
- **THEN** the slot content shows in the fallback, in place of the icon

### Requirement: Events

The avatar MUST emit `loadingStatusChange` with the image status (`idle`, `loading`, `loaded` or `error`) and the details of the change every time the status changes.

#### Scenario: a broken image reports its error

- **WHEN** `image` is a URL that fails to load
- **THEN** it emits `loadingStatusChange` with `error`, and details whose reason is `image-error`

#### Scenario: a loading image reports its load

- **WHEN** `image` is a URL that loads
- **THEN** it emits `loadingStatusChange` with `loaded`, and details whose reason is `image-load`
