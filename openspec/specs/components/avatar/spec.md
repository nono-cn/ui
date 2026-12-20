# Avatar

## Purpose

An image that represents a person, with a fallback of text or an icon while the image loads, fails or is missing, in the variants, colors and sizes of the theme.

## Requirements

### Requirement: Base

Every avatar MUST render as a round box that clips its content and does not shrink, with a round fallback that fills it while there is no loaded image. It MUST mark the status of its image.

#### Scenario: every avatar

- **WHEN** the avatar renders, whatever its props
- **THEN** it is a round box that centers its content, clips it and does not shrink, aligned with the text around it (`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full align-middle select-none`)
- **AND** it is marked with the status of its image (`data-loading-status`)
- **AND** while there is no loaded image, its fallback fills it, round, with a border, centering medium weight uppercase text (`flex size-full items-center justify-center rounded-full border font-medium uppercase`)

### Requirement: Prop image

The avatar MUST render `image` as the source of an image with an empty alt, since the root carries the name, covering the box once it loads. The fallback MUST show while the image is missing, loading or broken. An empty or missing `image` MUST render no image.

#### Scenario: with image

- **WHEN** `image` is a URL that loads
- **THEN** the image covers the box (`size-full object-cover`), with an empty alt (`alt=""`)
- **AND** there is no fallback
- **AND** it is marked as loaded (`data-loading-status="loaded"`)

#### Scenario: with image broken

- **WHEN** `image` is a URL that fails to load
- **THEN** the image is out of sight and hidden from screen readers (`aria-hidden="true"`)
- **AND** the fallback shows
- **AND** it is marked as failed (`data-loading-status="error"`)

#### Scenario: with image empty

- **WHEN** `image` is empty or not given
- **THEN** there is no image, and the fallback shows
- **AND** it is marked as idle (`data-loading-status="idle"`)

### Requirement: Prop text

The avatar MUST show `text`, trimmed, as its fallback, hidden from screen readers. Text that is empty once trimmed MUST leave the fallback to the icon.

#### Scenario: with text

- **WHEN** `text` is `AL`
- **THEN** the fallback shows AL, hidden from screen readers (`aria-hidden="true"`)
- **AND** there is no icon

#### Scenario: with text empty

- **WHEN** `text` is empty, only spaces or not given
- **THEN** the fallback shows the icon

### Requirement: Prop icon

Without text, the avatar MUST show `icon` as its fallback, at half its size, `user` by default.

#### Scenario: with icon user

- **WHEN** `icon` is `user` or not given, without text
- **THEN** the fallback shows the user icon, at half the avatar's size, hidden from screen readers (`size-1/2`, `aria-hidden="true"`)

#### Scenario: with icon

- **WHEN** `icon` is `heart`, without text
- **THEN** the fallback shows the heart icon

#### Scenario: with icon and text

- **WHEN** `icon` and `text` are both set
- **THEN** the fallback shows the text, with no icon

### Requirement: Prop variant

The avatar MUST style the border, background and text of its fallback after `variant`: `solid`, `outline`, `soft` or `subtle`, soft by default. An unknown variant MUST fall back to soft.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** its fallback has no visible border (`border-transparent`)
- **AND** it is filled with the color, with its text in the color's foreground (`bg-(--avatar-color) text-(--avatar-color-foreground)`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** its fallback has a border in the text tone at 40% (`border-(--avatar-color-text)/40`)
- **AND** it has no background, with its text in the text tone (`bg-transparent text-(--avatar-color-text)`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft` or not given
- **THEN** its fallback has no visible border (`border-transparent`)
- **AND** its background is the color at 10%, with its text in the text tone (`bg-(--avatar-color)/10 text-(--avatar-color-text)`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** its fallback has a border in the text tone at 20% (`border-(--avatar-color-text)/20`)
- **AND** its background is the color at 10%, with its text in the text tone (`bg-(--avatar-color)/10 text-(--avatar-color-text)`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like soft

### Requirement: Prop color

The avatar MUST take its color from the token named by `color`, neutral by default, and set it on its root as `--avatar-color` (the fill `--<color>`), `--avatar-color-foreground` (`--<color>-foreground`) and `--avatar-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to neutral for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to neutral.

#### Scenario: with color primary

- **WHEN** `color` is `primary`
- **THEN** it uses the `--primary` tokens

#### Scenario: with color neutral

- **WHEN** `color` is `neutral` or not given
- **THEN** `--avatar-color`, `--avatar-color-foreground` and `--avatar-color-text` are `--neutral`, `--neutral-foreground` and `--neutral-text`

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

### Requirement: Prop size

The avatar MUST set its box and text size after `size`: `xs`, `sm`, `md`, `lg`, `xl` or `2xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it is extra small, with tiny text (`size-6 text-[10px]`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it is small, with extra small text (`size-8 text-xs`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it is medium, with small text (`size-10 text-sm`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it is large, with base text (`size-12 text-base`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it is extra large, with large text (`size-14 text-lg`)

#### Scenario: with size 2xl

- **WHEN** `size` is `2xl`
- **THEN** it is the largest, with extra large text (`size-16 text-xl`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Prop delay

The avatar MUST wait `delay` milliseconds, 0 by default, before showing its fallback, so a fast image does not flash it first.

#### Scenario: with delay

- **WHEN** `delay` is `1000`
- **THEN** there is no fallback until one second has passed

### Requirement: Emit loadingStatusChange

The avatar MUST emit `loadingStatusChange` every time the status of its image changes, with the new status, `idle`, `loading`, `loaded` or `error`, and the details of the change, with its reason.

#### Scenario: an image that loads reports its load

- **WHEN** `image` is a URL that loads
- **THEN** it emits `loadingStatusChange` with `loaded`, and details whose reason is `image-load`

#### Scenario: a broken image reports its error

- **WHEN** `image` is a URL that fails to load
- **THEN** it emits `loadingStatusChange` with `error`, and details whose reason is `image-error`

### Requirement: Slot default

The `default` slot MUST render as the fallback's content, in place of the text and the icon.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `text` or `icon`
- **THEN** the slot content shows in the fallback, in place of the text and the icon

### Requirement: Context AvatarGroup

Inside an avatar group, the avatar MUST take the group's variant and color unless it sets its own, and MUST always take the group's size.

#### Scenario: in avatarGroup

- **WHEN** the avatar is in a group with `variant` `solid`, `color` `success` and `size` `lg`
- **THEN** it is solid, success and lg

#### Scenario: in avatarGroup with own variant and color

- **WHEN** the avatar sets `variant` `outline` and `color` `error` in that group
- **THEN** it is outline and error

#### Scenario: in avatarGroup with own size

- **WHEN** the avatar sets `size` `xs` in that group
- **THEN** it is lg, the group's size

### Requirement: Behavior announcements

With an `aria-label` or `aria-labelledby`, the avatar MUST be announced as one image named by it. Without either, or with an empty one, it MUST be hidden from screen readers. A `role` passed to it MUST win, without hiding it.

#### Scenario: an avatar without a name is hidden

- **WHEN** the avatar renders without `aria-label` or `aria-labelledby`, or with an empty one
- **THEN** it is hidden from screen readers (`aria-hidden="true"`), with no role

#### Scenario: a named avatar is an image

- **WHEN** the avatar renders with `aria-label` or `aria-labelledby`
- **THEN** it is announced as one image named by it (`role="img"`), not hidden

#### Scenario: an avatar with a role of its own keeps it

- **WHEN** the avatar renders with `role` `presentation` and no name
- **THEN** it keeps that role, not hidden
