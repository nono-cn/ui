# FieldSet

## Purpose

A group of related form fields under a legend and a description, which name and describe the group for screen readers.

## Requirements

### Requirement: Base

Every field set MUST render as a full-width `fieldset` column, with a full-width column for its fields.

#### Scenario: every field set

- **WHEN** the field set renders, whatever its props
- **THEN** it is a `fieldset`
- **AND** its fields sit in a `div`
- **AND** it is never disabled, even when given `disabled`
- **AND** it is a full-width column with its parts apart (`flex w-full flex-col gap-6`)
- **AND** it never grows wider than its container, however long its content (`min-w-0`)
- **AND** its fields are a full-width column, well apart (`flex w-full flex-col gap-7`)

### Requirement: Prop legend

The field set MUST show `legend` as a `legend` at its top, naming the group. An empty or missing `legend` MUST render no legend. When both are set, the description MUST show right under the legend, closer to it than the legend is to the rest.

#### Scenario: with legend

- **WHEN** `legend` is `Shipping address`
- **THEN** a `legend` shows Shipping address at the top
- **AND** it names the group (`aria-labelledby`)
- **AND** it is apart from what follows (`mb-3`)
- **AND** it is base size and semibold weight, in the foreground color (`text-base leading-tight font-semibold text-foreground`)

#### Scenario: with legend empty

- **WHEN** `legend` is empty or not given
- **THEN** there is no legend and the group has no name

#### Scenario: with legend and description

- **WHEN** `legend` and `description` are set
- **THEN** the description shows right under the legend
- **AND** it pulls up toward the legend that comes right before it (`[[data-ui=field-set-legend]+&]:-mt-1.5`)

### Requirement: Prop description

The field set MUST show `description` as a paragraph, describing the group. An empty or missing `description` MUST render no description.

#### Scenario: with description

- **WHEN** `description` is `Where we send your order.`
- **THEN** a `p` shows it
- **AND** it describes the group (`aria-describedby`)
- **AND** it is small muted text (`text-sm text-muted-foreground`)

#### Scenario: with description empty

- **WHEN** `description` is empty or not given
- **THEN** there is no description and the group is not described

### Requirement: Slot default

The `default` slot MUST render as the fields of the group, below its legend and description.

#### Scenario: with default slot

- **WHEN** the default slot is given, with a legend and a description
- **THEN** the slot content shows as the fields, below the legend and the description

### Requirement: Slot legend

The `legend` slot MUST render in place of the text of `legend`, in the same node, which keeps naming the group, and that node MUST render when either the slot or the prop is given.

#### Scenario: with legend slot

- **WHEN** the legend slot is given, with or without `legend`
- **THEN** the slot content shows in the legend, which still names the group (`aria-labelledby`)

### Requirement: Slot description

The `description` slot MUST render in place of the text of `description`, in the same node, which keeps describing the group, and that node MUST render when either the slot or the prop is given.

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without `description`
- **THEN** the slot content shows in the description, which still describes the group (`aria-describedby`)
