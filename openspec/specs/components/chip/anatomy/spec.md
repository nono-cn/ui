# Chip anatomy

## Purpose

The parts of a chip: a root, its content, and an indicator that is in the page only while it shows.

## Requirements

### Requirement: Prop show

The indicator MUST be in the page only while `show` is true, true by default. The root and the content MUST stay in the page either way.

#### Scenario: with show

- **WHEN** `show` is true or not given
- **THEN** the indicator is in the page

#### Scenario: without show

- **WHEN** `show` is false
- **THEN** the indicator is not in the page
- **AND** the root and the content are in the page
