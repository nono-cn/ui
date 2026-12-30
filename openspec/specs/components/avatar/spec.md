# Avatar

## Purpose

An image that represents a person, with a fallback of text or an icon while the image loads, fails or is missing, in the variants, colors and sizes of the theme.

## Requirements

### Requirement: Base

Every avatar MUST render as ui-sdk's `Avatar`: a round box in a line of text, centered in it, that clips its content and does not shrink. It MUST hold ui-sdk's `AvatarFallback`, which fills it and centers its content.

#### Scenario: every avatar

- **WHEN** the avatar renders, whatever its props
- **THEN** its root is ui-sdk's `Avatar`
- **AND** its fallback is ui-sdk's `AvatarFallback`, a `span` inside the root
- **AND** it sits in a line of text (`inline-flex`)
- **AND** it is centered in its line (`align-middle`)
- **AND** it does not shrink (`shrink-0`)
- **AND** it is round (`rounded-full`)
- **AND** it clips its content (`overflow-hidden`)
- **AND** it is a positioning context for its image while hidden (`relative`)
- **AND** its content cannot be selected (`select-none`)
- **AND** its fallback fills it (`size-full`)
- **AND** its fallback is round and has a border (`rounded-full border`)
- **AND** its fallback centers its content (`flex items-center justify-center`)

### Requirement: Prop image

The avatar MUST render `image` in ui-sdk's `AvatarImage`, as its source, with an empty alt, since the root carries the name. Once loaded, it MUST cover the avatar. An empty or missing `image` MUST render no image.

#### Scenario: with image

- **WHEN** `image` is a URL that loads
- **THEN** ui-sdk's `AvatarImage` receives it as `src`, with an empty `alt`
- **AND** it fills the avatar (`size-full`)
- **AND** it is cropped to cover the avatar, not stretched (`object-cover`)

#### Scenario: with image empty

- **WHEN** `image` is empty or not given
- **THEN** there is no image

### Requirement: Prop text

The avatar MUST show `text`, trimmed, in its fallback, hidden from screen readers. Text that is empty once trimmed MUST leave the fallback to the icon.

#### Scenario: with text

- **WHEN** `text` is `al`, with or without spaces around it
- **THEN** the fallback shows it in a `span`, without the spaces
- **AND** it is hidden from screen readers (`aria-hidden="true"`)
- **AND** there is no icon, even with `icon`
- **AND** it is medium weight (`font-medium`)
- **AND** it is in uppercase (`uppercase`)

#### Scenario: with text empty

- **WHEN** `text` is empty, only spaces or not given
- **THEN** the fallback shows the icon, with no text

### Requirement: Prop icon

Without text, the avatar MUST show `icon` in its fallback, at half its size, `user` by default. An empty `icon` MUST fall back to `user`.

#### Scenario: with icon

- **WHEN** `icon` is `heart`, without text
- **THEN** the fallback shows the heart icon
- **AND** the icon is half the size of the fallback (`size-1/2`)

#### Scenario: with icon empty

- **WHEN** `icon` is empty or not given, without text
- **THEN** the fallback shows the user icon

### Requirement: Prop variant

The avatar MUST style the border, background and text of its fallback after `variant`: `solid`, `outline`, `soft` or `subtle`, soft by default. Where the root can be pressed, that background MUST change on hover and press. An unknown variant MUST fall back to soft.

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

The avatar MUST set its width and height and its text size after `size`: `xs`, `sm`, `md`, `lg`, `xl` or `2xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it is the smallest (`size-6`)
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

`delay` MUST be passed to ui-sdk's `AvatarFallback`.

#### Scenario: with delay

- **WHEN** `delay` is `50`
- **THEN** ui-sdk's `AvatarFallback` receives it

### Requirement: Prop as

The avatar MUST render its root as the element or component named by `as`, native or your own, a `span` by default. Where the root can be pressed, a link with an `href` or an enabled button, it MUST show it, also on its image, and show when it has the keyboard focus. A root that is `disabled` or `aria-disabled` MUST look disabled and MUST NOT look pressable.

#### Scenario: with as

- **WHEN** `as` names an element, like `div`, `li` or `button`, or a component
- **THEN** the root is that element or component, with the image and the fallback inside it

#### Scenario: without as

- **WHEN** `as` is not given
- **THEN** the root is a `span`

#### Scenario: with a root that can be pressed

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
- **AND** on hover, its fallback keeps the background of its variant, in soft the color at 10% (`bg-(--avatar-color)/10`)
- **AND** its image does not darken on hover

#### Scenario: with a disabled root

- **WHEN** `as` is `button` and it is `disabled`, or it is `button` or `a` with an `href` and `aria-disabled="true"`
- **THEN** it shows a not-allowed cursor (`disabled:cursor-not-allowed aria-disabled:cursor-not-allowed`)
- **AND** it is faded (`disabled:opacity-50 aria-disabled:opacity-50`)
- **AND** on hover, its fallback keeps the background of its variant, in soft the color at 10% (`bg-(--avatar-color)/10`)
- **AND** its image does not darken on hover

### Requirement: Emit loadingStatusChange

The avatar MUST emit `loadingStatusChange` when ui-sdk's `Avatar` does, with the same values.

#### Scenario: loadingStatusChange

- **WHEN** ui-sdk's `Avatar` emits `loadingStatusChange`
- **THEN** the avatar emits it once, with the same values

### Requirement: Slot default

The `default` slot MUST render in the fallback, in place of the text and the icon. Unlike them, it MUST NOT be hidden from screen readers.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `text`
- **THEN** the slot content shows in the fallback, in place of the text and the icon
- **AND** it is not hidden from screen readers

### Requirement: Context AvatarGroup

Inside an avatar group, the avatar MUST take the group's variant and color unless it sets its own, with an empty `color` counting as not set, and MUST always take the group's size. Focused from the keyboard, it MUST be over the avatars next to it.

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

#### Scenario: in avatarGroup with a root that can be pressed

- **WHEN** the avatar is a `button` in a group and is focused from the keyboard
- **THEN** it is over the avatars next to it, so its outline shows whole (`focus-visible:z-10`)

### Requirement: Behavior announcements

With an `aria-label` or `aria-labelledby`, the avatar MUST have the role `img`, so it is announced as one image with that name. Without either, or with an empty one, it MUST have no role. A `role` passed to it MUST win. As a `button`, an `a` or a component, it MUST keep the role of that element.

#### Scenario: an avatar with a name is an image

- **WHEN** the avatar has an `aria-label` or `aria-labelledby`, as an attribute or from `ui.root`
- **THEN** it is an image with that name (`role="img"`)

#### Scenario: an avatar without a name has no role

- **WHEN** the avatar has no `aria-label` or `aria-labelledby`, or an empty one
- **THEN** it has no role

#### Scenario: an avatar with a role of its own keeps it

- **WHEN** the avatar has the `role` `presentation`, with or without a name
- **THEN** it keeps that role

#### Scenario: a button, a link or a component keeps its own role

- **WHEN** `as` is `button`, `a` or a component, with or without a name
- **THEN** no role is added to it
