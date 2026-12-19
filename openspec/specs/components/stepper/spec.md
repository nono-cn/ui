# Stepper

## Purpose

An ordered flow, like a checkout or a setup, split into steps: a list of buttons with an indicator, a label and a description each, the panel of the current step and, when asked, Back and Next buttons, in a row or a column, in the colors and sizes of the theme.

## Requirements

### Requirement: Common

Every stepper MUST render its steps as an ordered list inside a group, each step a button with its indicator and its text, and a line to the next step. Every step MUST be marked as complete, current or upcoming, and say which way the steps run. It MUST render no panel without the `panel` slot, and no row of buttons without `previousButton` or `nextButton`.

#### Scenario: every stepper

- **WHEN** the stepper renders, whatever its props
- **THEN** it is a full-width group, named by the `aria-label` given to it, with a gap between its list, its panel and its buttons (`role="group"`, `w-full gap-6`)
- **AND** its steps are an `<ol>` without markers, margin or padding, of `<li>`s (`role="list"`, `m-0 flex list-none p-0`, `role="listitem"`, `relative flex min-w-0`)
- **AND** each step and each of its parts is marked with its status (`data-complete`, `data-current` or `data-upcoming`), and the group, the list, the steps, their parts and the panels say which way the steps run (`data-orientation`)
- **AND** each step is a `<button type="button">` with a pointer cursor and a gap between its indicator and its text (`cursor-pointer gap-(--stepper-gap) outline-none`); the current one is marked as the current step and is the only one in the tab order (`aria-current="step"`, `tabindex="0"`)
- **AND** each indicator is a circle with the number of its step, in medium tabular figures, whose colors change smoothly (`size-(--stepper-indicator) rounded-full font-medium tabular-nums`, `transition-[background-color,box-shadow,color] motion-reduce:transition-none`)
- **AND** complete and current indicators are filled with the color and show its foreground, and the current one has a ring in the color at 20% (`data-complete:bg-(--stepper-color) data-complete:text-(--stepper-color-foreground)`, `data-current:ring-4 data-current:ring-(--stepper-color)/20`)
- **AND** upcoming indicators have a border, the page background and muted text (`data-upcoming:border data-upcoming:border-border data-upcoming:bg-background data-upcoming:text-muted-foreground`)
- **AND** a complete step shows a check in its indicator in place of its number, half its size (`check`, `size-1/2`)
- **AND** keyboard focus on a step shows an outline in the text tone around its indicator (`group-focus-visible/trigger:outline-[3px] group-focus-visible/trigger:outline-(--stepper-color-text)/50`)
- **AND** every step but the last has a rounded line to the next one, hidden from screen readers, in the border color and in the color once its step is complete (`aria-hidden="true"`, `rounded-full bg-border data-complete:bg-(--stepper-color)`)
- **AND** there is no panel and no row of buttons

### Requirement: Items

The stepper MUST render one step for each of its `items`, in order, with the item's `label`, `description` and `icon`, and no node for the ones it does not have. An item's label MUST name its step's button and its description MUST describe it. An item with `disabled` MUST be faded and never become current, and an item with `completed` MUST show as complete while it is ahead.

#### Scenario: with items label

- **WHEN** the items have a `label`
- **THEN** each label shows in its step's button, in medium weight, in the text color, and muted while upcoming (`font-medium text-foreground data-upcoming:text-muted-foreground`)
- **AND** it names the button (`aria-labelledby`)

#### Scenario: with items without label

- **WHEN** the items have no `label`
- **THEN** there is no label node, and each button is named by its number

#### Scenario: with items description

- **WHEN** the items have a `description`
- **THEN** each description shows muted below the label (`gap-0.5`, `text-muted-foreground`)
- **AND** it describes the button, and is not part of its name (`aria-describedby`)

#### Scenario: with items icon

- **WHEN** an item has an `icon`
- **THEN** the icon shows in its indicator in place of the number, and of the check once complete, half its size (`size-1/2`)
- **AND** it is hidden from screen readers (`aria-hidden="true"`)

#### Scenario: with items disabled

- **WHEN** an item has `disabled`
- **THEN** that step is faded, with a not-allowed cursor, and marked as disabled while it stays focusable (`opacity-50`, `aria-disabled:cursor-not-allowed`, `aria-disabled="true"`, `data-disabled`)
- **AND** the step after it is in reach, as the next one

