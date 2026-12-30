# Card

## Purpose

A bordered surface that groups related content: an optional media on top, a header with a label and a description, a body and a footer, spaced by one shared spacing.

## Requirements

### Requirement: Base

Every card MUST render as `CardRoot`, a full-width column with rounded corners, a border, the card background and a light shadow. One shared spacing, `--card-spacing`, MUST set its parts apart, and set them off from its top and bottom edges.

#### Scenario: every card

- **WHEN** the card renders, whatever its props
- **THEN** its root is `CardRoot`
- **AND** it is a column (`flex flex-col`)
- **AND** it is full width (`w-full`)
- **AND** it has rounded corners (`rounded-xl`)
- **AND** it clips what crosses its corners (`overflow-hidden`)
- **AND** it has a border in the border color (`border border-border`)
- **AND** it has the card background and text (`bg-card text-card-foreground`)
- **AND** it has a light shadow (`shadow-xs`)
- **AND** its parts are apart by the card spacing (`[--card-spacing:--spacing(6)] gap-(--card-spacing)`)
- **AND** it has the card spacing above and below its parts (`py-(--card-spacing)`)

### Requirement: Prop label

The card MUST render `label` as a heading in its header, above the description. An empty or missing `label` MUST render no heading. Without a label or a description, there MUST be no header.

#### Scenario: with label

- **WHEN** `label` is `Team plan`
- **THEN** the header is `CardHeader`, a `div` that holds the label
- **AND** the label is `CardTitle`, an `h3` that shows Team plan
- **AND** the header has the card spacing at its sides (`px-(--card-spacing)`)
- **AND** the text of the label is base, with tight lines (`text-base/snug`)
- **AND** it is semibold (`font-semibold`)
- **AND** it is in the heading font of the theme (`font-(family-name:--font-heading)`)
- **AND** it has the text transform of the theme's headings (`[text-transform:var(--heading-transform)]`)

#### Scenario: with label and description

- **WHEN** `label` and `description` are given
- **THEN** the label is above the description, in a column (`flex flex-col`)
- **AND** there is a small gap between them (`gap-1.5`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given, with a `description`
- **THEN** there is no heading

#### Scenario: with label and description empty

- **WHEN** `label` and `description` are empty or not given
- **THEN** there is no header

### Requirement: Prop description

The card MUST render `description` in its header. An empty or missing `description` MUST render no description.

#### Scenario: with description

- **WHEN** `description` is `Billed monthly, cancel at any time.`
- **THEN** the description is `CardDescription`, a `div` in the header that shows it
- **AND** its text is small (`text-sm`)
- **AND** its text is muted (`text-muted-foreground`)

#### Scenario: with description empty

- **WHEN** `description` is empty or not given, with a `label`
- **THEN** there is no description

### Requirement: Prop as

The card MUST render its root as the element or component named by `as`, native or your own, a `div` by default.

#### Scenario: with as

- **WHEN** `as` names an element, like `article` or `li`, or a component
- **THEN** the root is that element or component, with the card's parts inside it

#### Scenario: without as

- **WHEN** `as` is not given
- **THEN** the root is a `div`

### Requirement: Slot default

The `default` slot MUST render as the card's body, under the header, in a node that renders only when the slot is given.

#### Scenario: with default slot

- **WHEN** the default slot is given
- **THEN** the slot content shows in `CardContent`, a `div` under the header
- **AND** it has the card spacing at its sides (`px-(--card-spacing)`)

#### Scenario: without default slot

- **WHEN** the default slot is not given
- **THEN** there is no body

### Requirement: Slot media

The `media` slot MUST render above the header, against the edges of the card, in a node that renders only when the slot is given. An `img` placed directly in it MUST fill the width.

#### Scenario: with media slot

- **WHEN** the media slot is given
- **THEN** the slot content shows in `CardMedia`, a `div` above the header
- **AND** the card has no space above it (`pt-0`)
- **AND** the media is as wide as the card, with no space at its sides (no `px-(--card-spacing)`)

#### Scenario: with media slot and an image

- **WHEN** the media slot holds an `img`, not inside another element
- **THEN** the image fills the width of the card (`[&>img]:w-full`)
- **AND** with a height of its own, it is cropped, not stretched (`[&>img]:object-cover`)

#### Scenario: without media slot

- **WHEN** the media slot is not given
- **THEN** there is no media

### Requirement: Slot header

The `header` slot MUST render in the header, in place of the label and the description, and the header MUST render when the slot is given, without them too.

#### Scenario: with header slot

- **WHEN** the header slot is given, with or without `label` and `description`
- **THEN** the slot content shows in the header, in place of the label and the description

### Requirement: Slot label

The `label` slot MUST render in the heading, in place of `label`. The heading MUST render when either is given.

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the heading, in place of its text

### Requirement: Slot description

The `description` slot MUST render in the description, in place of `description`. The description MUST render when either is given.

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without `description`
- **THEN** the slot content shows in the description, in place of its text

### Requirement: Slot footer

The `footer` slot MUST render at the bottom of the card, in a muted band against its edges that renders only when the slot is given.

#### Scenario: with footer slot

- **WHEN** the footer slot is given
- **THEN** the slot content shows in `CardFooter`, a `div` after the other parts
- **AND** the card has no space below it (`pb-0`)
- **AND** it is as wide as the card, with no space beside it (no `px-(--card-spacing)` on the card)
- **AND** it is a row with a small gap, centered vertically (`flex items-center gap-2`)
- **AND** it has a border on top, in the border color (`border-t border-border`)
- **AND** its background is muted at 50% (`bg-muted/50`)
- **AND** it has the card spacing on every side (`p-(--card-spacing)`)

#### Scenario: without footer slot

- **WHEN** the footer slot is not given
- **THEN** there is no footer
