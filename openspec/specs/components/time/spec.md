# Time

## Purpose

A date or time formatted for the locale, inside a native `time` element that gives machines the moment in ISO 8601.

## Requirements

### Requirement: Common

Every time MUST render as a native `time` with no styles of its own, so it takes the text style around it.

#### Scenario: every time

- **WHEN** the time renders, whatever its props
- **THEN** it is a `time`
- **AND** it has no classes of its own

### Requirement: Datetime

The time MUST show `datetime`, a Date, a timestamp in milliseconds or a date string, formatted for the locale, and set its `datetime` attribute to that moment in ISO 8601, in UTC. Without `options`, it MUST show the numeric date of the locale. A value that is not a valid date MUST render an empty time without a `datetime` attribute.

#### Scenario: with datetime

- **WHEN** `datetime` is `2026-04-22T08:30:00Z`
- **THEN** it shows 4/22/2026, the numeric date of the locale
- **AND** its `datetime` is `2026-04-22T08:30:00.000Z`

#### Scenario: with datetime invalid

- **WHEN** `datetime` is not a valid date, like `not a date`
- **THEN** it is an empty time, with no text
- **AND** it has no `datetime` attribute

### Requirement: Options

The time MUST format its text with `options`, which takes any `Intl.DateTimeFormat` option and `locale`, a BCP 47 tag that overrides the locale of the app. A `locale` that is not a valid tag MUST fall back to the locale of the app. `options` MUST NOT change the `datetime` attribute.

#### Scenario: with options dateStyle and timeStyle

- **WHEN** `options` is `{ dateStyle: 'long', timeStyle: 'short' }`
- **THEN** it shows April 22, 2026 at 8:30 AM, in the time zone of the browser (UTC in the test browser)
- **AND** its `datetime` is still `2026-04-22T08:30:00.000Z`

#### Scenario: with options locale

- **WHEN** `options.locale` is `es-ES`
- **THEN** it shows 22/4/2026, the numeric date in Spanish of Spain

#### Scenario: with options locale invalid

- **WHEN** `options.locale` is not a valid tag, like `not a locale`
- **THEN** it shows 4/22/2026, as in the locale of the app

### Requirement: Slots

The `default` slot MUST render in place of the formatted text, inside the same `time` with its `datetime` attribute.

#### Scenario: with default slot

- **WHEN** the default slot is given
- **THEN** the slot content shows in place of the formatted text
- **AND** the `time` keeps its `datetime`

### Requirement: Slot props

The time MUST pass the `default` slot the text it would show, `formatted`.

#### Scenario: default slot receives the formatted text

- **WHEN** the default slot is given and `datetime` is `2026-04-22T08:30:00Z`
- **THEN** the slot receives `formatted`, the same text the time shows without the slot

### Requirement: Localization

The time MUST format in the locale given to `provideLocale`, region included, and in `en` when none is given.

#### Scenario: formats in the locale of the app

- **WHEN** the locale given to `provideLocale` is `en-GB`
- **THEN** it shows 22/04/2026, the British numeric date, not the American one
