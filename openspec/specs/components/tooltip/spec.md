# Tooltip

## Purpose

A short text over the page that names or describes the element it wraps, its trigger, when the pointer rests on it or the keyboard reaches it: ui-sdk's `Tooltip`, with an optional shortcut and an arrow that points at the trigger. Code can open it, close it and read its state through what it exposes.

## Requirements

### Requirement: Base

Every tooltip MUST show its content in ui-sdk's `TooltipContent`: a small raised box in the popover colors, never wider than the room there is. It MUST fade and grow from its trigger when it opens and the reverse when it closes, only fade when the user prefers reduced motion, and not animate when it opens at once, right after another tooltip.

#### Scenario: every tooltip

- **WHEN** the tooltip renders, whatever its props
- **THEN** its content is ui-sdk's `TooltipContent`
- **AND** it is a row with a small gap, centered vertically (`flex items-center gap-1.5`)
- **AND** it is never wider than the room there is (`max-w-(--available-width)`)
- **AND** it has a small padding (`px-2 py-1`)
- **AND** it has rounded corners (`rounded-md`)
- **AND** it has a border in the border color (`border border-border`)
- **AND** it has the popover background and text (`bg-popover text-popover-foreground`)
- **AND** it has a medium shadow (`shadow-md`)
- **AND** its text is extra small (`text-xs`)
- **AND** its lines have a similar length (`text-balance`)
- **AND** its opacity and its scale change smoothly (`transition-[opacity,scale]`)
- **AND** it grows from its trigger (`origin-(--transform-origin)`)
- **AND** it starts to open transparent and slightly smaller (`data-starting-style:opacity-0 motion-safe:data-starting-style:scale-95`)
- **AND** it ends closing transparent and slightly smaller (`data-ending-style:opacity-0 motion-safe:data-ending-style:scale-95`)
- **AND** it opens and closes at its full size when the user prefers reduced motion (`motion-safe:`)
- **AND** it does not animate when it opens at once (`data-instant:transition-none`)

### Requirement: Prop text

The tooltip MUST show `text` in its content.

#### Scenario: with text

- **WHEN** `text` is `Add to library`
- **THEN** the content shows Add to library

### Requirement: Prop shortcut

`shortcut` MUST be passed to ui-sdk's `Tooltip`. The tooltip MUST show it after the text, in a small `Kbd` that is ui-sdk's `TooltipShortcut`. An empty or missing `shortcut` MUST show none.

#### Scenario: with shortcut

- **WHEN** `shortcut` is `mod+s`
- **THEN** ui-sdk's `Tooltip` receives it
- **AND** our `Kbd` shows inside the content, after the text
- **AND** that `Kbd` receives the shortcut, with size `sm`
- **AND** that `Kbd` is ui-sdk's `TooltipShortcut`

#### Scenario: with shortcut empty

- **WHEN** `shortcut` is empty or not given, with or without the shortcut slot
- **THEN** there is no shortcut

### Requirement: Prop open

`open` MUST be passed to ui-sdk's `Tooltip`, and the tooltip MUST emit `update:open` with the new state each time ui-sdk's `Tooltip` does. Without it, ui-sdk's `Tooltip` MUST receive none, not `false`, which would keep it closed.

#### Scenario: with open

- **WHEN** `open` is true
- **THEN** ui-sdk's `Tooltip` receives it

#### Scenario: without open

- **WHEN** `open` is not given
- **THEN** ui-sdk's `Tooltip` receives none

#### Scenario: opening updates the model

- **WHEN** the tooltip is closed and its trigger takes the keyboard focus
- **THEN** it emits `update:open` once, with `true`

### Requirement: Prop defaultOpen

`defaultOpen` MUST be passed to ui-sdk's `Tooltip`.

#### Scenario: with defaultOpen

- **WHEN** `defaultOpen` is true
- **THEN** ui-sdk's `Tooltip` receives it

### Requirement: Prop delay

`delay` MUST be passed to ui-sdk's `Tooltip`.

#### Scenario: with delay

- **WHEN** `delay` is `100`
- **THEN** ui-sdk's `Tooltip` receives it

### Requirement: Prop closeDelay

`closeDelay` MUST be passed to ui-sdk's `Tooltip`.

#### Scenario: with closeDelay

- **WHEN** `closeDelay` is `200`
- **THEN** ui-sdk's `Tooltip` receives it

### Requirement: Prop disabled

`disabled` MUST be passed to ui-sdk's `Tooltip`.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** ui-sdk's `Tooltip` receives it

### Requirement: Prop toggleable

