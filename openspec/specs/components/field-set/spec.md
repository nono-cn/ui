# FieldSet

## Purpose

A group of related form fields under a legend and a description, which name and describe the group for screen readers.

## Requirements

### Requirement: Common

Every field set MUST render as a full-width `fieldset` column, and MUST render its default slot in a full-width column below its legend and description.

#### Scenario: every field set

- **WHEN** the field set renders, whatever its props
- **THEN** it is a full-width `fieldset`, a column with its parts apart (`flex w-full min-w-0 flex-col gap-6`)
- **AND** its fields, the default slot, show in a full-width `div` column, well apart (`flex w-full flex-col gap-7`)

### Requirement: Legend

The field set MUST show `legend` as a `legend` at its top, naming the group. An empty or missing `legend` MUST render no legend.

#### Scenario: with legend

- **WHEN** `legend` is `Shipping address`
- **THEN** a `legend` shows Shipping address at the top, apart from what follows (`mb-3`)
- **AND** it is base size and semibold weight, in the foreground color (`text-base leading-none font-semibold text-foreground`)
- **AND** it names the group (`aria-labelledby`)

#### Scenario: with legend empty

- **WHEN** `legend` is empty or not given
- **THEN** there is no legend and the group has no name

### Requirement: Description

The field set MUST show `description` as a paragraph under the legend, describing the group. An empty or missing `description` MUST render no description.

#### Scenario: with description

- **WHEN** `description` is `Where we send your order.`
- **THEN** a `p` shows it in small muted text (`text-sm text-muted-foreground`)
- **AND** it describes the group (`aria-describedby`)

#### Scenario: with description empty

- **WHEN** `description` is empty or not given
- **THEN** there is no description and the group is not described

### Requirement: Legend and description

The field set MUST show the description right under the legend, closer to it than the legend is to the rest, when both are set.

#### Scenario: with legend and description

- **WHEN** `legend` and `description` are set
- **THEN** the description pulls up toward the legend that comes right before it (`[[data-ui=field-set-legend]+&]:-mt-1.5`)

### Requirement: Slots

The `legend` and `description` slots MUST render in place of their props' text, in the same node, which keeps naming or describing the group, and that node MUST render when either the slot or the prop is given.

#### Scenario: with legend slot

- **WHEN** the legend slot is given, with or without `legend`
- **THEN** the slot content shows in the legend, which still names the group

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without `description`
- **THEN** the slot content shows in the description, which still describes the group
