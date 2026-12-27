# Alert anatomy

## Purpose

The parts of an alert: a root that shows while the alert is open, its title, description and action, and a button that closes it. The alert holds by itself whether it is open; the `controller` it is given, made with `createAlertController`, opens, closes and focuses it from outside, through the methods it exposes.

## Requirements

### Requirement: Prop defaultOpen

The alert MUST start open or closed after `defaultOpen`, open by default. The root MUST be in the page only while the alert is open: it leaves at once, with no animation of its own.

#### Scenario: without defaultOpen

- **WHEN** `defaultOpen` is not given
- **THEN** the root is in the page

#### Scenario: with defaultOpen false

- **WHEN** `defaultOpen` is false
- **THEN** the root is not in the page

### Requirement: Prop finalFocus

When the alert closes with focus inside it, focus MUST move to `finalFocus`: the element a CSS selector matches, an element, or the one a function returns. With `none`, not given, or when it finds no element, focus MUST fall to the page. Focus outside the alert MUST NOT move.

#### Scenario: with finalFocus

- **WHEN** `finalFocus` is a selector, an element or a function that returns one, and the alert closes with focus inside it
- **THEN** focus is on that element

#### Scenario: with finalFocus none

- **WHEN** `finalFocus` is `none` or not given, and the alert closes with focus inside it
- **THEN** focus is on the page

#### Scenario: with finalFocus that finds no element

- **WHEN** `finalFocus` is a selector that matches nothing or a function that returns nothing, and the alert closes with focus inside it
- **THEN** focus is on the page

#### Scenario: with finalFocus and focus outside

- **WHEN** `finalFocus` is given, and the alert closes with focus on another element outside it
- **THEN** focus stays on that element

### Requirement: Emit openChange

The alert MUST emit `openChange` once each time it opens or closes, with whether it is now open, the `reason` and the `event` behind it. When a listener cancels the change, the method that asked for it MUST return false, and focus MUST NOT move.

#### Scenario: changed by the controller

- **WHEN** `open`, `close` or `toggle` is called without a cause
- **THEN** it emits `openChange` once, with whether it is now open, the reason `imperative` and no event

#### Scenario: changed by the controller with a cause

- **WHEN** `open`, `close` or `toggle` is called with a `reason` and an `event`
- **THEN** it emits `openChange` with them

#### Scenario: canceled by a listener

- **WHEN** a listener of `openChange` cancels a `close`, with `finalFocus` given and focus inside the alert
- **THEN** `close` returns false
- **AND** focus stays where it is

### Requirement: Expose open

`open(cause?)` MUST open a closed alert and return true. On an open alert it MUST return false and emit nothing.

#### Scenario: open a closed alert

- **WHEN** `open` is called on a closed alert
- **THEN** it returns true
- **AND** the root is in the page

#### Scenario: open an open alert

- **WHEN** `open` is called on an open alert
- **THEN** it returns false, and emits nothing

### Requirement: Expose close

`close(cause?)` MUST close an open alert and return true. On a closed alert it MUST return false and emit nothing.

#### Scenario: close an open alert

- **WHEN** `close` is called on an open alert
- **THEN** it returns true
- **AND** the root is not in the page

#### Scenario: close a closed alert

- **WHEN** `close` is called on a closed alert
- **THEN** it returns false, and emits nothing

### Requirement: Expose toggle

`toggle(cause?)` MUST close an open alert and open a closed one, and return true.

#### Scenario: toggle

- **WHEN** `toggle` is called twice on an open alert
- **THEN** it closes, and then opens again, and returns true both times

### Requirement: Expose focus

`focus()` MUST move focus to the close part. Without one in the page, it MUST do nothing.

#### Scenario: focus

- **WHEN** `focus` is called on an open alert with a close part
- **THEN** focus is on the close part

#### Scenario: focus without a close part

- **WHEN** `focus` is called on an alert without a close part, or on a closed one
- **THEN** focus does not move

### Requirement: Part root

The root MUST have the `role` it is given, `alert` by default.

#### Scenario: with role status

- **WHEN** the root's `role` is `status`
- **THEN** it is announced as a status (`role="status"`)

#### Scenario: without role

- **WHEN** the root's `role` is not given
- **THEN** it is announced as an alert (`role="alert"`)

### Requirement: Part close

The close part MUST always be a button that submits no form. Pressing it MUST close the alert, with the reason `close-press` and the click as the `event`.

#### Scenario: every close part

- **WHEN** the close part renders, whatever its props
- **THEN** it has the type of a plain button (`type="button"`)

#### Scenario: pressed

- **WHEN** the user presses the close part
- **THEN** the alert closes
- **AND** it emits `openChange` once, with false, the reason `close-press` and the click