`toggleable` MUST be passed to ui-sdk's `Tooltip`.

#### Scenario: with toggleable

- **WHEN** `toggleable` is true
- **THEN** ui-sdk's `Tooltip` receives it

### Requirement: Prop closeOnPress

`closeOnPress` MUST be passed to ui-sdk's `Tooltip`. Without it, ui-sdk's `Tooltip` MUST receive none, not `false`, which would keep it open after a press.

#### Scenario: with closeOnPress false

- **WHEN** `closeOnPress` is false
- **THEN** ui-sdk's `Tooltip` receives it

#### Scenario: without closeOnPress

- **WHEN** `closeOnPress` is not given
- **THEN** ui-sdk's `Tooltip` receives none

### Requirement: Prop type

`type` MUST be passed to ui-sdk's `Tooltip`.

#### Scenario: with type

- **WHEN** `type` is `label`
- **THEN** ui-sdk's `Tooltip` receives it

### Requirement: Prop side

`side`, `top`, `right`, `bottom` or `left`, MUST be passed to ui-sdk's `TooltipContent`, top by default. An unknown side MUST fall back to top.

#### Scenario: with side

- **WHEN** `side` is `bottom`
- **THEN** ui-sdk's `TooltipContent` receives it

#### Scenario: with side unknown

- **WHEN** `side` is not given, or not a side, like `center`
- **THEN** ui-sdk's `TooltipContent` receives `top`

### Requirement: Prop align

`align`, `start`, `center` or `end`, MUST be passed to ui-sdk's `TooltipContent`, center by default. An unknown align MUST fall back to center.

#### Scenario: with align

- **WHEN** `align` is `start`
- **THEN** ui-sdk's `TooltipContent` receives it

#### Scenario: with align unknown

- **WHEN** `align` is not given, or not an align, like `top`
- **THEN** ui-sdk's `TooltipContent` receives `center`

### Requirement: Prop sideOffset

`sideOffset` MUST be passed to ui-sdk's `TooltipContent`. Without it, ui-sdk's `TooltipContent` MUST receive `8` with `arrow`, which leaves room for the arrow, and none without it.

#### Scenario: with sideOffset

- **WHEN** `sideOffset` is `0` or `12`, with or without `arrow`
- **THEN** ui-sdk's `TooltipContent` receives it

#### Scenario: without sideOffset and with arrow

- **WHEN** `sideOffset` is not given and `arrow` is true
- **THEN** ui-sdk's `TooltipContent` receives `8`

#### Scenario: without sideOffset and arrow

- **WHEN** neither `sideOffset` nor `arrow` is given
- **THEN** ui-sdk's `TooltipContent` receives no `sideOffset`

### Requirement: Prop alignOffset

`alignOffset` MUST be passed to ui-sdk's `TooltipContent`.

#### Scenario: with alignOffset

- **WHEN** `alignOffset` is `12`
- **THEN** ui-sdk's `TooltipContent` receives it

### Requirement: Prop collisionPadding

`collisionPadding` MUST be passed to ui-sdk's `TooltipContent`.

#### Scenario: with collisionPadding

- **WHEN** `collisionPadding` is `16`
- **THEN** ui-sdk's `TooltipContent` receives it

### Requirement: Prop anchor

`anchor` MUST be passed to ui-sdk's `TooltipContent`.

#### Scenario: with anchor

- **WHEN** `anchor` is a CSS selector
- **THEN** ui-sdk's `TooltipContent` receives it

### Requirement: Prop container

`container` MUST be passed to ui-sdk's `Tooltip`.

#### Scenario: with container

- **WHEN** `container` is an element
- **THEN** ui-sdk's `Tooltip` receives it

### Requirement: Prop arrow

With `arrow`, the tooltip MUST show ui-sdk's `TooltipArrow` in its content: a small tilted square with the background of the content, half out of the edge next to the trigger, with a border only on the two sides that stay out. The pointer MUST go through it. `arrowPadding`, which only tunes the arrow, MUST be passed to ui-sdk's `TooltipContent`. Without `arrow`, there MUST be none.

#### Scenario: with arrow

- **WHEN** `arrow` is true
- **THEN** ui-sdk's `TooltipArrow` renders inside the content
- **AND** it is a small square (`size-2.5`)
- **AND** it is tilted, so that a corner points at the trigger (`rotate-45`)
- **AND** it has the popover background (`bg-popover`)
- **AND** the pointer goes through it (`pointer-events-none`)

#### Scenario: with arrow and side top

