# Avatar

## Purpose

An image that represents a person, with a fallback of text or an icon while the image loads, fails or is missing, in the variants, colors and sizes of the theme.

## Requirements

### Requirement: Base

Every avatar MUST render as a round box that clips its content, does not shrink and is centered in its line of text, with a round fallback that fills it. It MUST mark the status of its image.

#### Scenario: every avatar

- **WHEN** the avatar renders, whatever its props
- **THEN** it is marked with the status of its image (`data-loading-status`)
- **AND** its content cannot be selected (`select-none`)
- **AND** it is a positioning context for its image while hidden (`relative`)
- **AND** it is round (`rounded-full`)
- **AND** it clips its content (`overflow-hidden`)
- **AND** it does not shrink (`shrink-0`)
- **AND** it is an inline box centered in its line of text (`inline-flex align-middle`)
- **AND** its fallback fills it, round and with a border (`size-full rounded-full border`)
- **AND** its fallback centers its content (`flex items-center justify-center`)
- **AND** the text of its fallback is medium weight and uppercase (`font-medium uppercase`)

### Requirement: Prop image

The avatar MUST render `image` as the source of an image with an empty alt, since the root carries the name, covering the box once it loads. The fallback MUST show while the image is missing, loading or broken. An image that replaces a loaded one MUST NOT bring the fallback back while it loads. An empty or missing `image` MUST render no image.

#### Scenario: with image

- **WHEN** `image` is a URL that loads
- **THEN** the image shows it, with an empty alt (`alt=""`)
- **AND** there is no fallback
- **AND** it is marked as loaded (`data-loading-status="loaded"`)
- **AND** the image covers the box (`size-full object-cover`)

#### Scenario: with image loading

- **WHEN** `image` is a URL that has not loaded yet
- **THEN** the image is hidden from screen readers (`aria-hidden="true"`)
- **AND** the image is not visible (`opacity: 0`)
- **AND** the fallback shows
- **AND** it is marked as loading (`data-loading-status="loading"`)

#### Scenario: with image broken

- **WHEN** `image` is a URL that fails to load
- **THEN** the image is hidden from screen readers (`aria-hidden="true"`)
- **AND** the image is not visible (`opacity: 0`)
- **AND** the fallback shows
- **AND** it is marked as failed (`data-loading-status="error"`)

#### Scenario: with image empty

- **WHEN** `image` is empty or not given
- **THEN** there is no image
- **AND** the fallback shows
- **AND** it is marked as idle (`data-loading-status="idle"`)

#### Scenario: with image replaced

- **WHEN** `image` changes, once loaded, to a URL that has not loaded yet
- **THEN** the image stays visible
- **AND** there is no fallback
- **AND** it is still marked as loaded (`data-loading-status="loaded"`)

#### Scenario: with image replaced by a broken one

- **WHEN** `image` changes, once loaded, to a URL that fails to load
- **THEN** the fallback shows
- **AND** it is marked as failed (`data-loading-status="error"`)

### Requirement: Prop text

The avatar MUST show `text`, trimmed, as its fallback, hidden from screen readers. Text that is empty once trimmed MUST leave the fallback to the icon.

#### Scenario: with text

- **WHEN** `text` is `AL`, with or without spaces around it
- **THEN** the fallback shows AL, without the spaces
- **AND** the text is hidden from screen readers (`aria-hidden="true"`)
- **AND** there is no icon, even with `icon`

#### Scenario: with text empty

- **WHEN** `text` is empty, only spaces or not given
- **THEN** the fallback shows the icon, with no text

### Requirement: Prop icon

Without text, the avatar MUST show `icon` as its fallback, at half its size, `user` by default. An empty `icon` MUST fall back to `user`.

#### Scenario: with icon

- **WHEN** `icon` is `heart`, without text
- **THEN** the fallback shows the heart icon
- **AND** the icon is half the avatar's size (`size-1/2`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given, without text
- **THEN** the fallback shows the user icon

### Requirement: Prop variant