#### Scenario: with items completed

- **WHEN** an item after the current one has `completed`
- **THEN** it shows as complete, with the check and a line in the color (`data-complete`)
- **AND** the step after it is in reach

#### Scenario: with items empty

- **WHEN** `items` is empty or not given
- **THEN** the list renders without steps

### Requirement: Orientation

The stepper MUST lay its steps out after `orientation`: `horizontal`, in a row above the panel and the buttons, or `vertical`, in a column beside them, horizontal by default. An unknown orientation MUST fall back to horizontal.

#### Scenario: with orientation horizontal

- **WHEN** `orientation` is `horizontal` or not given
- **THEN** the list, the panel and the buttons are stacked, each full width (`flex flex-col`, `w-full`)
- **AND** the steps share the row, each with its indicator above its text, centered (`flex-1 flex-col items-center`, `flex-col items-center text-center`)
- **AND** each line runs at the height of the middle of the indicators, from one to the next with a gap on each side (`h-0.5`, `top-[calc(var(--stepper-indicator)/2-1px)]`)

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical`
- **THEN** the steps are in a column beside the panel, with the buttons under the panel (`grid grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_1fr]`, `row-span-2 flex-col`, `col-start-2`)
- **AND** each step has its indicator beside its text, with space below every step but the last (`flex-row items-start text-start`, `pb-[calc(var(--stepper-gap)*2)] last:pb-0`)
- **AND** the text is centered on the height of the indicator (`min-h-(--stepper-indicator) justify-center`)
- **AND** each line runs down from under the indicator to the next step (`w-0.5`, `start-[calc(var(--stepper-indicator)/2-1px)]`)

#### Scenario: with orientation unknown

- **WHEN** `orientation` is not an orientation, like `diagonal`
- **THEN** it looks like horizontal

### Requirement: Linear

When `linear` is true, the default, the stepper MUST let people reach any step before the current one and the next one, or past steps marked `completed`, and MUST mark the steps further ahead as out of reach. When false, every enabled step MUST be in reach. Disabled steps MUST never be in reach.

#### Scenario: with linear

- **WHEN** `linear` is true or not given
- **THEN** the steps after the next one are marked as out of reach while they stay focusable, with a not-allowed cursor and without fading (`aria-disabled="true"`, `data-disabled`)

#### Scenario: without linear

- **WHEN** `linear` is false
- **THEN** no enabled step is marked as out of reach

### Requirement: KeepMounted

The stepper MUST keep the panels of the other steps in the page, hidden, when `keepMounted` is true, so what was typed in them stays. Otherwise only the panel of the current step MUST be in the page.

#### Scenario: with keepMounted

- **WHEN** `keepMounted` is true
- **THEN** there is a panel for every step, and all but the current one are hidden (`hidden`)

#### Scenario: without keepMounted

- **WHEN** `keepMounted` is false or not given
- **THEN** only the panel of the current step is in the page

### Requirement: PreviousButton

When `previousButton` is true or Button props, the stepper MUST render a Back button that goes to the previous enabled step, in a row after the panel. Button props MUST override its defaults. With no enabled step before the current one, it MUST look disabled and do nothing, while it stays focusable.

#### Scenario: with previousButton

- **WHEN** `previousButton` is true
- **THEN** a row after the panel holds a Back button, outlined in neutral (`flex items-center gap-2`, `variant` `outline`, `color` `neutral`)

#### Scenario: with previousButton at the first step

- **WHEN** `previousButton` is true and the first step is current
- **THEN** the button is marked as disabled and faded (`aria-disabled="true"`, `data-disabled`)

#### Scenario: with previousButton props

- **WHEN** `previousButton` is Button props, like `{ label: 'Go back', variant: 'plain' }`
- **THEN** the button shows them in place of its defaults

### Requirement: NextButton

When `nextButton` is true or Button props, the stepper MUST render a Next button that goes to the next enabled step, at the end of the row after the panel, in the stepper's color. Button props MUST override its defaults. With no enabled step after the current one, it MUST look disabled and do nothing, while it stays focusable.

#### Scenario: with nextButton

- **WHEN** `nextButton` is true
- **THEN** a row after the panel holds a Next button at its end, solid in the stepper's color (`ms-auto`, `color` the stepper's)

#### Scenario: with nextButton at the last step

- **WHEN** `nextButton` is true and the last step is current
- **THEN** the button is marked as disabled and faded (`aria-disabled="true"`, `data-disabled`)

#### Scenario: with nextButton props

- **WHEN** `nextButton` is Button props, like `{ label: 'Continue', trailingIcon: 'chevronRight' }`
- **THEN** the button shows them in place of its defaults

### Requirement: Color

The stepper MUST take its color, used for the complete and current indicators, the lines of complete steps, the focus outline and the Next button, from the token named by `color`, primary by default, and set it on its root as `--stepper-color` (the fill `--<color>`), `--stepper-color-foreground` (`--<color>-foreground`) and `--stepper-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** `--stepper-color`, `--stepper-color-foreground` and `--stepper-color-text` are `--primary`, `--primary-foreground` and `--primary-text`
- **AND** the Next button is primary