- **WHEN** `arrow` is true and the content is above the trigger
- **THEN** the arrow is half out of the content's bottom edge (`data-[side=top]:-bottom-[5px]`)
- **AND** only its right and bottom sides show a border (`border border-transparent data-[side=top]:border-r-border data-[side=top]:border-b-border`)

#### Scenario: with arrow and side right

- **WHEN** `arrow` is true and the content is at the right of the trigger
- **THEN** the arrow is half out of the content's left edge (`data-[side=right]:-left-[5px]`)
- **AND** only its bottom and left sides show a border (`border border-transparent data-[side=right]:border-b-border data-[side=right]:border-l-border`)

#### Scenario: with arrow and side bottom

- **WHEN** `arrow` is true and the content is below the trigger
- **THEN** the arrow is half out of the content's top edge (`data-[side=bottom]:-top-[5px]`)
- **AND** only its top and left sides show a border (`border border-transparent data-[side=bottom]:border-t-border data-[side=bottom]:border-l-border`)

#### Scenario: with arrow and side left

- **WHEN** `arrow` is true and the content is at the left of the trigger
- **THEN** the arrow is half out of the content's right edge (`data-[side=left]:-right-[5px]`)
- **AND** only its top and right sides show a border (`border border-transparent data-[side=left]:border-t-border data-[side=left]:border-r-border`)

#### Scenario: with arrow and arrowPadding

- **WHEN** `arrow` is true and `arrowPadding` is `12`
- **THEN** ui-sdk's `TooltipContent` receives `arrowPadding`

#### Scenario: without arrow

- **WHEN** `arrow` is not given
- **THEN** there is no arrow

### Requirement: Emit openChange

The tooltip MUST emit `openChange` when ui-sdk's `Tooltip` does, with the same values.

#### Scenario: openChange

- **WHEN** ui-sdk's `Tooltip` emits `openChange`
- **THEN** the tooltip emits it once, with the same values

### Requirement: Emit openChangeComplete

The tooltip MUST emit `openChangeComplete` when ui-sdk's `Tooltip` does, with the same value.

#### Scenario: openChangeComplete

- **WHEN** ui-sdk's `Tooltip` emits `openChangeComplete`
- **THEN** the tooltip emits it once, with the same value

### Requirement: Slot default

The element in the `default` slot MUST be ui-sdk's `TooltipTrigger`, with no element around it. It MUST keep its own `type`, and MUST NOT get the one that ui-sdk gives its trigger, which only suits a button. It MUST keep its own `aria-describedby`, with the tooltip's after it. The slot MUST receive `open`, whether the tooltip is open.

#### Scenario: with default slot

- **WHEN** the default slot has a link
- **THEN** the link is ui-sdk's `TooltipTrigger`
- **AND** there is no element of the tooltip around it
- **AND** it has no `type`

#### Scenario: with default slot and a type

- **WHEN** the default slot has a button with `type` `submit`
- **THEN** the button keeps it

#### Scenario: with default slot and an aria-describedby

- **WHEN** the default slot has a button with its own `aria-describedby`
- **THEN** the button is described by its own and by the content, in that order

#### Scenario: with default slot and an open

- **WHEN** the default slot is given and the tooltip opens
- **THEN** it receives `open` as `false` before and as `true` after

### Requirement: Slot content

The `content` slot MUST render in the content, in place of `text`. It MUST receive the same props as the `default` slot.

#### Scenario: with content slot

- **WHEN** the content slot is given, with or without `text`
- **THEN** the slot content shows in the content, in place of the text
- **AND** it receives the same props as the default slot

### Requirement: Slot shortcut

With `shortcut`, the element in the `shortcut` slot MUST be ui-sdk's `TooltipShortcut`, in place of the `Kbd`. The slot MUST receive `text`, the shortcut as ui-sdk's `TooltipShortcut` writes it for the platform.

#### Scenario: with shortcut slot

- **WHEN** the shortcut slot has a `span` and `shortcut` is `mod+s`
- **THEN** the `span` shows in place of the `Kbd`
- **AND** the `span` is ui-sdk's `TooltipShortcut`
- **AND** the slot receives `text`, the shortcut as a `Kbd` shows it

### Requirement: Expose setOpen, close, toggle, isOpen and focus

The tooltip MUST expose `setOpen(open, options?)`, `close(options?)`, `toggle(options?)`, `isOpen()` and `focus()`, the ones of the controller of ui-sdk's `Tooltip`.

#### Scenario: the methods of the controller

- **WHEN** any of them is called
- **THEN** it calls the one of the controller, with the same arguments
- **AND** it returns what that one returns
