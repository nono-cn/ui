# Icon

## Purpose

An outlined drawing from the icon set.

## Requirements

### Requirement: Base

Every icon MUST render as `IconRoot`, an outlined svg in a 24 by 24 box that does not shrink, centered on its line of text, its lines in its own text color, with round ends and joins.

#### Scenario: every icon

- **WHEN** the icon renders, whatever its props
- **THEN** it is `IconRoot`, an `svg`
- **AND** it is in a 24 by 24 box (`viewBox="0 0 24 24"`)
- **AND** it is outlined, not filled (`fill="none"`)
- **AND** its lines are in its own text color (`stroke="currentColor"`)
- **AND** its lines have round ends and joins (`stroke-linecap="round"`, `stroke-linejoin="round"`)
- **AND** it sits in a line of text, centered on it (`inline-block align-middle`)
- **AND** it does not shrink (`shrink-0`)
