# Item

## Purpose

A row for a list: an icon in a tile or other media, a label and a description, and actions at its end, that can be a link or another element.

## Requirements

### Requirement: Default

The item MUST render only its row when no props or slots are given: a div, subtle and md, with rounded corners. It MUST show a pointer cursor only when it can be pressed, like a link.

#### Scenario: default

- **WHEN** the item renders with no props or slots
- **THEN** it shows only the row, with no media, content or actions
- **AND** the row is a div
- **AND** it is subtle and md
- **AND** it has rounded corners
- **AND** keyboard focus shows a 3px ring in neutral at 30%
- **AND** only when it can be pressed, like a link, it has a pointer cursor

### Requirement: Label

The item MUST show `label` in its content. An empty label MUST render no content.

#### Scenario: with label

- **WHEN** `label` is set
- **THEN** the content shows only the label
- **AND** the label is medium weight

#### Scenario: with label empty

- **WHEN** `label` is empty
- **THEN** there is no content, like the default

### Requirement: Description

The item MUST show `description` in its content, under the label, in muted text cut after two lines. An empty description MUST render no content.

#### Scenario: with description

- **WHEN** `description` is set
- **THEN** the content shows only the description
- **AND** the description is muted text
- **AND** it is cut after two lines

#### Scenario: with description empty

- **WHEN** `description` is empty
- **THEN** there is no content, like the default

#### Scenario: with label and description

- **WHEN** `label` and `description` are set
- **THEN** the label shows above the description
- **AND** the content takes the remaining width

### Requirement: Icon

The item MUST show `icon` in a bordered muted tile before its content. The tile MUST be centered in the row, and aligned to the top, next to the label, when there is a description.

#### Scenario: with icon

- **WHEN** `icon` is set
- **THEN** the icon shows in a tile with a border and a muted background
- **AND** the tile is centered in the row
- **AND** there is no content

#### Scenario: with icon and label

- **WHEN** `icon` and `label` are set
- **THEN** the tile shows before the label
- **AND** the tile is centered: there is no description

#### Scenario: with icon and description

- **WHEN** `icon`, `label` and `description` are set
- **THEN** the tile is aligned to the top, next to the label

### Requirement: Variant

The item MUST style its border and background after `variant`: `plain`, `outline`, `soft` or `subtle`. When it can be pressed, its background MUST get stronger on hover. An unknown variant MUST fall back to subtle.

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has no visible border and no background
- **AND** when pressable, its background is muted at 50% on hover

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has a visible border in the border color
- **AND** it has no background
- **AND** when pressable, its background is muted at 50% on hover

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has no visible border
- **AND** its background is muted at 50%
- **AND** when pressable, its background is fully muted on hover

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has a visible border in the border color
- **AND** its background is muted at 50%
- **AND** when pressable, its background is fully muted on hover

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like subtle

### Requirement: Size

The item MUST set its padding, text size, icon tile and icon after `size`: `xs`, `sm`, `md`, `lg` or `xl`. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** its padding is 10px on the sides and 6px above and below
- **AND** it has 12px text
- **AND** the icon tile is 24px and the icon 14px

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** its padding is 12px on the sides and 8px above and below
- **AND** it has 14px text
- **AND** the icon tile is 28px and the icon 16px

#### Scenario: with size md

- **WHEN** `size` is `md`
- **THEN** its padding is 16px on the sides and 12px above and below
- **AND** it has 14px text
- **AND** the icon tile is 32px and the icon 16px

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** its padding is 16px
- **AND** it has 16px text
- **AND** the icon tile is 40px and the icon 20px

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** its padding is 20px
- **AND** it has 18px text
- **AND** the icon tile is 48px and the icon 24px

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it is md

### Requirement: As

The item MUST render its row as the element given by `as`, with the attrs reaching it.

#### Scenario: with as li

- **WHEN** `as` is `li`
- **THEN** the row is an `li`

#### Scenario: with as a

- **WHEN** `as` is `a` and `href` is set
- **THEN** the row is a link
- **AND** `href` reaches it as an attr (`href="#security"`)

### Requirement: AsChild

The item MUST render its row as the element of its default slot when `asChild` is true, with the item's look, keeping that element's own attributes and holding the media, content and actions in place of its text. `asChild` MUST win over `as`, and without a default slot the item MUST render nothing.

#### Scenario: with asChild

- **WHEN** `asChild` is true and the default slot is a link
- **THEN** the slot's link is the row, with the item's look
- **AND** it keeps its own `href` and class (`href="#security"`, `own-class`)
- **AND** it holds the media, content and actions in place of its own text

#### Scenario: with asChild and as

- **WHEN** `asChild` is true, `as` is `li` and the default slot is a link
- **THEN** asChild wins: the row is the slot's link, not an `li`

#### Scenario: with asChild without default slot

- **WHEN** `asChild` is true and there is no default slot
- **THEN** it renders nothing: there is no element to be the row

### Requirement: Slots

The item MUST render the `default` slot in its content after the description, `media` in place of the icon and its tile, `label` and `description` in the label and the description, and `actions` at the end of the row. A slot MUST win over the prop it replaces. The default slot alone MUST render the content.

#### Scenario: with default slot

- **WHEN** the default slot is given along with an icon, a label and a description
- **THEN** the slot content shows after the description

#### Scenario: with default slot alone

- **WHEN** the default slot is the only thing given
- **THEN** the content holds only the slot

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

#### Scenario: with actions slot

- **WHEN** the actions slot is given
- **THEN** the slot content shows at the end of the row

### Requirement: Anatomy

The item anatomy MUST have six parts: the root, media, content, title, description and actions, each rendered as a `div`.

#### Scenario: parts are divs

- **WHEN** any part renders
- **THEN** it is a `div`
