# Slider

## Purpose

A number, or a range of numbers, picked along a scale by dragging a thumb or with the keyboard, horizontal or vertical, in the colors and sizes of the theme, that follows the FormField it is in.

## Requirements

### Requirement: Common

Every slider MUST render a group with a track, a filled part and one thumb per value, each thumb holding a focusable range input that carries its value, and a hidden input for its form.

#### Scenario: every slider

- **WHEN** the slider renders, whatever its props
- **THEN** it is a group (`role="group"`), a column (`flex flex-col`), marked with its orientation (`data-orientation`)
- **AND** its control is a box that holds the track, with a pointer cursor and no text selection or touch scrolling (`relative flex shrink-0 cursor-pointer touch-none items-center select-none`)
- **AND** its track is a rounded bar in the input color (`relative grow rounded-full bg-input`)
- **AND** its filled part, inside the track, is rounded and in the color (`rounded-full bg-(--slider-color)`), placed from `--slider-indicator-start` over `--slider-indicator-size`, both in percent of the track
- **AND** each thumb is a circle on the page background with a thick border in the color's text tone and a shadow (`block rounded-full border-2 border-(--slider-color-text) bg-background shadow-sm`), centered on its value (`--slider-thumb-position`) and numbered by its index (`data-index`)
- **AND** each thumb holds a visually hidden range input that takes focus (`role="slider"`, `type="range"`), with its `min`, `max`, `step` and `value`, its orientation (`aria-orientation`) and its value as read aloud (`aria-valuetext`)
- **AND** keyboard focus on a thumb shows a ring in the text tone (`has-focus-visible:ring-[3px] has-focus-visible:ring-(--slider-color-text)/30`)
- **AND** hovering a thumb, unless disabled, and dragging it show the same ring (`not-data-disabled:hover:ring-[3px]`, `data-dragging:ring-[3px]`)
- **AND** a hidden input holds the value for its form (`type="hidden"`)

### Requirement: DefaultValue

The slider MUST start from `defaultValue` when it has no `modelValue`: a number for one thumb, or an array of numbers for one thumb each. Without either, it MUST start at `min`. In a range, the filled part MUST span from the first thumb to the last, and each thumb MUST be bounded by its neighbors.

#### Scenario: with defaultValue number

- **WHEN** `defaultValue` is `40`
- **THEN** the thumb is at 40% (`--slider-thumb-position: 40%`), with the filled part from the start up to it (`--slider-indicator-start: 0%`, `--slider-indicator-size: 40%`)
- **AND** its input and the hidden input hold 40

#### Scenario: with defaultValue array

- **WHEN** `defaultValue` is `[20, 70]`
- **THEN** there are two thumbs, at 20% and 70% (`data-index="0"`, `data-index="1"`), with the filled part between them (`--slider-indicator-start: 20%`, `--slider-indicator-size: 50%`)
- **AND** the first thumb's input goes up to the second's value (`max="70"`), and the second's down to the first's (`min="20"`)
- **AND** the hidden input holds both values joined by a slash (`20/70`)

### Requirement: Min

The slider MUST take `min` as its lowest value, 0 by default, and start there without a value.

#### Scenario: with min

- **WHEN** `min` is `20` and there is no value
- **THEN** the thumb's input starts at 20 (`min="20"`, `value="20"`), at the start of the track

### Requirement: Max

The slider MUST take `max` as its highest value, 100 by default, and place its thumbs in proportion between `min` and `max`.

#### Scenario: with max

- **WHEN** `max` is `200` and `defaultValue` is `40`
- **THEN** the thumb's input goes up to 200 (`max="200"`), and the thumb and the filled part reach 20% of the track

### Requirement: Step

The slider MUST move by `step`, counted from `min`, 1 by default.

#### Scenario: with step

- **WHEN** `step` is `10`
- **THEN** the thumb's input moves by 10 (`step="10"`)

### Requirement: MinStepsBetweenThumbs

In a range, the slider MUST keep neighbouring thumbs `minStepsBetweenThumbs` steps apart, 0 by default.

#### Scenario: with minStepsBetweenThumbs

- **WHEN** `minStepsBetweenThumbs` is `10` and the value is `[20, 70]`
- **THEN** the first thumb's input goes up to 60 (`max="60"`), and the second's down to 30 (`min="30"`)

### Requirement: Orientation

