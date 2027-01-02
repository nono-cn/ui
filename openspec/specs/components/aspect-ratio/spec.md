# AspectRatio

## Purpose

A box that keeps a ratio of width to height, taking its width from the layout and its height from the ratio, for content such as an image, a video or a map.

## Requirements

### Requirement: Base

Every aspect ratio MUST render as a `div` that takes its height from its ratio and is a positioning context for its content. It MUST keep its ratio when its content is taller, letting the content overflow, or when a sibling in a flex row is taller, and MUST NOT shrink in a flex container.

#### Scenario: every aspect ratio

- **WHEN** the aspect ratio renders, whatever its props
- **THEN** it is a `div`
- **AND** its height follows its ratio (`aspect-(--aspect-ratio)`)
- **AND** it keeps its ratio when its content is taller, letting it overflow (`min-h-0`)
- **AND** it keeps its ratio beside a taller sibling in a flex row (`h-fit`)
- **AND** it does not shrink in a flex container (`shrink-0`)
- **AND** it is a positioning context for its content (`relative`)

### Requirement: Prop ratio

The aspect ratio MUST set `ratio`, its width divided by its height, on its root as `--aspect-ratio`, 1 by default. A ratio that is not a finite positive number MUST fall back to 1.

#### Scenario: with ratio 1

- **WHEN** `ratio` is `1` or not given
- **THEN** it is as tall as it is wide

#### Scenario: with ratio 16 / 9

- **WHEN** `ratio` is `16 / 9`
- **THEN** it sets `--aspect-ratio` to `1.7777777777777777`
- **AND** its height is 9/16 of its width

#### Scenario: with ratio not positive

- **WHEN** `ratio` is `0` or negative, like `-1`
- **THEN** it looks like 1

#### Scenario: with ratio not finite

- **WHEN** `ratio` is not a finite number, like `Infinity`, `NaN` or the string `'16 / 9'`
- **THEN** it looks like 1

### Requirement: Prop ui

Every attribute a function of `ui` gives MUST reach its node, and no other, over the one the node already has. The ones a node excludes MUST NOT reach it.

#### Scenario: with ui

- **WHEN** a function of `ui` gives attributes, new ones like `data-*` or ones its node already has
- **THEN** `ui.root` reaches only the root, except the props of `AspectRatioRoot`

### Requirement: Attrs

Every attribute given to the aspect ratio MUST reach its root, and no other node, over the one the root already has. The ones of `ui.root` MUST win over them.

#### Scenario: with attrs

- **WHEN** the aspect ratio is given attributes, new ones like `id` or ones its root already has like `class`
- **THEN** they reach only the root
- **AND** the ones that `ui.root` gives too are the ones of `ui.root`

### Requirement: Slot default

The aspect ratio MUST show the `default` slot inside its box.

#### Scenario: with default slot

- **WHEN** the default slot is given
- **THEN** the box shows the slot
