# Card

## Purpose

A bordered surface that groups related content: an optional media on top, a header with a label and a description, a body and a footer, spaced by one shared spacing.

## Requirements

### Requirement: Default

The card MUST render only its root when no props or slots are given: a div with rounded corners, a border, the card background and a light shadow. Its parts MUST be 24px apart and 24px from its top and bottom edges. It MUST show a pointer cursor and a muted background on hover only when it can be pressed, like a link.

#### Scenario: default

- **WHEN** the card renders with no props or slots
- **THEN** it shows only the root, with no media, header, content or footer
- **AND** the root is a div
- **AND** it has rounded corners, a visible border, the card background and a light shadow
- **AND** its parts are 24px apart and 24px from its top and bottom edges (`--card-spacing`)
- **AND** keyboard focus shows a 3px ring in neutral at 30%
- **AND** only when it can be pressed, like a link, it has a pointer cursor and on hover its background is muted at 50%

### Requirement: Label

The card MUST show `label` as a heading in its header, inset on the sides by the card spacing. An empty label MUST render no header.

#### Scenario: with label

- **WHEN** `label` is set
- **THEN** the header shows only the label
- **AND** the header is inset 24px on the sides
- **AND** the label is a heading (`h3`)
- **AND** the label is semibold, in the heading font

#### Scenario: with label empty

- **WHEN** `label` is empty
- **THEN** there is no header, like the default

### Requirement: Description

The card MUST show `description` in its header, under the label. An empty description MUST render no header.

#### Scenario: with description

- **WHEN** `description` is set
- **THEN** the header shows only the description
- **AND** the description is 14px muted text

#### Scenario: with description empty

- **WHEN** `description` is empty
- **THEN** there is no header, like the default

#### Scenario: with label and description

- **WHEN** `label` and `description` are set
- **THEN** the label shows above the description
- **AND** they are 6px apart

### Requirement: As

The card MUST render its root as the element given by `as`, with the attrs reaching it.

#### Scenario: with as li

- **WHEN** `as` is `li`
- **THEN** the root is an `li`

#### Scenario: with as a

- **WHEN** `as` is `a` and `href` is set
- **THEN** the root is a link
- **AND** `href` reaches it as an attr (`href="#team-plan"`)

### Requirement: Slots

The card MUST render the `default` slot as its body, `media` above the header, `header`, `label` and `description` in the header, and `footer` at the bottom. A slot MUST win over the prop it replaces. Media MUST remove the card's top padding and a footer its bottom padding.

#### Scenario: with default slot

- **WHEN** the default slot is given
- **THEN** the slot content shows under the header, inset 24px on the sides

#### Scenario: with media slot

- **WHEN** the media slot is given
- **THEN** the slot content shows above the header, edge to edge
- **AND** an `img` in it fills the width
- **AND** the card has no top padding

#### Scenario: with header slot (label and description props are ignored)

- **WHEN** the header slot is given along with `label` and `description`
- **THEN** the slot content shows in the header, in place of the label and the description

#### Scenario: with header slot

- **WHEN** the header slot is given without `label` or `description`
- **THEN** the slot content shows in the header, in place of the label and the description

#### Scenario: with label slot (label prop is ignored)

- **WHEN** the label slot is given along with `label`
- **THEN** the slot content shows in the label

#### Scenario: with label slot

- **WHEN** the label slot is given without `label`
- **THEN** the slot content shows in the label

#### Scenario: with description slot (description prop is ignored)

- **WHEN** the description slot is given along with `description`
- **THEN** the slot content shows in the description

#### Scenario: with description slot

- **WHEN** the description slot is given without `description`
- **THEN** the slot content shows in the description

#### Scenario: with footer slot

- **WHEN** the footer slot is given
- **THEN** the slot content shows at the bottom, on a band muted at 50% with a top border
- **AND** the card has no bottom padding

### Requirement: Anatomy

The card anatomy MUST have seven parts: the root, media, header, title, description, content and footer. The title MUST render as an `h3` and every other part as a `div`.

#### Scenario: title is a heading

- **WHEN** the title part renders
- **THEN** it is an `h3`

#### Scenario: other parts are divs

- **WHEN** the root, media, header, description, content or footer part renders
- **THEN** it is a `div`
