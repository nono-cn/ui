# Toggle

## Purpose

A button that stays pressed until it is pressed again: our `Button`, with a variant and a color for each of its two states. Code can press it, read its state and focus it through what it exposes.

## Requirements

### Requirement: Base

Every toggle MUST be ui-sdk's `Toggle`, rendered as our `Button`, which gives it its look. It MUST NOT pass on `block`, a prop of `Button` that the toggle does not have.

#### Scenario: every toggle

- **WHEN** the toggle renders, whatever its props
- **THEN** its root is ui-sdk's `Toggle`
- **AND** its root is our `Button`

#### Scenario: with block

- **WHEN** `block` is given, as an attribute
- **THEN** its `Button` does not receive it

### Requirement: Prop modelValue

`modelValue` MUST be passed to ui-sdk's `Toggle` as `pressed`, and the toggle MUST emit `update:modelValue` with the new state each time ui-sdk's `Toggle` emits `update:pressed`.

#### Scenario: with modelValue

- **WHEN** `modelValue` is true
- **THEN** ui-sdk's `Toggle` receives it as `pressed`

#### Scenario: pressing updates the model

- **WHEN** the user presses a toggle that is not pressed
- **THEN** it emits `update:modelValue` once, with `true`

### Requirement: Prop defaultValue

`defaultValue` MUST be passed to ui-sdk's `Toggle` as `defaultPressed`. Without it, ui-sdk's `Toggle` MUST receive none, not `false`: it takes only one of `pressed` and `defaultPressed`.

#### Scenario: with defaultValue

- **WHEN** `defaultValue` is true
- **THEN** ui-sdk's `Toggle` receives it as `defaultPressed`

#### Scenario: without defaultValue

- **WHEN** `defaultValue` is not given
- **THEN** ui-sdk's `Toggle` receives no `defaultPressed`

### Requirement: Prop value

`value` MUST be passed to ui-sdk's `Toggle`.

#### Scenario: with value

- **WHEN** `value` is `bold`
- **THEN** ui-sdk's `Toggle` receives it

### Requirement: Prop label

`label` MUST be passed to its `Button`.

#### Scenario: with label

- **WHEN** `label` is `Bold`
- **THEN** its `Button` receives it

### Requirement: Prop variant

While it is not pressed, the toggle MUST pass `variant` to its `Button`, outline by default. An unknown variant MUST fall back to outline.

#### Scenario: with variant

- **WHEN** `variant` is `soft` and the toggle is not pressed
- **THEN** its `Button` receives it

#### Scenario: with variant unknown

- **WHEN** `variant` is not given, or not a variant, like `ghost`, and the toggle is not pressed
- **THEN** its `Button` receives `outline`

### Requirement: Prop activeVariant

While it is pressed, the toggle MUST pass `activeVariant` to its `Button` as `variant`, in place of its own `variant`, subtle by default. An unknown variant MUST fall back to subtle.

#### Scenario: with activeVariant

- **WHEN** `activeVariant` is `solid` and the toggle is pressed
- **THEN** its `Button` receives it as `variant`

#### Scenario: with activeVariant unknown

- **WHEN** `activeVariant` is not given, or not a variant, like `ghost`, and the toggle is pressed
- **THEN** its `Button` receives `subtle` as `variant`

### Requirement: Prop color

While it is not pressed, the toggle MUST pass `color` to its `Button`, primary by default.

#### Scenario: with color

- **WHEN** `color` is `error` and the toggle is not pressed
- **THEN** its `Button` receives it

#### Scenario: without color

- **WHEN** `color` is not given and the toggle is not pressed
- **THEN** its `Button` receives `primary`

### Requirement: Prop activeColor

While it is pressed, the toggle MUST pass `activeColor` to its `Button` as `color`, in place of its own `color`, primary by default.

#### Scenario: with activeColor

- **WHEN** `activeColor` is `success` and the toggle is pressed
- **THEN** its `Button` receives it as `color`

#### Scenario: without activeColor