The slider MUST lay itself out after `orientation`: `horizontal`, growing from the start of the text, or `vertical`, growing upward, horizontal by default. A vertical slider MUST take the height of its container. An unknown orientation MUST fall back to horizontal.

#### Scenario: with orientation horizontal

- **WHEN** `orientation` is `horizontal` or not given
- **THEN** the slider, its control and its track are full width (`w-full`), and the control is as tall as the thumb (`h-4`) around a thinner track (`h-1.5`)
- **AND** it and its parts are marked horizontal (`data-orientation="horizontal"`, `aria-orientation="horizontal"`)

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical`
- **THEN** the slider is full height, with its control centered in it (`h-full items-center`)
- **AND** its control is a column that fills the height (`min-h-0 flex-1 flex-col justify-center`), as wide as the thumb (`w-4`), around a full-height track (`h-full w-1.5`)
- **AND** the filled part and the thumbs grow from the bottom
- **AND** it and its parts are marked vertical (`data-orientation="vertical"`, `aria-orientation="vertical"`)

#### Scenario: with orientation unknown

- **WHEN** `orientation` is not an orientation, like `diagonal`
- **THEN** it looks like horizontal

#### Scenario: with orientation vertical and size xs

- **WHEN** `orientation` is `vertical` and `size` is `xs`
- **THEN** its control is as wide as an xs thumb (`w-3`), around the thinnest track (`w-1`)

#### Scenario: with orientation vertical and size sm

- **WHEN** `orientation` is `vertical` and `size` is `sm`
- **THEN** its control is as wide as an sm thumb (`w-3.5`), around the thinnest track (`w-1`)

#### Scenario: with orientation vertical and size md

- **WHEN** `orientation` is `vertical` and `size` is `md`
- **THEN** its control is as wide as an md thumb (`w-4`), around a medium track (`w-1.5`)

#### Scenario: with orientation vertical and size lg

- **WHEN** `orientation` is `vertical` and `size` is `lg`
- **THEN** its control is as wide as an lg thumb (`w-4.5`), around a medium track (`w-1.5`)

#### Scenario: with orientation vertical and size xl

- **WHEN** `orientation` is `vertical` and `size` is `xl`
- **THEN** its control is as wide as an xl thumb (`w-5`), around the thickest track (`w-2`)

### Requirement: Inverted

When `inverted` is true, a horizontal slider MUST grow from the end of the text, and the pointer and the arrow keys MUST follow. It MUST NOT change a vertical slider.

#### Scenario: with inverted

- **WHEN** `inverted` is true
- **THEN** its control runs against the direction of the text (`[direction:rtl] rtl:[direction:ltr]`), so the filled part grows from the right, or from the left in right-to-left text

#### Scenario: with inverted and orientation vertical

- **WHEN** `inverted` is true and `orientation` is `vertical`
- **THEN** it looks like a vertical slider that is not inverted

### Requirement: Format

The slider MUST read each value aloud after `format`: `Intl.NumberFormat` options or a function of the value, the plain number by default.

#### Scenario: with format

- **WHEN** `format` is a currency in euros without decimals and the value is `[200, 800]`
- **THEN** the thumbs are read as €200 and €800 (`aria-valuetext`)

### Requirement: Locale

The slider MUST format the values it reads aloud in `locale`, and in the locale of the app without one.

#### Scenario: with locale

- **WHEN** `locale` is `de-DE` and the value is `1234.5`
- **THEN** the thumb is read as 1.234,5 (`aria-valuetext`)

### Requirement: ThumbLabels

The slider MUST name each thumb with the label of `thumbLabels` at its index.

#### Scenario: with thumbLabels

- **WHEN** `thumbLabels` is `['Minimum', 'Maximum']` and the value is `[20, 70]`
- **THEN** the first thumb's input is named Minimum and the second's Maximum (`aria-label`)

### Requirement: Color

The slider MUST take its color, used for the filled part, the thumb border and the rings, from the token named by `color`, primary by default, and set it on its root as `--slider-color` (the fill `--<color>`), `--slider-color-foreground` (`--<color>-foreground`) and `--slider-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** `--slider-color`, `--slider-color-foreground` and `--slider-color-text` are `--primary`, `--primary-foreground` and `--primary-text`

#### Scenario: with color neutral

- **WHEN** `color` is `neutral`
- **THEN** it uses the `--neutral` tokens

