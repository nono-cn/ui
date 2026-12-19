# Attachment

## Purpose

A file in a message or a composer: an image or an icon, a label, a description, its upload status and a close button, as a card or as a thumbnail, in the sizes of the theme.

## Requirements

### Requirement: Common

Every attachment MUST render as a row, or a column, that never grows wider than its container, with a media box and a body for its text, and MUST mark its status on its root (`data-status`).

#### Scenario: every attachment

- **WHEN** the attachment renders, whatever its props
- **THEN** it is a `div`, a flex box no wider than its container, the positioning context of what floats over it (`group/attachment relative flex max-w-full`)
- **AND** it is marked with its status (`data-status`)
- **AND** its media is a `div` that does not shrink, centers what it holds and clips it (`relative flex shrink-0 items-center justify-center overflow-hidden`)
- **AND** its body is a `div` column after the media, that takes the room left and can shrink (`flex min-w-0 flex-1 flex-col`)

### Requirement: Label

The attachment MUST show `label` in its body, on one line. An empty or missing `label` MUST render no label.

#### Scenario: with label

- **WHEN** `label` is `report.pdf`
- **THEN** a `span` shows report.pdf at the top of the body, medium weight, cut with an ellipsis when it does not fit (`truncate font-medium`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no label

### Requirement: Description

The attachment MUST show `description` under the label, on one line. An empty or missing `description` MUST render no description.

#### Scenario: with description

- **WHEN** `description` is `PDF · 1.8 MB`
- **THEN** a `span` shows it under the label, in muted text, cut with an ellipsis when it does not fit (`truncate text-muted-foreground`)

#### Scenario: with description empty

- **WHEN** `description` is empty or not given
- **THEN** there is no description

### Requirement: Image

The attachment MUST show `image` in its media box, in place of the icon, as a decorative image. An empty or missing `image` MUST show the icon.

#### Scenario: with image

- **WHEN** `image` is a URL
- **THEN** an `img` with that `src` fills the media box, cropped to cover it (`size-full object-cover`), and there is no icon
- **AND** it is decorative (`alt=""`)

#### Scenario: with image empty

- **WHEN** `image` is empty or not given
- **THEN** there is no image, and the media box shows the icon

### Requirement: Icon

Without an image, the idle attachment MUST show the icon named by `icon`, file by default, centered in its media box and hidden from screen readers.

#### Scenario: with icon

- **WHEN** `icon` is `image`
- **THEN** the media box shows the image icon, placed over it (`absolute`), hidden from screen readers (`aria-hidden="true"`)

### Requirement: Status

The attachment MUST show its upload state after `status`: `idle`, `uploading` or `error`, idle by default. While uploading or on error, it MUST show over the media box a layer with `loadingIcon`, spinner by default, or `errorIcon`, error by default, in place of the icon. An unknown status MUST fall back to idle.

#### Scenario: with status idle

- **WHEN** `status` is `idle` or not given
- **THEN** it is marked idle (`data-status="idle"`), with no layer over the media box
- **AND** the media box is muted (`bg-muted text-muted-foreground`)

#### Scenario: with status uploading

- **WHEN** `status` is `uploading`
- **THEN** it is marked uploading and busy (`data-status="uploading"`, `aria-busy="true"`)
- **AND** a `div` layer covers the media box and centers the loading icon, the spinner, which spins (`absolute inset-0 flex items-center justify-center`, `animate-spin`), with no icon under it
- **AND** the label shimmers (`shimmer`)

#### Scenario: with status error

- **WHEN** `status` is `error`
- **THEN** it is marked as failed (`data-status="error"`), not busy
- **AND** the layer over the media box shows the error icon, with no icon under it
- **AND** the card's border, the media box and the description are in the error color (`border-error/40`, `bg-error/10 text-error`, `text-error`)

#### Scenario: with status unknown

- **WHEN** `status` is not a status, like `done`
- **THEN** it looks like idle

#### Scenario: with status uploading and image

- **WHEN** `status` is `uploading` and `image` is set
- **THEN** the image fades under the loading icon (`opacity-50`)

#### Scenario: with status error and image

- **WHEN** `status` is `error` and `image` is set
- **THEN** the image fades under the error icon (`opacity-50`)

#### Scenario: with status uploading and loadingIcon

- **WHEN** `status` is `uploading` and `loadingIcon` is `refresh`
- **THEN** the layer shows the refresh icon, spinning, in place of the spinner

#### Scenario: with status error and errorIcon

- **WHEN** `status` is `error` and `errorIcon` is `warning`
- **THEN** the layer shows the warning icon in place of the error icon

### Requirement: Variant

The attachment MUST take its look from `variant`: `card`, a bordered box with the media and the text, card by default, or `thumbnail`, only the media box, with the body kept for screen readers and the actions floating over its corner. An unknown variant MUST fall back to card.

#### Scenario: with variant card

- **WHEN** `variant` is `card` or not given
- **THEN** it is a box with rounded corners, a border and the card's colors (`rounded-lg border border-border bg-card text-card-foreground`)
- **AND** the media box has its corners rounded to fit inside the card (`rounded-[max(0px,calc(--theme(--radius-lg)-0.25rem))]`)

#### Scenario: with variant thumbnail

- **WHEN** `variant` is `thumbnail`
- **THEN** it has no border nor background, does not shrink and takes the foreground color (`shrink-0 text-foreground`)
- **AND** the media box is a full-width square with rounded corners and a border drawn inside (`aspect-square w-full rounded-lg outline -outline-offset-1 outline-border`)
- **AND** the body is only for screen readers (`sr-only`)
- **AND** the actions float over the top-end corner, hidden until the attachment is hovered or holds focus where the device can hover (`absolute -end-1.5 -top-1.5`, `[@media(hover:hover)]:opacity-0 group-focus-within/attachment:opacity-100 group-hover/attachment:opacity-100`)
- **AND** the close button is in the foreground color, with the background color for its icon (`[&>[data-ui=attachment-close-button]]:bg-foreground [&>[data-ui=attachment-close-button]]:text-background`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `tile`
- **THEN** it looks like card

#### Scenario: with variant thumbnail and status error

- **WHEN** `variant` is `thumbnail` and `status` is `error`
- **THEN** the border of the media box is in the error color (`outline-error/40`)

### Requirement: Size

The attachment MUST set its text size, its icons, its description and, as a card, its padding, gap and media box after `size`, from `xs` to `xl`, md by default; as a thumbnail, its width. The close button MUST be xs, or sm on lg and xl cards. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** its text is extra small and its description smaller still (`text-xs`, `text-[10px]/3`)
- **AND** the card is tight, with a little more room at the end (`gap-1.5 p-1 pe-1.5`), and the media box is the smallest (`size-7`)
- **AND** its icons are the smallest (`size-3.5`), and the close button is xs

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** its text is extra small and its description a little smaller (`text-xs`, `text-[11px]/4`)
- **AND** the card has a small padding (`gap-2 p-1.5 pe-2`), and the media box is a step larger (`size-8`)
- **AND** its icons are a step larger (`size-4`), and the close button is xs

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** its text is small and its description extra small (`text-sm`, `text-xs`)
- **AND** the card has a medium padding and a minimum width (`gap-2.5 p-2 pe-2.5 min-w-40`), and the media box is medium (`size-10`)
- **AND** its icons are medium (`size-5`), and the close button is xs

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** its text is small and its description extra small (`text-sm`, `text-xs`)
- **AND** the card has a larger padding and minimum width (`gap-3 p-2.5 pe-3 min-w-48`), and the media box is a step larger (`size-12`)
- **AND** its icons are a step larger (`size-6`), and the close button is sm

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** its text is base size and its description small (`text-base`, `text-sm`)
- **AND** the card has the largest padding and minimum width (`gap-3.5 p-3 pe-3.5 min-w-56`), and the media box is the largest (`size-14`)
- **AND** its icons are the largest (`size-7`), and the close button is sm

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

#### Scenario: with size xs and variant thumbnail

- **WHEN** `size` is `xs` and `variant` is `thumbnail`
- **THEN** the thumbnail is the narrowest (`w-10`), and the close button is xs

#### Scenario: with size sm and variant thumbnail

- **WHEN** `size` is `sm` and `variant` is `thumbnail`
- **THEN** the thumbnail is a step wider (`w-12`), and the close button is xs

#### Scenario: with size md and variant thumbnail

- **WHEN** `size` is `md` and `variant` is `thumbnail`
- **THEN** the thumbnail is a step wider (`w-14`), and the close button is xs

#### Scenario: with size lg and variant thumbnail

- **WHEN** `size` is `lg` and `variant` is `thumbnail`
- **THEN** the thumbnail is a step wider (`w-20`), and the close button is xs

#### Scenario: with size xl and variant thumbnail

- **WHEN** `size` is `xl` and `variant` is `thumbnail`
- **THEN** the thumbnail is the widest (`w-30`), and the close button is xs

### Requirement: Orientation

The card MUST lay out its media, body and actions after `orientation`: `horizontal`, a row, horizontal by default, or `vertical`, a column of fixed width with a square media box over the body and the actions floating over the media's corner. The thumbnail MUST ignore it. An unknown orientation MUST fall back to horizontal.

#### Scenario: with orientation horizontal

- **WHEN** `orientation` is `horizontal` or not given
- **THEN** the card is a row as wide as its content, its parts centered on its cross axis (`w-fit items-center`)

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical`
- **THEN** the card is a column that does not shrink (`shrink-0 flex-col`)
- **AND** the media box is a full-width square (`aspect-square w-full`), and its icon is half again as large (`scale-150`)
- **AND** the body has a little side padding (`px-0.5`)
- **AND** the actions float over the top-end corner of the media box, and the close button has a translucent background that blurs what is behind it (`absolute end-2.5 top-2.5`, `[&>[data-ui=attachment-close-button]]:bg-background/75 [&>[data-ui=attachment-close-button]]:backdrop-blur-xs`)

#### Scenario: with orientation unknown

- **WHEN** `orientation` is not an orientation, like `diagonal`
- **THEN** it looks like horizontal

#### Scenario: with orientation vertical and size xs

- **WHEN** `orientation` is `vertical` and `size` is `xs`
- **THEN** the card is the narrowest (`w-20`)

#### Scenario: with orientation vertical and size sm

- **WHEN** `orientation` is `vertical` and `size` is `sm`
- **THEN** the card is a step wider (`w-24`)

#### Scenario: with orientation vertical and size md

- **WHEN** `orientation` is `vertical` and `size` is `md`
- **THEN** the card is a step wider (`w-32`)

#### Scenario: with orientation vertical and size lg

- **WHEN** `orientation` is `vertical` and `size` is `lg`
- **THEN** the card is a step wider (`w-40`)

#### Scenario: with orientation vertical and size xl

- **WHEN** `orientation` is `vertical` and `size` is `xl`
- **THEN** the card is the widest (`w-48`)

#### Scenario: with orientation vertical and variant thumbnail

- **WHEN** `orientation` is `vertical` and `variant` is `thumbnail`
- **THEN** it looks like a thumbnail

### Requirement: Closable

The attachment MUST show a close button in its actions when `closable` is true, false by default. It MUST be a plain, neutral, round button with the x icon, sized by `size` and `variant`, with `closeButton` over those defaults. Without `closable` nor the actions slot, there MUST be no actions node.

#### Scenario: with closable

- **WHEN** `closable` is true
- **THEN** the actions are a `div` row after the body that does not shrink, its controls a little apart (`flex shrink-0 items-center gap-1`)
- **AND** they show a `button` of type button, plain, neutral and round, with the x icon (`rounded-full`)

#### Scenario: without closable

- **WHEN** `closable` is false or not given
- **THEN** there is no close button and no actions

#### Scenario: with closable and label empty

- **WHEN** `closable` is true and `label` is empty
- **THEN** the close button is named only by its own label (`aria-label`), with no `aria-labelledby`

#### Scenario: with closable and closeButton

- **WHEN** `closable` is true and `closeButton` sets `variant` `soft` and `icon` `trash2`
- **THEN** the close button is soft, with the trash icon, and keeps the rest of its defaults

### Requirement: Slots

The `media` slot MUST render in the media box in place of the image and the icon, under the status layer. The `status` slot MUST render in the status layer in place of the loading and error icons. The `label` and `description` slots MUST render in place of their props' text, and their node MUST render when either the slot or the prop is given. The `content` slot MUST render at the end of the body. The `actions` slot MUST render in the actions, before the close button, and the actions MUST render when either it or `closable` is given. The `close` slot MUST render in place of the close button, and its first element MUST take the button's name and close the attachment when pressed.

#### Scenario: with media slot

- **WHEN** the media slot is given, with `image` and `status` `uploading`
- **THEN** the slot content shows in the media box, in place of the image, with the loading layer over it

#### Scenario: with status slot

- **WHEN** the status slot is given and `status` is `uploading`
- **THEN** the slot content shows in the layer over the media box, in place of the loading icon

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the label, which still names the close button

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without `description`
- **THEN** the slot content shows in the description, in place of its text

#### Scenario: with content slot

- **WHEN** the content slot is given
- **THEN** the slot content shows in the body, after the description

#### Scenario: with actions slot

- **WHEN** the actions slot is given, with or without `closable`
- **THEN** the slot content shows in the actions, before the close button when there is one

#### Scenario: with close slot

- **WHEN** the close slot is given and `closable` is true
- **THEN** the slot content shows in the actions in place of the close button, named like it (`aria-label`, `aria-labelledby`)

### Requirement: Events

The attachment MUST emit `close` when it is closed, by pressing the close button or the first element of the close slot, or by the `close` it passes to that slot. It MUST NOT hide itself: the parent removes it.

#### Scenario: pressing the close button closes it

- **WHEN** the user presses the close button
- **THEN** it emits `close` once

#### Scenario: pressing the close slot closes it

- **WHEN** the user presses the element of the close slot
- **THEN** it emits `close` once

### Requirement: Slot props

The `status` slot MUST receive the `status`, `uploading` or `error`. The `close` slot MUST receive `close`, which emits `close`.

#### Scenario: the status slot receives the status

- **WHEN** the status slot renders with `status` `error`
- **THEN** it receives `status` `error`

#### Scenario: the close slot receives close

- **WHEN** the close slot calls the `close` it receives
- **THEN** it emits `close` once

### Requirement: Expose

The attachment MUST expose `close`, which emits `close` and returns true when it is closable, and returns false without emitting when it is not.

#### Scenario: expose closes a closable attachment

- **WHEN** `close` is called with `closable` true
- **THEN** it returns true and emits `close` once

#### Scenario: expose does not close an attachment that is not closable

- **WHEN** `close` is called with `closable` false
- **THEN** it returns false and does not emit `close`

### Requirement: Announcements

The attachment MUST be announced as busy while uploading. The image and the icons MUST be hidden from screen readers. The close button MUST be named by its own label followed by the attachment's label, so it reads as Remove report.pdf, and by its own label alone without a label.

#### Scenario: an uploading attachment is busy

- **WHEN** `status` is `uploading`
- **THEN** screen readers hear it as busy (`aria-busy="true"`)

#### Scenario: the close button names the attachment

- **WHEN** `closable` is true and `label` is `report.pdf`
- **THEN** the close button is named by itself and by the label (`aria-labelledby`), and screen readers hear Remove report.pdf

### Requirement: Localization

The close button MUST take its label from the `remove` message of the locale.

#### Scenario: the close button follows the locale

- **WHEN** the locale's `remove` message is `Quitar`
- **THEN** the close button's label is Quitar (`aria-label`)
