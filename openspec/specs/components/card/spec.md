# Card

## Purpose

A bordered surface that groups related content: an optional media on top, a header with a label and a description, a body and a footer, spaced by one shared spacing.

## Requirements

### Requirement: Base

Every card MUST render as a full-width column with rounded corners, a border, the card background and a light shadow, its parts spaced by one shared spacing, `--card-spacing`.

#### Scenario: every card

- **WHEN** the card renders, whatever its props
- **THEN** it is a full-width column (`flex w-full flex-col`)
- **AND** it clips what crosses its rounded corners (`overflow-hidden`)
- **AND** it has rounded corners and a border (`rounded-xl border border-border`)
- **AND** it has the card background and text (`bg-card text-card-foreground`)
- **AND** it has a light shadow (`shadow-xs`)
- **AND** its parts are apart by the card spacing (`[--card-spacing:--spacing(6)] gap-(--card-spacing)`)
- **AND** they are away from its top and bottom edges by the card spacing (`py-(--card-spacing)`)

### Requirement: Prop label

The card MUST show `label` as a heading in its header, inset on the sides by the card spacing. An empty or missing `label` MUST render no heading. The card MUST show the description under the label when both are set, and MUST render no header when neither is.

#### Scenario: with label

- **WHEN** `label` is `Team plan`
- **THEN** a header shows, in a `div`
- **AND** it holds Team plan as a heading (`h3`)
- **AND** the header is a column inset on the sides by the card spacing (`flex flex-col px-(--card-spacing)`)
- **AND** the heading is semibold (`text-base/snug font-semibold`)
- **AND** it is in the heading font and its text transform (`font-(family-name:--font-heading) [text-transform:var(--heading-transform)]`)

#### Scenario: with label and description

- **WHEN** `label` and `description` are set
- **THEN** the label shows above the description
- **AND** they are a small gap apart (`gap-1.5`)

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no heading

#### Scenario: with label and description empty

- **WHEN** `label` and `description` are empty or not given
- **THEN** there is no header

### Requirement: Prop description

The card MUST show `description` in its header. An empty or missing `description` MUST render no description.

#### Scenario: with description

- **WHEN** `description` is `Billed monthly, cancel at any time.`
- **THEN** the header shows it in a `div`
- **AND** it is small muted text (`text-sm text-muted-foreground`)

#### Scenario: with description empty

- **WHEN** `description` is empty or not given
- **THEN** there is no description

### Requirement: Prop as

The card MUST render its root as the element or component named by `as`, native or your own, a `div` by default. Where the root can be pressed, a link with an `href` or an enabled button, it MUST show it.

#### Scenario: with as

- **WHEN** `as` names an element, like `div`, `article`, `section`, `li` or `button`, or a component
- **THEN** the root is that element or component, with the card's parts inside it

#### Scenario: without as

- **WHEN** `as` is not given
- **THEN** the root is a `div`

#### Scenario: with a pressable root

- **WHEN** `as` is `button`, or `a` with an `href`
- **THEN** it shows a pointer (`pressable:cursor-pointer`)
- **AND** its background and ring change smoothly (`transition-[background-color,box-shadow]`)
- **AND** it has a muted background on hover (`pressable:hover:bg-muted/50`)
- **AND** focused from the keyboard, it shows a neutral ring at 30% (`outline-none focus-visible:ring-[3px] focus-visible:ring-neutral/30`)

#### Scenario: with a root that cannot be pressed

- **WHEN** `as` is `li`, `a` without an `href`, or a disabled `button`
- **THEN** it shows no pointer

### Requirement: Slot default

The `default` slot MUST render as the card's body, which MUST render only when the slot is given.

#### Scenario: with default slot

- **WHEN** the default slot is given
- **THEN** the slot content shows under the header, in a `div`
- **AND** it is inset on the sides by the card spacing (`px-(--card-spacing)`)

#### Scenario: without default slot

- **WHEN** the default slot is not given
- **THEN** there is no body

### Requirement: Slot media

The `media` slot MUST render above the header, and MUST remove the card's top padding. Without it, there MUST be no media.

#### Scenario: with media slot

- **WHEN** the media slot is given
- **THEN** the slot content shows above the header, in a `div`
- **AND** it goes edge to edge
- **AND** an `img` in it fills the width (`[&>img]:block [&>img]:w-full [&>img]:object-cover`)
- **AND** the card has no top padding (`pt-0`)

#### Scenario: without media slot

- **WHEN** the media slot is not given
- **THEN** there is no media
- **AND** the card keeps its top padding

### Requirement: Slot header

The `header` slot MUST render in place of the label and description. The header MUST render when the header slot, a label or a description, by prop or slot, is given.

#### Scenario: with header slot

- **WHEN** the header slot is given, with or without `label` and `description`
- **THEN** the slot content shows in the header, with no label or description

### Requirement: Slot label

The `label` slot MUST render in place of the `label` prop, and the heading MUST render when either the slot or `label` is given.

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the heading, in place of the label

### Requirement: Slot description

The `description` slot MUST render in place of the `description` prop, and its node MUST render when either the slot or `description` is given.

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without `description`
- **THEN** the slot content shows in the description, in place of its text

### Requirement: Slot footer

The `footer` slot MUST render at the bottom, and MUST remove the card's bottom padding. Without it, there MUST be no footer.

#### Scenario: with footer slot

- **WHEN** the footer slot is given
- **THEN** the slot content shows at the bottom, in a `div`
- **AND** it is a centered row with a small gap (`flex items-center gap-2`)
- **AND** it is a muted band with a top border (`border-t border-border bg-muted/50`)
- **AND** it is padded by the card spacing (`p-(--card-spacing)`)
- **AND** the card has no bottom padding (`pb-0`)

#### Scenario: without footer slot

- **WHEN** the footer slot is not given
- **THEN** there is no footer
- **AND** the card keeps its bottom padding