#### Scenario: with color info

- **WHEN** `color` is `info`
- **THEN** it uses the `--info` tokens

#### Scenario: with color success

- **WHEN** `color` is `success`
- **THEN** it uses the `--success` tokens

#### Scenario: with color warning

- **WHEN** `color` is `warning`
- **THEN** it uses the `--warning` tokens

#### Scenario: with color error

- **WHEN** `color` is `error`
- **THEN** it uses the `--error` tokens

#### Scenario: with color custom token

- **WHEN** `color` names a token of the user's own, like `custom`
- **THEN** it uses `--custom`, `--custom-foreground` and `--custom-text`
- **AND** where the theme does not define `--custom`, it is primary

#### Scenario: with color not a token

- **WHEN** `color` is a CSS color, like `#db2777`
- **THEN** it is primary

### Requirement: Size

The slider MUST set the size of its thumbs, the thickness of its track and the height of its control after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it has the smallest thumbs, on the thinnest track (`size-3`, a `h-3` control and a `h-1` track)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it has small thumbs, on the thinnest track (`size-3.5`, a `h-3.5` control and a `h-1` track)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it has medium thumbs, on a medium track (`size-4`, a `h-4` control and a `h-1.5` track)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it has large thumbs, on a medium track (`size-4.5`, a `h-4.5` control and a `h-1.5` track)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it has the largest thumbs, on the thickest track (`size-5`, a `h-5` control and a `h-2` track)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Disabled

When `disabled` is true, the slider MUST NOT let its thumbs be focused or moved, MUST leave its value out of its form, and MUST look faded.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** it and its parts are marked as disabled (`data-disabled`), and its thumb inputs and hidden input are disabled (`disabled`)
- **AND** it is faded, with a not-allowed cursor on its control (`data-disabled:opacity-50`, `data-disabled:cursor-not-allowed`)
- **AND** hovering a thumb shows no ring

### Requirement: ReadOnly

When `readOnly` is true, the slider MUST keep its thumbs focusable and its value submitted, but MUST NOT let its value change.

#### Scenario: with readOnly

- **WHEN** `readOnly` is true
- **THEN** it and its parts are marked as read-only (`data-readonly`), and its thumb inputs are announced so (`aria-readonly="true"`)
- **AND** its control has a default cursor (`cursor-default`), and it is not faded
- **AND** hovering or dragging a thumb shows no ring, while keyboard focus still does

### Requirement: Required

When `required` is true, the slider MUST be marked as required and look like an optional one. It always has a value, so it MUST NOT block its form.

#### Scenario: with required

- **WHEN** `required` is true
- **THEN** it and its parts are marked as required (`data-required`)
- **AND** it looks like an optional slider

### Requirement: Slots

The `thumb` slot MUST render inside each thumb, next to its input.

#### Scenario: with thumb slot

- **WHEN** the thumb slot is given
- **THEN** its content shows inside each thumb, before the thumb's input

### Requirement: FormField

Inside a FormField, the slider MUST take its name, description, invalid state and size from the field. The field's name MUST win over its own, and its own `size` over the field's. The field MUST name and describe the thumb. When the field is invalid, the thumb's border MUST turn to the error color without a ring at rest, and its rings MUST take the error color.

#### Scenario: in formField

- **WHEN** the slider is in a FormField with a label and a description
- **THEN** the thumb's input is the field's control, named by its label and described by its description (`aria-labelledby`, `aria-describedby`)

#### Scenario: in formField invalid

- **WHEN** the FormField has an error
- **THEN** the thumb's input shows as invalid (`aria-invalid="true"`, `data-invalid`), described by the error
- **AND** the thumb's border is in the error color (`has-aria-invalid:border-error`), with no ring at rest
- **AND** the focus, hover and dragging rings of the thumb are in the error color (`has-aria-invalid:has-focus-visible:ring-error/30`, `has-aria-invalid:hover:ring-error/30`, `has-aria-invalid:data-dragging:ring-error/30`)

#### Scenario: in formField size

- **WHEN** the FormField's size is `xl`
- **THEN** the slider is xl

#### Scenario: in formField size with own size

- **WHEN** the FormField's size is `lg` and the slider's `size` is `xs`
- **THEN** the slider is xs

### Requirement: Model

