# Status anatomy

## Purpose

The parts of a status dot: a root that is an image when it has a name and hidden from screen readers when it has none, and its ping ring.

## Requirements

### Requirement: Prop root ariaLabel and ariaLabelledby

With an `ariaLabel` or an `ariaLabelledby`, the root MUST be an image named by it. Without either, it MUST be hidden from screen readers. An empty one MUST count as not given.

#### Scenario: with root ariaLabel

- **WHEN** the root's `ariaLabel` is `Online`, and its `ariaLabelledby` is empty or not given
- **THEN** the root is an image (`role="img"`)
- **AND** it is named by it (`aria-label="Online"`)
- **AND** it is not hidden from screen readers (no `aria-hidden`)

#### Scenario: with root ariaLabelledby

- **WHEN** the root's `ariaLabelledby` is the id of an element, and its `ariaLabel` is empty or not given
- **THEN** the root is an image (`role="img"`)
- **AND** it is named by that element (`aria-labelledby`)
- **AND** it is not hidden from screen readers (no `aria-hidden`)

#### Scenario: without a name

- **WHEN** the root's `ariaLabel` and `ariaLabelledby` are empty or not given
- **THEN** the root is hidden from screen readers (`aria-hidden="true"`)
- **AND** it has no role
- **AND** it has no `aria-label` or `aria-labelledby`

### Requirement: Prop root role and ariaHidden

The root MUST ignore a `role` or `ariaHidden` it is given: only its name decides whether it is an image or hidden.

#### Scenario: with root role and ariaHidden, and a name

- **WHEN** the root's `role` is `status` and its `ariaHidden` is `true`, with an `ariaLabel`
- **THEN** the root is still an image (`role="img"`)
- **AND** it is still not hidden from screen readers (no `aria-hidden`)

#### Scenario: with root role and ariaHidden, without a name

- **WHEN** the root's `role` is `status` and its `ariaHidden` is `false`, without `ariaLabel` or `ariaLabelledby`
- **THEN** the root still has no role
- **AND** it is still hidden from screen readers (`aria-hidden="true"`)