- **WHEN** `activeColor` is not given and the toggle is pressed
- **THEN** its `Button` receives `primary` as `color`

### Requirement: Prop size

`size` MUST be passed to its `Button`, md by default.

#### Scenario: with size

- **WHEN** `size` is `xl`
- **THEN** its `Button` receives it

#### Scenario: without size

- **WHEN** `size` is not given
- **THEN** its `Button` receives `md`

### Requirement: Prop icon

`icon` MUST be passed to its `Button`.

#### Scenario: with icon

- **WHEN** `icon` is `star`
- **THEN** its `Button` receives it

### Requirement: Prop trailingIcon

`trailingIcon` MUST be passed to its `Button`.

#### Scenario: with trailingIcon

- **WHEN** `trailingIcon` is `chevronDown`
- **THEN** its `Button` receives it

### Requirement: Prop square

`square` MUST be passed to its `Button`. Without it, its `Button` MUST receive none, not `false`, so that it decides on its own.

#### Scenario: with square

- **WHEN** `square` is true
- **THEN** its `Button` receives it

#### Scenario: without square

- **WHEN** `square` is not given
- **THEN** its `Button` receives none

### Requirement: Prop disabled

The toggle MUST pass `disabled` and `focusableWhenDisabled` to ui-sdk's `Toggle`, and look like a disabled `Button`.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** ui-sdk's `Toggle` receives it
- **AND** it looks like a disabled `Button` (`data-disabled`)

#### Scenario: with disabled and focusableWhenDisabled

- **WHEN** `disabled` and `focusableWhenDisabled` are true
- **THEN** ui-sdk's `Toggle` receives both
- **AND** it looks like a disabled `Button` (`data-disabled`)

### Requirement: Emit pressedChange

The toggle MUST emit `pressedChange` when ui-sdk's `Toggle` does, with the same values.

#### Scenario: pressedChange

- **WHEN** ui-sdk's `Toggle` emits `pressedChange`
- **THEN** the toggle emits it once, with the same values

### Requirement: Slot default

The `default` slot MUST be the `default` slot of its `Button`, only when it is given. It MUST receive `pressed`, whether the toggle is pressed.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `label`
- **THEN** the slot content shows in the label of its `Button`

#### Scenario: without default slot

- **WHEN** the default slot is not given and `label` is `Bold`
- **THEN** the label of its `Button` shows Bold

#### Scenario: with default slot and a press

- **WHEN** the default slot is given and the user presses the toggle
- **THEN** it receives `pressed` as `false` before the press and as `true` after it

### Requirement: Slot leading

The `leading` slot MUST be the `leading` slot of its `Button`, only when it is given. It MUST receive the same props as the `default` slot.

#### Scenario: with leading slot

- **WHEN** the leading slot is given, with or without `icon`
- **THEN** the slot content shows in the leading box of its `Button`
- **AND** it receives the same props as the default slot

#### Scenario: without leading slot

- **WHEN** the leading slot is not given and `icon` is `star`
- **THEN** the leading box of its `Button` shows the star icon

### Requirement: Slot trailing

The `trailing` slot MUST be the `trailing` slot of its `Button`, only when it is given. It MUST receive the same props as the `default` slot.

#### Scenario: with trailing slot

- **WHEN** the trailing slot is given, with or without `trailingIcon`
- **THEN** the slot content shows in the trailing box of its `Button`
- **AND** it receives the same props as the default slot

#### Scenario: without trailing slot

- **WHEN** the trailing slot is not given and `trailingIcon` is `chevronDown`
- **THEN** the trailing box of its `Button` shows the chevron icon

### Requirement: Expose toggle, setPressed, isPressed and focus

The toggle MUST expose `toggle(options?)`, `setPressed(pressed, options?)`, `isPressed()` and `focus()`, the ones of the controller of ui-sdk's `Toggle`.

#### Scenario: the methods of the controller

- **WHEN** any of them is called
- **THEN** it calls the one of the controller, with the same arguments
- **AND** it returns what that one returns