The slider MUST take `modelValue`, a number or an array of numbers, as its v-model, or start from `defaultValue` without one. It MUST emit `update:modelValue` with the new value each time it changes from inside, and not when the change is canceled. It MUST submit its value under `name`, a range as its values joined by a slash, in the form around it or in the one whose id is `form`, and nothing without a `name` or while disabled.

#### Scenario: moving a thumb updates the model

- **WHEN** the user presses the right arrow on a thumb at 40
- **THEN** it emits `update:modelValue` with 41

#### Scenario: follows the model

- **WHEN** `modelValue` is set and the user moves the thumb, without the parent changing it
- **THEN** the thumb stays at `modelValue`
- **AND** when the parent changes `modelValue`, the thumb moves to it

#### Scenario: submits with a form

- **WHEN** the value is `[20, 70]`, with `name` `price` and `form` the id of a form elsewhere on the page
- **THEN** that form submits `20/70` as `price`

#### Scenario: submits under the name of its FormField

- **WHEN** it is in a FormField with the name `volume` and its own `name` is `own`
- **THEN** its form submits its value as `volume`

### Requirement: Events

The slider MUST emit `valueChange` before each change from inside, on every step of a drag or a key, with the new value and its details: why it changes, `reason`, the `event` and the `source` behind it, the `thumb` that moved, and `cancel`, which stops the change. It MUST emit `valueCommit` once an interaction that changed the value ends, when the pointer lifts or the key comes up, with the value and the same details but `cancel`. The `reason` MUST be `track-press`, `drag`, `step-key`, `accessibility-adjust`, `reset`, `restore` or `imperative`.

#### Scenario: a key moves a thumb

- **WHEN** the user presses the right arrow on the first thumb, at 40
- **THEN** it emits `valueChange` and then `valueCommit`, each once, with 41, the `reason` `step-key` and the `thumb` 0

### Requirement: Slot props

The `thumb` slot MUST receive the state of its thumb: whether it is `disabled`, `readOnly`, `required` and `dragging`, its `orientation`, its `index`, its value, `thumbValue`, and where it is on the track, `percent`.

#### Scenario: state of each thumb

- **WHEN** the thumb slot renders in a read-only range at `[20, 70]`
- **THEN** it receives `index` 0, `thumbValue` 20 and `percent` 20 for the first thumb, and `index` 1, `thumbValue` 70 and `percent` 70 for the second, both with `readOnly` true

### Requirement: Expose

The slider MUST expose `getValue`, `setValue` and `focus`. `setValue` MUST set the value as a user would, clamped, snapped to the step and sorted, take an optional cause, a `reason`, `imperative` by default, and the `event` behind it, and return false when the change is canceled. `focus` MUST focus the thumb at the index it is given, the first by default.

#### Scenario: expose reads and sets the value

- **WHEN** `setValue` is called with 64 and a `reason`
- **THEN** it returns true, the thumb moves to 64, `getValue` returns 64, and it emits `valueChange` with that `reason`

#### Scenario: expose focuses a thumb

- **WHEN** `focus` is called with 1 in a range
- **THEN** focus is on the second thumb

### Requirement: Keyboard

Each thumb MUST be a tab stop of its own, in order. The arrow keys MUST move the focused thumb one step, the right and up arrows toward `max`, and the right arrow toward `min` in right-to-left text or when `inverted`. Page Up, Page Down and Shift with an arrow MUST move it by `largeStep`, 10 steps by default, and Home and End MUST take it to the bounds, or as far as a neighbouring thumb lets it.

#### Scenario: the right arrow increases the value

- **WHEN** focus is on a thumb at 40 and the user presses the right arrow
- **THEN** the thumb moves to 41

#### Scenario: the right arrow decreases an inverted slider

- **WHEN** `inverted` is true, focus is on a thumb at 40 and the user presses the right arrow
- **THEN** the thumb moves to 39

#### Scenario: Page Up moves by largeStep

- **WHEN** `largeStep` is `25`, focus is on a thumb at 40 and the user presses Page Up
- **THEN** the thumb moves to 65

### Requirement: Localization

Without `locale`, the slider MUST format the values it reads aloud in the locale given to `provideLocale`, region included, and in `en` when none is given.

#### Scenario: formats in the locale of the app

- **WHEN** the locale given to `provideLocale` is `de-DE` and the value is `1234.5`
- **THEN** the thumb is read as 1.234,5 (`aria-valuetext`)
