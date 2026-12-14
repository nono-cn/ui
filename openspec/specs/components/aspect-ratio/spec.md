# AspectRatio

## Purpose

A box that keeps a ratio of width to height, taking its width from the layout and its height from the ratio, for content such as an image, a video or a map.

## Requirements

### Requirement: Default

The box MUST be a square as wide as its container, holding its content, when no props are given. It MUST keep its ratio when its content is taller, letting the content overflow.

#### Scenario: default

- **WHEN** the box renders with no props
- **THEN** it is as wide as its container and as tall as it is wide (`--aspect-ratio: 1`)
- **AND** the slot content shows inside
- **AND** it keeps its ratio when its content is taller, letting it overflow
- **AND** it is a positioning context for its content

### Requirement: Ratio

The box MUST take its height from `ratio`, its width divided by its height. A ratio that is not a positive number MUST fall back to 1.

#### Scenario: with ratio 16 / 9

- **WHEN** `ratio` is `16 / 9`
- **THEN** its height is 9/16 of its width (`--aspect-ratio: 1.7777777777777777`)

#### Scenario: with ratio 0

- **WHEN** `ratio` is `0`
- **THEN** it is a square (`--aspect-ratio: 1`)

#### Scenario: with ratio not a number

- **WHEN** `ratio` is not a number, like the string `'16 / 9'`
- **THEN** it is a square (`--aspect-ratio: 1`)

### Requirement: Anatomy

The aspect ratio anatomy MUST have one part, the root, rendered as a `div`.

#### Scenario: root is a div

- **WHEN** the root part renders
- **THEN** it is a `div`
