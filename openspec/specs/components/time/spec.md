# Time

## Purpose

A date or time formatted for the locale, inside a native `time` element that gives machines the moment in ISO 8601.

## Requirements

### Requirement: Base

Every time MUST render as a native `time` with no styles of its own, so it takes the text style around it.

#### Scenario: every time

- **WHEN** the time renders, whatever its props
- **THEN** it is a `time`
- **AND** it has no classes of its own

### Requirement: Prop datetime

The time MUST show `datetime`, a Date, a timestamp in milliseconds or a date string, as `useDates().format` gives it, and set its `datetime` attribute to that moment in ISO 8601, in UTC. A value that is not a valid date MUST render an empty time without a `datetime` attribute.

#### Scenario: with datetime

- **WHEN** `datetime` is `2026-04-22T08:30:00Z`, as a string, a Date or its timestamp
- **THEN** it shows the text that `useDates().format` gives for it
- **AND** its `datetime` is `2026-04-22T08:30:00.000Z`

#### Scenario: with datetime invalid

- **WHEN** `datetime` is not a valid date, like `not a date`
- **THEN** it is still a `time`
- **AND** it has no text
- **AND** it has no `datetime` attribute

### Requirement: Prop options

The time MUST format its text with `options`, the options of `useDates().format`, `locale` included. `options` MUST NOT change the `datetime` attribute.

#### Scenario: with options

- **WHEN** `options` is `{ dateStyle: 'long', timeStyle: 'short', timeZone: 'Asia/Tokyo', locale: 'es-ES' }`
- **THEN** it shows the text that `useDates().format` gives for `datetime` with those `options`
- **AND** its `datetime` is still `2026-04-22T08:30:00.000Z`

### Requirement: Slot default

The `default` slot MUST render in place of the formatted text, inside the same `time` with its `datetime` attribute. It MUST receive the text the time would show, `formatted`.

#### Scenario: with default slot

- **WHEN** the default slot is given and `datetime` is `2026-04-22T08:30:00Z`
- **THEN** the slot content shows in place of the formatted text
- **AND** the `time` keeps its `datetime`
- **AND** it receives `formatted`, the text the time shows without the slot