#### Scenario: with color neutral

- **WHEN** `color` is `neutral`
- **THEN** it and its Next button use the `--neutral` tokens

#### Scenario: with color info

- **WHEN** `color` is `info`
- **THEN** it and its Next button use the `--info` tokens

#### Scenario: with color success

- **WHEN** `color` is `success`
- **THEN** it and its Next button use the `--success` tokens

#### Scenario: with color warning

- **WHEN** `color` is `warning`
- **THEN** it and its Next button use the `--warning` tokens

#### Scenario: with color error

- **WHEN** `color` is `error`
- **THEN** it and its Next button use the `--error` tokens

#### Scenario: with color custom token

- **WHEN** `color` names a token of the user's own, like `custom`
- **THEN** it and its Next button use `--custom`, `--custom-foreground` and `--custom-text`
- **AND** where the theme does not define `--custom`, it is primary

#### Scenario: with color not a token

- **WHEN** `color` is a CSS color, like `#db2777`
- **THEN** it and its Next button are primary

### Requirement: Size

The stepper MUST set the size of its indicators, the gap between an indicator and its text, and the text of its indicators, labels and descriptions after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default, through `--stepper-indicator` and `--stepper-gap`. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** it has the smallest indicators and gap, with extra small text (`--spacing(6)`, `--spacing(2)`; indicator `text-xs`, label `text-xs`, description `text-xs`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** it has small indicators and gap, with small labels (`--spacing(7)`, `--spacing(2.5)`; indicator `text-xs`, label `text-sm`, description `text-xs`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** it has medium indicators and gap, with small text (`--spacing(8)`, `--spacing(3)`; indicator `text-sm`, label `text-sm`, description `text-sm`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** it has large indicators and gap, with base labels (`--spacing(10)`, `--spacing(3.5)`; indicator `text-base`, label `text-base`, description `text-sm`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** it has the largest indicators and gap, with base text (`--spacing(12)`, `--spacing(4)`; indicator `text-base`, label `text-base`, description `text-base`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

### Requirement: Slots

The `indicator` slot MUST render in each indicator in place of its number, icon and check. The `label` and `description` slots MUST render in each step in place of the item's `label` and `description`, and their node MUST render when either the slot or the item's text is given. The `panel` slot MUST render the panel of each step, and without it the stepper MUST render no panel.

#### Scenario: with indicator slot

- **WHEN** the indicator slot is given
- **THEN** its content shows in each indicator, in place of the number, the icon and the check

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without the item's `label`
- **THEN** its content shows in each step's label, in place of its text, and names the button

#### Scenario: with description slot

- **WHEN** the description slot is given, with or without the item's `description`
- **THEN** its content shows in each step's description, in place of its text, and describes the button

#### Scenario: with panel slot

- **WHEN** the panel slot is given
- **THEN** its content shows in the panel of the current step, a group labelled by the step's label, in small text (`role="group"`, `aria-labelledby`, `min-w-0 text-sm`)

### Requirement: Model

The stepper MUST take `modelValue`, the `value` of the current step, as its v-model, or start from `defaultValue` without one. Without either, the first enabled step MUST be current, without emitting. With `null`, or a value no item has, the first step MUST be current. It MUST emit `update:modelValue` with the new value each time the current step changes from inside, unless the change is canceled.

#### Scenario: pressing a step updates the model

- **WHEN** the user presses a step in reach that is not current
- **THEN** it emits `update:modelValue` with that step's value

#### Scenario: follows the model

- **WHEN** `modelValue` is set and the user presses another step, without the parent changing it
- **THEN** the step of `modelValue` stays current
- **AND** when the parent changes `modelValue`, the step with that value is current

#### Scenario: starts at the first enabled step

- **WHEN** neither `modelValue` nor `defaultValue` is given and the first item is disabled
- **THEN** the first enabled step is current, and it does not emit `update:modelValue`

### Requirement: Events

The stepper MUST emit `valueChange` before each change of the current step from inside, with the new value and its details: why it changes, `reason`, the `event` behind it, and `cancel`, which stops the change. The `reason` MUST be `item-press` for a pressed step, `next-press` and `previous-press` for the Next and Back buttons, `item-removed` when the current step leaves `items`, and `imperative` for the exposed methods and the slot functions.

#### Scenario: a step is pressed

- **WHEN** the user presses a step in reach that is not current
- **THEN** it emits `valueChange` once, with that step's value and the `reason` `item-press`

#### Scenario: the Next or Back button is pressed

- **WHEN** the user presses the Next or the Back button
- **THEN** it emits `valueChange` with the next or previous enabled step's value and the `reason` `next-press` or `previous-press`

#### Scenario: a canceled change

- **WHEN** the listener of `valueChange` calls `cancel` of its details
- **THEN** the current step does not change, and it does not emit `update:modelValue`

### Requirement: Slot props

Every slot MUST receive the context of its step: its `item`, its `index`, its `status` (`complete`, `current` or `upcoming`), whether the item is `disabled`, whether there is an enabled step after and before the current one, `hasNext` and `hasPrevious`, and `next` and `previous`, which move to the next or previous enabled step and return whether it moved.

#### Scenario: context of each step

- **WHEN** a slot renders in a stepper whose second step is current, third is disabled and fourth is completed
- **THEN** it receives `status` `complete`, `current`, `upcoming` and `complete`, and `disabled` true only for the third
- **AND** `hasNext` and `hasPrevious` true

#### Scenario: moving from a slot

- **WHEN** a slot calls `next` or `previous`
- **THEN** the next or previous enabled step becomes current, with the `reason` `imperative`

### Requirement: Expose

The stepper MUST expose `getValue`, `setValue`, `next`, `previous`, `hasNext`, `hasPrevious` and `focus`. `setValue`, `next` and `previous` MUST take an optional cause, a `reason`, `imperative` by default, and the `event` behind it, follow the same rules as a press, skip disabled steps and return false when the step does not change.

#### Scenario: expose reads and sets the value

- **WHEN** `setValue` is called with a step out of reach, then with an earlier step and a `reason`
- **THEN** the first returns false, and the second returns true, that step is current, `getValue` returns its value, and it emits `valueChange` with that `reason`

#### Scenario: expose moves between steps

- **WHEN** `next` and `previous` are called around a disabled step
- **THEN** they skip it, return false at the ends, and `hasNext` and `hasPrevious` say whether there is an enabled step after and before the current one

#### Scenario: expose focuses it

- **WHEN** `focus` is called
- **THEN** focus is on the current step

### Requirement: Keyboard

The steps MUST be a single tab stop, on the current step. The arrow keys of the orientation, left and right in a row, swapped in right-to-left text, and up and down in a column, MUST move focus to the next or previous step, out of reach or not, and wrap at the ends unless `loop` is false. Home and End MUST focus the first and last step. Enter and Space MUST make the focused step current when it is in reach.

#### Scenario: arrow keys wrap

- **WHEN** focus is on the last step and the user presses the right arrow
- **THEN** the first step is focused

#### Scenario: arrow keys stop at the ends

- **WHEN** `loop` is false, focus is on the last step and the user presses the right arrow
- **THEN** focus stays on the last step

### Requirement: Localization

The stepper MUST take the labels of its Back and Next buttons from the locale, as `previous` and `next`, unless their Button props give a `label`.

#### Scenario: button labels from the locale

- **WHEN** the locale's `previous` and `next` messages are given
- **THEN** the Back and Next buttons are labelled with them
