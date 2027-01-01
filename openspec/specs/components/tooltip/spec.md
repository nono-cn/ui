# Tooltip

## Purpose

A short text over the page that names or describes the element it wraps, its trigger, when the pointer rests on it or the keyboard reaches it: ui-sdk's `Tooltip`.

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

### Requirement: Slot default

The element in the `default` slot MUST be ui-sdk's `TooltipTrigger`. The slot MUST receive the `state` (`open`) and the `props` of ui-sdk's trigger.

#### Scenario: with default slot

- **WHEN** the default slot is given
- **THEN** its element is ui-sdk's `TooltipTrigger`
- **AND** the slot receives the `state` of ui-sdk's trigger (`open`)
- **AND** the slot receives the `props` of ui-sdk's trigger

### Requirement: Slot content

The tooltip MUST show the `content` slot in its content, in place of `text`. The slot MUST receive the `state` (`open`, `instant`, `payload`) of ui-sdk's content.

#### Scenario: with content slot

- **WHEN** the content slot and `text` are given
- **THEN** the content shows the slot, without the text
- **AND** the slot receives the `state` of ui-sdk's content (`open`, `instant`, `payload`)
