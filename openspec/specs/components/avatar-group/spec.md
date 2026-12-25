# AvatarGroup

## Purpose

A row of overlapping avatars that share one variant, color and size, with a count in place of the ones over a maximum.

## Requirements

### Requirement: Base

Every avatar group MUST render as a `div` announced as a group, with its avatars in a row, each one over the one before and kept apart from it by a ring in the page background. It MUST be centered in its line of text.

#### Scenario: every avatar group

- **WHEN** the avatar group renders, whatever its props
- **THEN** it is a `div`
- **AND** it is announced as a group (`role="group"`)
- **AND** it is an inline row that centers what it holds (`inline-flex items-center`)
- **AND** it is centered in its line of text (`align-middle`)
- **AND** each avatar shows over the one before it
- **AND** its avatars have a ring in the page background (`*:data-[slot=avatar]:ring-background`)
- **AND** its avatars have the page background, so the one below does not show through (`*:data-[slot=avatar]:bg-background`)

### Requirement: Prop max

The avatar group MUST show at most `max` avatars, the first ones, and one more avatar with the count of the rest after them. Without `max`, or with one that is not a finite number, it MUST show them all. A `max` below 0 MUST count as 0, and one with decimals MUST round down.

#### Scenario: with max

- **WHEN** `max` is `2` and the group has 5 avatars
- **THEN** only the first 2 show, in their order
- **AND** after them there is one avatar with the text `+3`
- **AND** that avatar is an image named `3 more` in English (`role="img"`, `aria-label="3 more"`)
- **AND** it looks like the other avatars of the group

#### Scenario: with max not reached

- **WHEN** `max` is the number of avatars, or more
- **THEN** every avatar shows, with no count

#### Scenario: with max 0

- **WHEN** `max` is `0` or below, and the group has 5 avatars
- **THEN** only the count shows, `+5`

#### Scenario: with max and decimals

- **WHEN** `max` is `2.9` and the group has 5 avatars
- **THEN** the first 2 show, with the count `+3`

#### Scenario: with max empty

- **WHEN** `max` is not given, or is not a finite number, like `NaN`
- **THEN** every avatar shows, with no count

### Requirement: Prop variant

The avatar group MUST give its avatars `variant`: `solid`, `outline`, `soft` or `subtle`, soft by default. An unknown variant MUST fall back to soft.

#### Scenario: with variant

- **WHEN** `variant` is `solid`, `outline`, `soft` or `subtle`
- **THEN** its avatars show in that variant

#### Scenario: with variant unknown

- **WHEN** `variant` is not given, or not a variant, like `ghost`
- **THEN** it looks like soft

### Requirement: Prop color

The avatar group MUST give its avatars `color`, a token of the theme or of the user's own, neutral by default. An empty value or one that is not a token MUST fall back to neutral.

#### Scenario: with color

- **WHEN** `color` names a token, like `primary` or `custom`
- **THEN** its avatars show in that color

#### Scenario: with color unknown

- **WHEN** `color` is not given, empty, or is not a token of the theme, like `missing` or a CSS color, like `#db2777`
- **THEN** it looks like neutral

### Requirement: Prop size

The avatar group MUST give its avatars `size`: `xs`, `sm`, `md`, `lg`, `xl` or `2xl`, md by default, and set how much they overlap and how thick their ring is after it. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** its avatars overlap the least (`*:not-first:-ms-1.5`)
- **AND** their ring is thin (`*:data-[slot=avatar]:ring-2`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** its avatars overlap a little (`*:not-first:-ms-2`)
- **AND** their ring is thin (`*:data-[slot=avatar]:ring-2`)

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** its avatars have a medium overlap (`*:not-first:-ms-2.5`)
- **AND** their ring is thin (`*:data-[slot=avatar]:ring-2`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** its avatars have a large overlap (`*:not-first:-ms-3`)
- **AND** their ring is thin (`*:data-[slot=avatar]:ring-2`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** its avatars have an extra large overlap (`*:not-first:-ms-3.5`)
- **AND** their ring is thicker (`*:data-[slot=avatar]:ring-3`)

#### Scenario: with size 2xl

- **WHEN** `size` is `2xl`
- **THEN** its avatars overlap the most (`*:not-first:-ms-4`)
- **AND** their ring is thicker (`*:data-[slot=avatar]:ring-3`)

#### Scenario: with size unknown

- **WHEN** `size` is not given, or not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Slot default

The `default` slot MUST render as the avatars of the group, with nothing around them. `max` MUST count each element of the slot, also the ones of a loop, and leave out what a false condition does not render. An avatar inside another element, like a link, MUST count as one and take the group's variant, color and size too. Loose text MUST NOT render.

#### Scenario: with default slot

- **WHEN** the default slot has avatars
- **THEN** they show in the group, with nothing around them

#### Scenario: with default slot of a loop and a condition

- **WHEN** `max` is `2` and the slot has one avatar, a false condition and a loop of 3 avatars
- **THEN** the first avatar and the first one of the loop show
- **AND** the count is `+2`

#### Scenario: with default slot of an avatar inside another element

- **WHEN** `max` is `2` and the slot has an avatar inside a link and 2 more avatars
- **THEN** the link counts as one: it shows with the next avatar and the count `+1`
- **AND** the avatar inside it takes the group's variant, color and size
- **AND** the link has no ring

#### Scenario: with default slot and loose text

- **WHEN** the default slot has text next to an avatar
- **THEN** only the avatar shows

### Requirement: Slot overflow

The `overflow` slot MUST render in place of the count avatar, only when `max` leaves avatars out, and receive how many in `count`.

#### Scenario: with overflow slot

- **WHEN** the overflow slot is given, `max` is `2` and the group has 5 avatars
- **THEN** the slot content shows after the avatars, in place of the count avatar
- **AND** it receives `count`, `3`
- **AND** it shows over the avatar before it, with no ring when it is not an avatar (`*:not-data-[slot=avatar]:z-0`)

#### Scenario: with overflow slot and every avatar in view

- **WHEN** the overflow slot is given and `max` leaves no avatar out
- **THEN** the slot content does not show

### Requirement: Behavior localization

The avatar group MUST name its count avatar with the `moreCount` message of the current locale, with how many avatars it leaves out in place of `{count}`.

#### Scenario: the count is named from the locale

- **WHEN** `max` leaves 3 avatars out under a locale whose `moreCount` message is `{count} más`
- **THEN** the count avatar is named 3 más (`aria-label="3 más"`)
