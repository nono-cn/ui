# AspectRatio

## Purpose

A box that keeps a ratio of width to height, taking its width from the layout and its height from the ratio, for content such as an image, a video or a map.

## Requirements

### Requirement: Base

Every aspect ratio MUST render as a div that takes its height from its ratio and is a positioning context for its content. It MUST keep its ratio when its content is taller, letting the content overflow, and in a flex column with no room for it.

#### Scenario: every aspect ratio

- **WHEN** the aspect ratio renders, whatever its props
- **THEN** it is a `div`
- **AND** its height follows its ratio, set as `--aspect-ratio` (`aspect-(--aspect-ratio)`)
- **AND** it keeps its ratio when its content is taller, letting it overflow (`min-h-0`)
- **AND** it does not shrink in a flex container (`shrink-0`)
- **AND** it is a positioning context for its content (`relative`)

### Requirement: Prop ratio

The aspect ratio MUST take its height from `ratio`, its width divided by its height, 1 by default, and set it as `--aspect-ratio`. A ratio that is not a finite positive number MUST fall back to 1.

#### Scenario: with ratio 1

- **WHEN** `ratio` is `1` or not given
- **THEN** it is as tall as it is wide (`--aspect-ratio: 1`)

#### Scenario: with ratio 16 / 9

- **WHEN** `ratio` is `16 / 9`
- **THEN** its height is 9/16 of its width (`--aspect-ratio: 1.7777777777777777`)

#### Scenario: with ratio not positive

- **WHEN** `ratio` is `0` or negative, like `-1`
- **THEN** it looks like 1

#### Scenario: with ratio not finite

- **WHEN** `ratio` is not a finite number, like `Infinity`, `NaN` or the string `'16 / 9'`
- **THEN** it looks like 1

### Requirement: Slot default

The `default` slot MUST render inside the box.

#### Scenario: with default slot

- **WHEN** the default slot is given
- **THEN** the slot content shows inside the box
