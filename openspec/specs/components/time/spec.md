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

The time MUST show `datetime`, a Date, a timestamp in milliseconds or a date string, as `useDates().format` gives it. It MUST pass that text to `TimeRoot` as `formatted`, and the moment, in ISO 8601 and in UTC, as `iso`. A value that is not a valid date, `null` included, MUST render an empty time, pass no `iso`, and give the default slot an empty `formatted`.

#### Scenario: with datetime

- **WHEN** `datetime` is `2026-04-22T08:30:00Z`, as a string, a Date or its timestamp, without `options`
- **THEN** it shows the text that `useDates().format` gives for it
- **AND** `TimeRoot` receives that text as `formatted`
- **AND** `TimeRoot` receives `2026-04-22T08:30:00.000Z` as `iso`

#### Scenario: with datetime invalid

- **WHEN** `datetime` is empty, `null` or not a valid date, like `not a date`
- **THEN** it has no text
- **AND** `TimeRoot` receives no `iso`

#### Scenario: with datetime invalid and default slot

- **WHEN** `datetime` is not a valid date, like `not a date`, and the default slot is given
- **THEN** the slot content still shows
- **AND** it receives an empty `formatted`

### Requirement: Prop options

The time MUST format its text with `options`, the options of `useDates().format`, `locale` included. `options` MUST NOT change the `iso` that `TimeRoot` receives.

#### Scenario: with options

- **WHEN** `datetime` is `2026-04-22T08:30:00Z` and `options` is `{ dateStyle: 'long', timeStyle: 'short', timeZone: 'Asia/Tokyo', locale: 'es-ES' }`
- **THEN** it shows the text that `useDates().format` gives for `datetime` with those `options`
- **AND** `TimeRoot` still receives `2026-04-22T08:30:00.000Z` as `iso`

### Requirement: Slot default

The `default` slot MUST render inside the `time`, in place of the formatted text. It MUST receive that text as `formatted`.

#### Scenario: with default slot

- **WHEN** the default slot is given
- **THEN** its content shows inside the `time`, in place of the formatted text
- **AND** it receives `formatted`, the text the time shows without the slot
