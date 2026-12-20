# Card

## Purpose

A bordered surface that groups related content: an optional media on top, a header with a label and a description, a body and a footer, spaced by one shared spacing.

## Requirements

### Requirement: Base

Every card MUST render as a full-width column with rounded corners, a border, the card background and a light shadow, its parts spaced by one shared spacing, `--card-spacing`. Every node it renders other than the label MUST be a `div`. It MUST show a pointer cursor and a muted background on hover only when it can be pressed, like a link.

#### Scenario: every card

- **WHEN** the card renders, whatever its props
- **THEN** it is a full-width column that clips its content (`flex w-full min-w-0 flex-col overflow-hidden`)
- **AND** it has rounded corners, a border, the card background and text, and a light shadow (`rounded-xl border border-border bg-card text-card-foreground shadow-xs`)
- **AND** its parts are apart, and away from its top and bottom edges, by the card spacing (`[--card-spacing:--spacing(6)] gap-(--card-spacing) py-(--card-spacing)`)
- **AND** keyboard focus shows a ring in neutral (`outline-none focus-visible:ring-[3px] focus-visible:ring-neutral/30`)
- **AND** when it can be pressed, it has a pointer cursor and a muted background on hover (`pressable:cursor-pointer pressable:hover:bg-muted/50`), changing smoothly (`transition-[background-color,box-shadow]`)
- **AND** the media, the header, the description, the body and the footer are `div`s

### Requirement: Prop label

The card MUST show `label` as a heading in its header, inset on the sides by the card spacing. An empty or missing `label` MUST render no heading. The card MUST show the description under the label when both are set, and MUST render no header when neither is.

#### Scenario: with label

- **WHEN** `label` is `Team plan`
- **THEN** a header shows, a column inset on the sides by the card spacing (`flex flex-col px-(--card-spacing)`)
- **AND** it holds Team plan as a heading (`h3`)
- **AND** the heading is semibold, in the heading font and its text transform (`text-base/snug font-semibold font-(family-name:--font-heading) [text-transform:var(--heading-transform)]`)
- **AND** there is no description

#### Scenario: with label and description

- **WHEN** `label` and `description` are set
- **THEN** the label shows above the description, a small gap apart (`gap-1.5`)

#### Scenario: with label and description empty

- **WHEN** `label` and `description` are empty or not given
- **THEN** there is no header

### Requirement: Prop description

The card MUST show `description` in its header. An empty or missing `description` MUST render no description.

#### Scenario: with description

- **WHEN** `description` is `Billed monthly, cancel at any time.`
- **THEN** the header shows it in small muted text (`text-sm text-muted-foreground`)
- **AND** there is no heading

### Requirement: Prop as

The card MUST render its root as the element given by `as`, a `div` by default, with the attrs reaching it.

#### Scenario: with as a

- **WHEN** `as` is `a` and `href` is `#team-plan`
- **THEN** the root is a link, and `href` reaches it (`href="#team-plan"`)
- **AND** it can be pressed, so it shows its pointer cursor and hover background

### Requirement: Slot default

The `default` slot MUST render as the card's body.

#### Scenario: with default slot

- **WHEN** the default slot is given
- **THEN** the slot content shows under the header, inset on the sides by the card spacing (`min-w-0 px-(--card-spacing)`)

### Requirement: Slot media

The `media` slot MUST render above the header, and MUST remove the card's top padding.

#### Scenario: with media slot

- **WHEN** the media slot is given
- **THEN** the slot content shows above the header, edge to edge, and an `img` in it fills the width (`min-w-0 [&>img]:block [&>img]:w-full [&>img]:object-cover`)
- **AND** the card has no top padding (`pt-0`)

### Requirement: Slot header

The `header` slot MUST render in place of the label and description. The header MUST render when the header slot, a label or a description, by prop or slot, is given.

#### Scenario: with header slot

- **WHEN** the header slot is given, with or without `label` and `description`
- **THEN** the slot content shows in the header, in place of the label and the description

### Requirement: Slot label

The `label` slot MUST render in place of the `label` prop.

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without `label`
- **THEN** the slot content shows in the heading, in place of the label

### Requirement: Slot description

The `description` slot MUST render in place of the `description` prop.

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without `description`
- **THEN** the slot content shows in the description, in place of its text

### Requirement: Slot footer

The `footer` slot MUST render at the bottom, and MUST remove the card's bottom padding.

#### Scenario: with footer slot

- **WHEN** the footer slot is given
- **THEN** the slot content shows at the bottom, in a row on a muted band with a top border, padded by the card spacing (`flex items-center gap-2 border-t border-border bg-muted/50 p-(--card-spacing)`)
- **AND** the card has no bottom padding (`pb-0`)
