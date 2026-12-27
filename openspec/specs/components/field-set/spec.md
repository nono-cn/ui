# FieldSet

## Purpose

A group of related form fields under a legend and a description, which name and describe the group for screen readers.

## Requirements

### Requirement: Base

Every field set MUST be ui-sdk's `FieldSet`, a full-width column that holds its fields in ui-sdk's `FieldGroup`, a column too. It MUST never be disabled: ui-sdk's `FieldSet` MUST receive `disabled` as false, whatever the field set is given.

#### Scenario: every field set

- **WHEN** the field set renders, whatever its props
- **THEN** its root is ui-sdk's `FieldSet`
- **AND** its fields sit in ui-sdk's `FieldGroup`, inside it
- **AND** ui-sdk's `FieldSet` receives `disabled` as false, even when the field set is given `disabled`
- **AND** it is a full-width column, with what it holds below the legend well apart (`flex w-full flex-col gap-6`)
- **AND** it never grows wider than its container, however long its content (`min-w-0`)
- **AND** its fields are a column, a bit further apart (`flex flex-col gap-7`)

### Requirement: Prop legend

The field set MUST show `legend` at its top, in ui-sdk's `FieldLegend`. An empty or missing `legend` MUST render no legend. When both are set, the description MUST show right under the legend, closer to it than the legend is to the rest.

#### Scenario: with legend

- **WHEN** `legend` is `Shipping address`
- **THEN** the legend is ui-sdk's `FieldLegend`, which shows Shipping address
- **AND** it is the first thing in the field set
- **AND** it is as wide as the field set, so that its slot can fill the line (`w-full`)
- **AND** it is apart from what follows (`mb-3`)
- **AND** it is base size and semibold weight, with a tight line height, in the foreground color (`text-base leading-tight font-semibold text-foreground`)

#### Scenario: with legend empty

- **WHEN** `legend` is empty or not given
- **THEN** there is no legend

#### Scenario: with legend and description

- **WHEN** `legend` and `description` are set
- **THEN** the description shows right under the legend
- **AND** it pulls up toward the legend that comes right before it (`[[data-ui=field-set-legend]+&]:-mt-1.5`)

### Requirement: Prop description

The field set MUST show `description` above its fields, in ui-sdk's `FieldDescription`. An empty or missing `description` MUST render no description.

#### Scenario: with description

- **WHEN** `description` is `Where we send your order.`
- **THEN** the description is ui-sdk's `FieldDescription`, which shows Where we send your order.
- **AND** it is small muted text (`text-sm text-muted-foreground`)

#### Scenario: with description empty

- **WHEN** `description` is empty or not given
- **THEN** there is no description

### Requirement: Slot default

The `default` slot MUST render as the fields of the group, below its legend and description.

#### Scenario: with default slot

- **WHEN** the default slot is given, with a legend and a description
- **THEN** the slot content shows as the fields, below the legend and the description

### Requirement: Slot legend

The `legend` slot MUST render in the legend, in place of `legend`. The legend MUST render when either is given.

#### Scenario: with legend slot

- **WHEN** the legend slot is given, with or without `legend`
- **THEN** the slot content shows in the legend, in place of its text

### Requirement: Slot description

The `description` slot MUST render in the description, in place of `description`. The description MUST render when either is given.

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without `description`
- **THEN** the slot content shows in the description, in place of its text