The avatar MUST style the border, background and text of its fallback after `variant`: `solid`, `outline`, `soft` or `subtle`, soft by default. An unknown variant MUST fall back to soft.

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** its fallback has no visible border (`border-transparent`)
- **AND** its background is the color (`bg-(--avatar-color)`)
- **AND** its text is in the color's foreground (`text-(--avatar-color-foreground)`)
- **AND** when pressable, its background is the color at 90% on hover (`group-pressable/avatar:group-hover/avatar:bg-(--avatar-color)/90`)
- **AND** when pressable, its background is the color at 80% on press (`group-pressable/avatar:group-active/avatar:bg-(--avatar-color)/80`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** its fallback has a border in the text tone at 40% (`border-(--avatar-color-text)/40`)
- **AND** it has no background (`bg-transparent`)
- **AND** its text is in the text tone (`text-(--avatar-color-text)`)
- **AND** when pressable, its background is the color at 10% on hover (`group-pressable/avatar:group-hover/avatar:bg-(--avatar-color)/10`)
- **AND** when pressable, its background is the color at 20% on press (`group-pressable/avatar:group-active/avatar:bg-(--avatar-color)/20`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** its fallback has no visible border (`border-transparent`)
- **AND** its background is the color at 10% (`bg-(--avatar-color)/10`)
- **AND** its text is in the text tone (`text-(--avatar-color-text)`)
- **AND** when pressable, its background is the color at 20% on hover (`group-pressable/avatar:group-hover/avatar:bg-(--avatar-color)/20`)
- **AND** when pressable, its background is the color at 30% on press (`group-pressable/avatar:group-active/avatar:bg-(--avatar-color)/30`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** its fallback has a border in the text tone at 20% (`border-(--avatar-color-text)/20`)
- **AND** its background is the color at 10% (`bg-(--avatar-color)/10`)
- **AND** its text is in the text tone (`text-(--avatar-color-text)`)
- **AND** when pressable, its background is the color at 15% on hover (`group-pressable/avatar:group-hover/avatar:bg-(--avatar-color)/15`)
- **AND** when pressable, its background is the color at 25% on press (`group-pressable/avatar:group-active/avatar:bg-(--avatar-color)/25`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not given, or not a variant, like `ghost`
- **THEN** it looks like soft

### Requirement: Prop color

The avatar MUST take its color from the token named by `color`, neutral by default, and set it on its root as `--avatar-color` (the fill `--<color>`), `--avatar-color-foreground` (`--<color>-foreground`) and `--avatar-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to neutral for the fill, with its foreground and text tone derived from it; an empty value or one that is not a token name, like a CSS color, MUST fall back to neutral.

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

- **WHEN** `color` is not given, empty, or is not a token of the theme, like `missing` or a CSS color, like `#db2777`
- **THEN** it looks like neutral

### Requirement: Prop size

The avatar MUST set its box and text size after `size`: `xs`, `sm`, `md`, `lg`, `xl` or `2xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it is extra small (`size-6`)
- **AND** its text is tiny (`text-[10px]`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it is small (`size-8`)
- **AND** its text is extra small (`text-xs`)

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** it is medium (`size-10`)
- **AND** its text is small (`text-sm`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it is large (`size-12`)
- **AND** its text is base (`text-base`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it is extra large (`size-14`)
- **AND** its text is large (`text-lg`)

#### Scenario: with size 2xl

- **WHEN** `size` is `2xl`
- **THEN** it is the largest (`size-16`)
- **AND** its text is extra large (`text-xl`)

#### Scenario: with size unknown

- **WHEN** `size` is not given, or not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Prop delay

The avatar MUST wait `delay` milliseconds from when it mounts, 0 by default, before showing its fallback, so a fast image does not flash it first.

#### Scenario: with delay

- **WHEN** `delay` is `300`, even without `image`
- **THEN** there is no fallback until 300 milliseconds have passed

#### Scenario: with delay and image

- **WHEN** `delay` is `300` and `image` loads before
- **THEN** the fallback never shows

#### Scenario: without delay

- **WHEN** `delay` is `0` or not given
- **THEN** the fallback shows from the start

### Requirement: Prop as

The avatar MUST render its root as the element or component named by `as`, native or your own, a `span` by default. Where the root can be pressed, a link with an `href` or an enabled button, it MUST show it in its color. A root that is `disabled` or `aria-disabled` MUST look disabled and MUST NOT look pressable.

#### Scenario: with as

- **WHEN** `as` names an element, like `div`, `li` or `button`, or a component
- **THEN** the root is that element or component, with the image and the fallback inside it

#### Scenario: without as

- **WHEN** `as` is not given
- **THEN** the root is a `span`

#### Scenario: with a pressable root

- **WHEN** `as` is `button`, or `a` with an `href`
- **THEN** it shows a pointer (`pressable:cursor-pointer`)
- **AND** the background of its fallback changes smoothly (`transition-[background-color]`)
- **AND** its image darkens smoothly (`transition-[filter]`)
- **AND** its image is a little darker on hover (`group-pressable/avatar:group-hover/avatar:brightness-90`)
- **AND** its image is darker on press (`group-pressable/avatar:group-active/avatar:brightness-80`)
- **AND** focused from the keyboard, it has an outline in the text tone at 30% (`focus-visible:outline-[3px] focus-visible:outline-(--avatar-color-text)/30`)

#### Scenario: with a root that cannot be pressed

- **WHEN** `as` is `li`, or `a` without an `href`
- **THEN** it shows no pointer
- **AND** its background does not change on hover

#### Scenario: with a disabled root

- **WHEN** `as` is `button` and it is `disabled`, or it is `button` or `a` with an `href` and `aria-disabled="true"`
- **THEN** it shows a not-allowed cursor (`disabled:cursor-not-allowed aria-disabled:cursor-not-allowed`)
- **AND** its background does not change on hover
- **AND** it is faded (`disabled:opacity-50 aria-disabled:opacity-50`)

### Requirement: Emit loadingStatusChange

The avatar MUST emit `loadingStatusChange` every time the status of its image changes, with the new status, `idle`, `loading`, `loaded` or `error`, and the details of the change: why it changes, `reason`, the `event` behind it, and `cancel`, which keeps the status as it was.

#### Scenario: an image that loads reports its load

- **WHEN** `image` is a URL that loads, not cached by the browser
- **THEN** it emits `loading`, with the reason `src-change`
- **AND** then it emits `loaded`, with the reason `image-load`

#### Scenario: a broken image reports its error

- **WHEN** `image` is a URL that fails to load
- **THEN** it emits `error`, with the reason `image-error`

#### Scenario: a removed image goes back to idle

- **WHEN** `image` becomes empty after loading
- **THEN** it emits `idle`, with the reason `src-change`

#### Scenario: canceling a change keeps the status

- **WHEN** a listener calls `cancel()` on the change to `loaded`
- **THEN** it is still marked as loading (`data-loading-status="loading"`)
- **AND** the fallback still shows

### Requirement: Slot default

The `default` slot MUST render as the fallback's content, in place of the text and the icon.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `text`
- **THEN** the slot content shows in the fallback, in place of the text and the icon
- **AND** it is not hidden from screen readers, unlike them

### Requirement: Context AvatarGroup

Inside an avatar group, the avatar MUST take the group's variant and color unless it sets its own, with an empty `color` counting as not set, and MUST always take the group's size.

#### Scenario: in avatarGroup

- **WHEN** the avatar is in a group with `variant` `solid`, `color` `success` and `size` `lg`
- **THEN** it looks solid, success and lg

#### Scenario: in avatarGroup with own variant

- **WHEN** the avatar sets `variant` `outline` in that group
- **THEN** it looks outline, with the group's color and size

#### Scenario: in avatarGroup with own color

- **WHEN** the avatar sets `color` `error` in that group
- **THEN** it looks error, with the group's variant and size

#### Scenario: in avatarGroup with color empty

- **WHEN** the avatar sets an empty `color` in that group
- **THEN** it looks success, the group's color

#### Scenario: in avatarGroup with own size

- **WHEN** the avatar sets `size` `xs` in that group
- **THEN** it is lg, the group's size

#### Scenario: in avatarGroup with a pressable root

- **WHEN** the avatar is a `button` in a group and is focused from the keyboard
- **THEN** its outline shows whole, over the avatars next to it (`focus-visible:z-10`)

### Requirement: Behavior announcements

With an `aria-label` or `aria-labelledby`, the avatar MUST be announced as one image named by it. Without either, or with an empty one, it MUST have no role, and its text, icon and image MUST stay silent. A `role` passed to it MUST win. As a `button`, an `a` or a component, it MUST keep the role of that element.

#### Scenario: an avatar without a name is silent

- **WHEN** the avatar renders without `aria-label` or `aria-labelledby`, or with an empty one, and without the default slot
- **THEN** it has no role
- **AND** screen readers find nothing to read in it

#### Scenario: a named avatar is an image

- **WHEN** the avatar renders with `aria-label` or `aria-labelledby`
- **THEN** it is announced as one image named by it (`role="img"`)

#### Scenario: an avatar with a role of its own keeps it

- **WHEN** the avatar renders with `role` `presentation`, with or without a name
- **THEN** it keeps that role

#### Scenario: a button, a link or a component keeps its own role

- **WHEN** `as` is `button`, `a` or a component, with or without a name
- **THEN** no role is added to it
