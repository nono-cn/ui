# Primitive

## Purpose

The element that a component of ours renders, when whoever uses that component can choose it. It is internal: the package does not export it.

## Requirements

### Requirement: Prop as

The primitive MUST render `as`, an element or a component, with the default slot inside and nothing around it. An empty or missing `as` MUST render a `div`.

#### Scenario: with as a

- **WHEN** `as` is `a`
- **THEN** it renders an `a` with the slot inside, and nothing around it

#### Scenario: with as a component

- **WHEN** `as` is a component
- **THEN** it renders that component with the slot inside, and nothing around it

#### Scenario: with as empty

- **WHEN** `as` is empty or not given
- **THEN** it renders a `div` with the slot inside

### Requirement: Prop asChild

With `asChild`, the primitive MUST render the first element or component of its default slot, whatever `as` says, with nothing around it. It MUST look for it inside fragments too, and skip what shows nothing, like a comment or `null`. When the slot has anything else that shows, the primitive MUST leave it out and warn about it in development.

There MUST always be an element, as ui-sdk fails without one to bind to: a slot with only text renders in a `span`, and one with nothing that shows renders an empty `span`, hidden. When the element changes for another one, the component that renders the primitive MUST get the new one in its `ref`, and so MUST the ones that render the primitives around it.

#### Scenario: with asChild

- **WHEN** `asChild` is true and the slot has one element or one component
- **THEN** it renders that one, with nothing around it
- **AND** it does not warn

#### Scenario: with asChild and as

- **WHEN** `asChild` is true, `as` is `a` and the slot has a `button`
- **THEN** it renders the `button`, without an `a`

#### Scenario: with asChild and an element among what shows nothing

- **WHEN** `asChild` is true and the slot has an element inside fragments, next to comments, `null`, `false`, blank text and empty fragments
- **THEN** it renders that element, with nothing around it
- **AND** it does not warn

#### Scenario: with asChild and more than one element

- **WHEN** `asChild` is true and the slot has another element or some text next to its first element
- **THEN** it renders only the first element
- **AND** it warns that the rest is left out

#### Scenario: with asChild and only text

- **WHEN** `asChild` is true and the slot has text and no element
- **THEN** it renders a `span` with the text

#### Scenario: with asChild and nothing that shows

- **WHEN** `asChild` is true and the slot is not given, or has nothing that shows
- **THEN** it renders an empty `span`, hidden (`hidden`)

#### Scenario: with asChild and an element that changes

- **WHEN** `asChild` is true and the slot changes its element for another one
- **THEN** the component that renders the primitive gets the new one in its `ref`
- **AND** so does the one that renders a primitive around it, with another component between them

### Requirement: Attrs

Every attribute given to the primitive MUST reach the element it renders, and no other. With `asChild`, that element MUST keep the ones it already has, unless their value is `undefined`. Its `class` and `style` MUST be joined with the given ones, and its own `style` MUST win when both set the same property. A listener given for an event that the element already listens to MUST run after the element's own, and one that both have MUST run once. The element MUST keep its `ref`.

#### Scenario: with attrs

- **WHEN** the primitive is given attributes, with `as` or with `asChild`, whether or not its slot has an element
- **THEN** they reach only the element it renders

#### Scenario: with attrs that the element already has

- **WHEN** `asChild` is true and the element has its own value for a given attribute
- **THEN** the element keeps its own

#### Scenario: with attrs that the element has as undefined

- **WHEN** `asChild` is true and the element has a given attribute as `undefined`
- **THEN** the element gets the given one

#### Scenario: with class and style

- **WHEN** `asChild` is true and both the primitive and the element have a `class` and a `style`
- **THEN** the element has both classes
- **AND** it has both styles, its own where they set the same property

#### Scenario: with a listener for the same event

- **WHEN** `asChild` is true and both the primitive and the element have a listener for the same event
- **THEN** both run, the element's first

#### Scenario: with a listener given twice

- **WHEN** `asChild` is true and the element already has one of the given listeners
- **THEN** each listener runs once

#### Scenario: with a ref in the element

- **WHEN** `asChild` is true and the element has a `ref` of the component that wrote it
- **THEN** that component gets the element in its `ref`
