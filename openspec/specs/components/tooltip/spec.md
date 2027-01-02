# Tooltip

## Purpose

A short text over the page that names or describes the element it wraps, its trigger, when the pointer rests on it or the keyboard reaches it: ui-sdk's `Tooltip`, with an optional shortcut and an arrow that points at the trigger. Code can open it, close it and read its state through what it exposes.

## Requirements

### Requirement: Base

Every tooltip MUST show its content in ui-sdk's `TooltipContent`: a small raised box in the popover colors, never wider than 16rem nor than the room there is.

#### Scenario: every tooltip

- **WHEN** the tooltip renders, whatever its props
- **THEN** its content is ui-sdk's `TooltipContent`
- **AND** it is a row with a small gap, centered vertically (`flex items-center gap-1.5`)
- **AND** it is never wider than 16rem, nor than the room there is (`max-w-[min(16rem,var(--available-width))]`)
- **AND** it has a small padding (`px-2 py-1`)
- **AND** it has rounded corners (`rounded-md`)
- **AND** it has a border in the border color (`border border-border`)
- **AND** it has the popover background and text (`bg-popover text-popover-foreground`)
- **AND** it has a small shadow (`shadow-sm`)
- **AND** its text is extra small (`text-xs`)
- **AND** its lines have a similar length (`text-balance`)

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

- **WHEN** `shortcut` is empty or not given
- **THEN** there is no shortcut

### Requirement: Prop open

`open` MUST be passed to ui-sdk's `Tooltip`, and the tooltip MUST emit `update:open` with the new state each time ui-sdk's `Tooltip` does. Without it, ui-sdk's `Tooltip` MUST receive none, not `false`, which would keep it closed.

#### Scenario: with open

- **WHEN** `open` is true
- **THEN** ui-sdk's `Tooltip` receives it

#### Scenario: without open

- **WHEN** `open` is not given
- **THEN** ui-sdk's `Tooltip` receives none

#### Scenario: update:open

- **WHEN** ui-sdk's `Tooltip` emits `update:open`
- **THEN** the tooltip emits it once, with the same value

### Requirement: Prop defaultOpen

`defaultOpen` MUST be passed to ui-sdk's `Tooltip`. Without it, ui-sdk's `Tooltip` MUST receive none, not `false`, which would warn next to `open`.

#### Scenario: with defaultOpen

- **WHEN** `defaultOpen` is true
- **THEN** ui-sdk's `Tooltip` receives it

#### Scenario: without defaultOpen

- **WHEN** `defaultOpen` is not given
- **THEN** ui-sdk's `Tooltip` receives none

### Requirement: Prop delay

`delay` MUST be passed to ui-sdk's `Tooltip`.

#### Scenario: with delay

- **WHEN** `delay` is 100
- **THEN** ui-sdk's `Tooltip` receives it

### Requirement: Prop closeDelay

`closeDelay` MUST be passed to ui-sdk's `Tooltip`.

#### Scenario: with closeDelay

- **WHEN** `closeDelay` is 200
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

`closeOnPress` MUST be passed to ui-sdk's `Tooltip`. Without it, ui-sdk's `Tooltip` MUST receive none, not `false`, which would keep it open when its trigger is pressed.

#### Scenario: with closeOnPress

- **WHEN** `closeOnPress` is false
- **THEN** ui-sdk's `Tooltip` receives it

#### Scenario: without closeOnPress

- **WHEN** `closeOnPress` is not given
- **THEN** ui-sdk's `Tooltip` receives none

### Requirement: Prop type

`type`, `label` or `description`, MUST be passed to ui-sdk's `Tooltip`. With an unknown type, ui-sdk's `Tooltip` MUST receive none.

#### Scenario: with type

- **WHEN** `type` is `label`
- **THEN** ui-sdk's `Tooltip` receives it

#### Scenario: with type unknown

- **WHEN** `type` is not given, or not a type, like `title`
- **THEN** ui-sdk's `Tooltip` receives none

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

`sideOffset` MUST be passed to ui-sdk's `TooltipContent`. Without it, ui-sdk's `TooltipContent` MUST receive 8 with `arrow`, which leaves room for the arrow, and none without it.

#### Scenario: with sideOffset

- **WHEN** `sideOffset` is 12, or 0 with `arrow`
- **THEN** ui-sdk's `TooltipContent` receives it

#### Scenario: without sideOffset and with arrow

- **WHEN** `sideOffset` is not given and `arrow` is true
- **THEN** ui-sdk's `TooltipContent` receives 8

#### Scenario: without sideOffset and arrow

- **WHEN** neither `sideOffset` nor `arrow` is given
- **THEN** ui-sdk's `TooltipContent` receives none

