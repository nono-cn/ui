# Announcement anatomy

## Purpose

The parts of an announcement: a root that screen readers announce, a badge that names the kind of news, and the title with the news.

## Requirements

### Requirement: Part root

The root MUST have the `role` it is given, `status` by default, so its text is announced without interrupting. With an empty `role` it MUST have none, so a link or a button rendered as the root keeps its own.

#### Scenario: with role alert

- **WHEN** the root's `role` is `alert`
- **THEN** it is announced at once (`role="alert"`)

#### Scenario: with role empty

- **WHEN** the root's `role` is empty
- **THEN** it has no `role` attribute

#### Scenario: without role

- **WHEN** the root's `role` is not given
- **THEN** it is announced as a status (`role="status"`)
