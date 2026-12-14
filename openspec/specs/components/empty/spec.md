# Empty

## Purpose

A placeholder for a place with nothing to show yet: a centered box with an icon in a tile, a label, a description and room for actions.

## Requirements

### Requirement: Default

The empty box MUST render only the box when no props or slots are given, with everything centered, rounded corners, outline and md.

#### Scenario: default

- **WHEN** the box renders with no props or slots
- **THEN** it shows only the box, with no header or content
- **AND** everything in it is centered
- **AND** it has rounded corners
- **AND** it is outline and md

### Requirement: Icon

The empty box MUST show `icon` in a rounded tile in its header.

#### Scenario: with icon

- **WHEN** `icon` is set
- **THEN** the header shows the icon in a rounded tile
- **AND** there is no label or description

### Requirement: Label

The empty box MUST show `label` in its header. An empty label MUST render no header.

#### Scenario: with label

- **WHEN** `label` is set
- **THEN** the header shows only the label
- **AND** the label is medium weight

#### Scenario: with label empty

- **WHEN** `label` is empty
- **THEN** there is no header, like the default

### Requirement: Description

The empty box MUST show `description` in its header, in muted text. An empty description MUST render no header.

#### Scenario: with description

- **WHEN** `description` is set
- **THEN** the header shows only the description
- **AND** the description is muted text
- **AND** links in it are underlined

#### Scenario: with description empty

- **WHEN** `description` is empty
- **THEN** there is no header, like the default

### Requirement: Variant

The empty box MUST style its border, background and icon tile after `variant`: `plain`, `outline`, `soft` or `subtle`. An unknown variant MUST fall back to outline.

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border and no background
- **AND** the icon tile is on a muted background

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a dashed border in the border color
- **AND** it has no background
- **AND** the icon tile is on a muted background

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border
- **AND** its background is muted at 50%
- **AND** the icon tile is on the page background, to stand out

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a solid border in the border color
- **AND** its background is muted at 50%
- **AND** the icon tile is on the page background, to stand out

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `solid`
- **THEN** it looks like outline

### Requirement: Size

The empty box MUST set its padding, icon tile, icon, label and description sizes after `size`: `xs`, `sm`, `md`, `lg` or `xl`. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** its padding is 16px
- **AND** the icon tile is 32px and the icon 16px
- **AND** the label is 14px and the description 12px

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** its padding is 24px
- **AND** the icon tile is 36px and the icon 18px
- **AND** the label is 14px and the description 12px

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** its padding is 32px
- **AND** the icon tile is 40px and the icon 20px
- **AND** the label is 16px and the description 14px

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** its padding is 40px
- **AND** the icon tile is 44px and the icon 22px
- **AND** the label is 16px and the description 14px

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** its padding is 48px
- **AND** the icon tile is 48px and the icon 24px
- **AND** the label is 18px and the description 16px

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it is md

### Requirement: Slots

The empty box MUST render the `default` slot below its header, `media` in place of the icon and its tile, and `label` and `description` in the label and the description. A slot MUST win over the prop it replaces.

#### Scenario: with default slot

- **WHEN** the default slot is given
- **THEN** the slot content shows below the header

#### Scenario: with media slot (icon prop is ignored)

- **WHEN** the media slot is given along with `icon`
- **THEN** the slot content shows in place of the icon, without the tile

#### Scenario: with media slot

- **WHEN** the media slot is given without `icon`
- **THEN** the slot content shows in place of the icon, without the tile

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

### Requirement: Anatomy

The empty anatomy MUST have six parts: the root, header, media, title, description and content, each rendered as a `div`.

#### Scenario: parts are divs

- **WHEN** any part renders
- **THEN** it is a `div`