### Requirement: Prop alignOffset

`alignOffset` MUST be passed to ui-sdk's `TooltipContent`.

#### Scenario: with alignOffset

- **WHEN** `alignOffset` is 12
- **THEN** ui-sdk's `TooltipContent` receives it

### Requirement: Prop collisionPadding

`collisionPadding` MUST be passed to ui-sdk's `TooltipContent`.

#### Scenario: with collisionPadding

- **WHEN** `collisionPadding` is 16
- **THEN** ui-sdk's `TooltipContent` receives it

### Requirement: Prop arrow

With `arrow`, the tooltip MUST show ui-sdk's `TooltipArrow` in its content: a small tilted square with the background of the content, half out of the edge next to the trigger, with a border only on the two sides that stay out. The pointer MUST go through it. Without `arrow`, there MUST be none.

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

#### Scenario: without arrow

- **WHEN** `arrow` is not given
- **THEN** there is no arrow

### Requirement: Prop arrowPadding

`arrowPadding` MUST be passed to ui-sdk's `TooltipContent`.

#### Scenario: with arrowPadding

- **WHEN** `arrowPadding` is 12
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

### Requirement: Prop ui

Every attribute a function of `ui` gives MUST reach its node, and no other, over the one the node already has. The ones a node excludes MUST NOT reach it. Each function MUST receive the `state` of its node's ui-sdk part.

#### Scenario: with ui

- **WHEN** a function of `ui` gives attributes, new ones like `data-*` or ones its node already has
- **THEN** `ui.content` reaches only ui-sdk's `TooltipContent`, except `id` and `role`
- **AND** `ui.shortcut` reaches only our `Kbd`, except the props of `Kbd`
- **AND** `ui.arrow` reaches only ui-sdk's `TooltipArrow`
- **AND** `ui.content` receives the `state` of ui-sdk's content (`open`, `instant`)
- **AND** `ui.shortcut` receives the `state` of ui-sdk's shortcut (`text`)
- **AND** `ui.arrow` receives the `state` of ui-sdk's arrow (`open`)

### Requirement: Attrs

Every attribute given to the tooltip MUST reach its trigger, and no other node, over the one ui-sdk gives it. `type` MUST NOT, as it is a prop of the tooltip. A listener MUST be added to the trigger's own for the same event, not put in its place.

#### Scenario: with attrs

- **WHEN** the tooltip is given attributes, new ones like `id` or ones its trigger already has like `aria-describedby`, and listeners
- **THEN** they reach only ui-sdk's `TooltipTrigger`, except `type`
- **AND** the trigger keeps its own listeners, with the given ones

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

The element in the `default` slot MUST be ui-sdk's `TooltipTrigger`. The slot MUST receive the `state` (`open`) and the `props` of ui-sdk's trigger.

#### Scenario: with default slot

- **WHEN** the default slot is given
- **THEN** its element is ui-sdk's `TooltipTrigger`
- **AND** the slot receives the `state` of ui-sdk's trigger (`open`)
- **AND** the slot receives the `props` of ui-sdk's trigger

### Requirement: Slot content

The tooltip MUST show the `content` slot in its content, in place of `text`. The slot MUST receive the `state` (`open`, `instant`) of ui-sdk's content.

#### Scenario: with content slot

- **WHEN** the content slot and `text` are given
- **THEN** the content shows the slot, without the text
- **AND** the slot receives the `state` of ui-sdk's content (`open`, `instant`)

### Requirement: Slot shortcut

With `shortcut`, the element in the `shortcut` slot MUST be ui-sdk's `TooltipShortcut`, in place of the `Kbd`. The slot MUST receive the `state` (`text`) and the `props` of ui-sdk's shortcut. Without `shortcut`, the slot MUST NOT show.

#### Scenario: with shortcut slot

- **WHEN** the shortcut slot and `shortcut` are given
- **THEN** its element shows in place of the `Kbd`
- **AND** its element is ui-sdk's `TooltipShortcut`
- **AND** the slot receives the `state` of ui-sdk's shortcut (`text`)
- **AND** the slot receives the `props` of ui-sdk's shortcut

#### Scenario: with shortcut slot and without shortcut

- **WHEN** the shortcut slot is given and `shortcut` is not
- **THEN** there is no shortcut

### Requirement: Expose setOpen, close, toggle, isOpen and focus

The tooltip MUST expose `setOpen(open, options?)`, `close(options?)`, `toggle(options?)`, `isOpen()` and `focus()`, the ones of the controller of ui-sdk's `Tooltip`.

#### Scenario: the methods of the controller

- **WHEN** the tooltip renders
- **THEN** each of them is the one of the controller that ui-sdk's `Tooltip` receives
