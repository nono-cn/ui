# AspectRatio

## Purpose

A box that keeps a ratio of width to height, taking its width from the layout and its height from the ratio, for content such as an image, a video or a map.

## Requirements

### Requirement: Common

Every aspect ratio MUST render as a box that takes its height from its ratio, holds its content and is a positioning context for it. It MUST keep its ratio when its content is taller, letting the content overflow.

#### Scenario: every aspect ratio

- **WHEN** the aspect ratio renders, whatever its props
- **THEN** its height follows its ratio, set as `--aspect-ratio` (`aspect-(--aspect-ratio)`)
- **AND** it keeps its ratio when its content is taller, letting it overflow (`min-h-0`)
- **AND** it is a positioning context for its content (`relative`)
- **AND** the slot content shows inside

### Requirement: Ratio

The aspect ratio MUST take its height from `ratio`, its width divided by its height, 1 by default, and set it as `--aspect-ratio`. A ratio that is not a positive number MUST fall back to 1.

#### Scenario: with ratio 1

- **WHEN** `ratio` is `1` or not given
- **THEN** it is as tall as it is wide (`--aspect-ratio: 1`)

#### Scenario: with ratio 16 / 9

- **WHEN** `ratio` is `16 / 9`
- **THEN** its height is 9/16 of its width (`--aspect-ratio: 1.7777777777777777`)

#### Scenario: with ratio 0

- **WHEN** `ratio` is `0`
- **THEN** it looks like 1

#### Scenario: with ratio not a number

- **WHEN** `ratio` is not a number, like the string `'16 / 9'`
- **THEN** it looks like 1

### Requirement: Anatomy

The aspect ratio anatomy MUST have one part, the root, rendered as a `div`.

#### Scenario: root is a div

- **WHEN** the root part renders
- **THEN** it is a `div`
