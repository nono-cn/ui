# Tabs

## Purpose

Layered panels of content with one tab selected at a time, each tab with a label and icons, as pills in a track or as underlined links, in a row above the panels or a column beside them, in the colors and sizes of the theme.

## Requirements

### Requirement: Common

Every tabs MUST render its tabs in a list announced as a tab list, each tab a button announced as a tab, and below or beside them the panel of the selected tab, announced as a tab panel and named by its tab. A marker MUST sit under the selected tab, positioned from the measures of that tab.

#### Scenario: every tabs

- **WHEN** the tabs render, whatever their props
- **THEN** the root is a flex box (`flex`), and the list is a flex box that does not shrink, announced as a tab list (`relative flex shrink-0`, `role="tablist"`)
- **AND** each tab is a button announced as a tab, above the marker, in medium muted text on one line, with rounded corners and a pointer cursor, whose colors change smoothly (`relative z-1 inline-flex min-w-0 cursor-pointer items-center rounded-md font-medium whitespace-nowrap text-muted-foreground select-none`, `transition-[color,box-shadow,opacity]`, `role="tab"`)
- **AND** a tab that is not selected turns to the text color on hover while interactive (`interactive:not-data-selected:hover:text-foreground`)
- **AND** the selected tab is marked so and controls its panel (`aria-selected="true"`, `data-selected`, `aria-controls`), and the others are not (`aria-selected="false"`)
- **AND** keyboard focus on a tab shows a ring in the text tone (`focus-visible:ring-[3px] focus-visible:ring-(--tabs-color-text)/30`)
- **AND** the marker is a `span` hidden from screen readers, filled with the color, placed from the selected tab's measures (`absolute bg-(--tabs-color)`, `role="presentation"`, `--active-tab-left`, `--active-tab-top`, `--active-tab-width`, `--active-tab-height`), and shown while a tab is selected (`data-visible`)
- **AND** the marker slides to a newly selected tab, without sliding on its first placement (`transition-[top,left,width,height] duration-200 ease-out`, `data-[activation-direction=none]:transition-none`)
- **AND** the panel of the selected tab is announced as a tab panel, named by its tab (`role="tabpanel"`, `aria-labelledby`), with rounded corners and a ring in the text tone on keyboard focus (`rounded-md outline-none focus-visible:ring-[3px] focus-visible:ring-(--tabs-color-text)/30`)
- **AND** the root, the list, the marker, the tabs and the panel carry the orientation (`data-orientation`) and the direction of the last change (`data-activation-direction`)

### Requirement: Items

The tabs MUST render one tab and one panel for each of their `items`, in order, with the item's `icon`, `label` and `trailingIcon` in the tab and its `content` in the panel, and no node for the ones it does not have. An item with `disabled` MUST be faded and impossible to select, without affecting the others.

#### Scenario: with items without label

- **WHEN** the items have no `label`
- **THEN** there is no label node, and the tab takes its name from the `aria-label` given to it

#### Scenario: with items icon

- **WHEN** the items have an `icon`
- **THEN** each icon shows before the label, filling a square leading box that does not shrink (`inline-flex shrink-0 items-center justify-center`, `size-full`)
- **AND** it is hidden from screen readers (`aria-hidden="true"`)

#### Scenario: with items trailingIcon

- **WHEN** the items have a `trailingIcon`
- **THEN** each trailing icon shows after the label, filling a square trailing box like the leading one
- **AND** it is hidden from screen readers (`aria-hidden="true"`)

#### Scenario: with items disabled

- **WHEN** an item has `disabled`
- **THEN** that tab is faded, with a not-allowed cursor, and marked as disabled (`data-disabled:opacity-50 data-disabled:cursor-not-allowed`, `data-disabled`, `aria-disabled="true"`)
- **AND** the other tabs are not

#### Scenario: with items empty

- **WHEN** `items` is empty or not given
- **THEN** the list renders without tabs, there is no panel, and the marker is not shown

### Requirement: Orientation

The tabs MUST lay themselves out after `orientation`: `horizontal`, the tabs in a row above the panel, or `vertical`, in a column beside it, horizontal by default. An unknown orientation MUST fall back to horizontal.

#### Scenario: with orientation horizontal

- **WHEN** `orientation` is `horizontal` or not given
- **THEN** the root is a column with a small gap (`flex-col gap-2`), and the list is a full-width row with its tabs centered (`w-full items-center`)
- **AND** each tab centers its content (`justify-center`), and the panel is full width (`w-full`)
- **AND** everything is marked as horizontal (`data-orientation="horizontal"`)

#### Scenario: with orientation vertical

- **WHEN** `orientation` is `vertical`
- **THEN** the root is a row aligned to the top, with a wider gap (`items-start gap-4`), and the list is a column (`flex-col`)
- **AND** each tab starts its content at the start (`justify-start`), and the panel takes the rest of the row (`min-w-0 flex-1`)
- **AND** everything is marked as vertical (`data-orientation="vertical"`)

#### Scenario: with orientation unknown

- **WHEN** `orientation` is not an orientation, like `diagonal`
- **THEN** it looks like horizontal

### Requirement: Content

The tabs MUST render the panels while `content` is true, the default, and only the tab list when it is false.

#### Scenario: without content

- **WHEN** `content` is false
- **THEN** there is no panel, and the tabs control none (no `aria-controls`)

### Requirement: KeepMounted

The tabs MUST render only the panel of the selected tab, unless `keepMounted` is true, false by default: then every panel MUST stay in the page, hidden while its tab is not selected, keeping its state.

#### Scenario: with keepMounted

- **WHEN** `keepMounted` is true
- **THEN** every panel renders, and those of the tabs that are not selected are hidden (`hidden`)

### Requirement: HiddenUntilFound

When `hiddenUntilFound` is true, the tabs MUST keep every panel in the page, as with `keepMounted`, and the hidden ones MUST stay findable with the browser's find in page, which selects their tab.

#### Scenario: with hiddenUntilFound

- **WHEN** `hiddenUntilFound` is true
- **THEN** every panel renders, and those of the tabs that are not selected are hidden until found (`hidden="until-found"`)

### Requirement: Variant

The tabs MUST draw their list, tabs and marker after `variant`: `pill`, the selected tab filled inside a muted track, or `link`, the selected tab underlined, pill by default. An unknown variant MUST fall back to pill.

#### Scenario: with variant pill

- **WHEN** `variant` is `pill` or not given
- **THEN** the list is a padded muted track whose corners follow the tabs' (`bg-muted p-1`, `rounded-[min(calc(--theme(--radius-md)*9999),calc(--theme(--radius-md)+var(--spacing)))]`)
- **AND** in a row, the tabs share its width (`flex-1`)
- **AND** the marker is a rounded box with a light shadow, as large as the selected tab (`top-(--active-tab-top) left-(--active-tab-left) h-(--active-tab-height) w-(--active-tab-width) rounded-md shadow-xs`)
- **AND** the selected tab is in the color's foreground (`data-selected:text-(--tabs-color-foreground)`)

#### Scenario: with variant link

- **WHEN** `variant` is `link`
- **THEN** the list has no background or padding, and a border along its bottom (`border-border border-b`)
- **AND** the tabs keep the width of their content (`shrink-0`)
- **AND** the marker is a thin line on that border, as wide as the selected tab (`-bottom-px left-(--active-tab-left) h-0.5 w-(--active-tab-width)`)
- **AND** the selected tab is in the text tone (`data-selected:text-(--tabs-color-text)`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like pill

#### Scenario: with variant link and orientation vertical

- **WHEN** `variant` is `link` and `orientation` is `vertical`
- **THEN** the list has its border along its start instead (`border-s`)
- **AND** the marker is a thin line on that border, as tall as the selected tab (`top-(--active-tab-top) -start-px h-(--active-tab-height) w-0.5`)

### Requirement: Color

The tabs MUST take their color, used for the marker, the selected tab and focus, from the token named by `color`, primary by default, and set it on their root as `--tabs-color` (the fill `--<color>`), `--tabs-color-foreground` (`--<color>-foreground`) and `--tabs-color-text` (`--<color>-text`). A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** `--tabs-color`, `--tabs-color-foreground` and `--tabs-color-text` are `--primary`, `--primary-foreground` and `--primary-text`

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

The tabs MUST set the height, padding, text and gap of every tab, and the size of its leading and trailing boxes, after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. Link tabs MUST be taller than pill tabs, which sit inside the track's padding. An unknown size MUST fall back to md.

#### Scenario: with size xs

- **WHEN** `size` is `xs`
- **THEN** the tabs are the smallest, with extra small text (`h-5 gap-1 px-2 text-xs`), and their icons the smallest (`size-3`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`
- **THEN** the tabs are small, with small text (`h-6 gap-1.5 px-2.5 text-sm`), and their icons small (`size-4`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given
- **THEN** the tabs are medium, with base text (`h-7 gap-2 px-3 text-base`), and their icons medium (`size-5`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`
- **THEN** the tabs are large, with large text (`h-8 gap-2 px-4 text-lg`), and their icons large (`size-6`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`
- **THEN** the tabs are the largest, with extra large text (`h-9 gap-2 px-5 text-xl`), and their icons the largest (`size-7`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`
- **THEN** it looks like md

#### Scenario: with size xs and variant link

- **WHEN** `size` is `xs` and `variant` is `link`
- **THEN** the tabs are `h-7`

#### Scenario: with size sm and variant link

- **WHEN** `size` is `sm` and `variant` is `link`
- **THEN** the tabs are `h-8`

#### Scenario: with size md and variant link

- **WHEN** `size` is `md` and `variant` is `link`
- **THEN** the tabs are `h-9`

#### Scenario: with size lg and variant link

- **WHEN** `size` is `lg` and `variant` is `link`
- **THEN** the tabs are `h-10`

#### Scenario: with size xl and variant link

- **WHEN** `size` is `xl` and `variant` is `link`
- **THEN** the tabs are `h-11`

### Requirement: Slots

The `leading`, `label` and `trailing` slots MUST render in each tab in place of the item's `icon`, `label` and `trailingIcon`, and their node MUST render when either the slot or the item's value is given. The `content` slot MUST render in each panel in place of the item's `content`, and the `<slot>-content` slot MUST render in place of it in the panel of the item whose `slot` is `<slot>`; an item whose `slot` has no such slot MUST use the `content` slot.

#### Scenario: with leading slot

- **WHEN** the leading slot is given, with or without the item's `icon`
- **THEN** its content shows in each tab's leading box, in place of the icon

#### Scenario: with label slot

- **WHEN** the label slot is given, with or without the item's `label`
- **THEN** its content shows in each tab's label, in place of its text

#### Scenario: with trailing slot

- **WHEN** the trailing slot is given, with or without the item's `trailingIcon`
- **THEN** its content shows in each tab's trailing box, in place of the trailing icon

#### Scenario: with content slot

- **WHEN** the content slot is given
- **THEN** its content shows in each panel, in place of the item's `content`

#### Scenario: with item slot content slot

- **WHEN** an item's `slot` is `account` and the `account-content` slot is given, with the content slot
- **THEN** the `account-content` slot shows in that item's panel, in place of the content slot

#### Scenario: with item slot without its slot

- **WHEN** an item's `slot` is `account` and only the content slot is given
- **THEN** the content slot shows in that item's panel

### Requirement: Model

The tabs MUST take `modelValue`, the `value` of the selected item, as their v-model, or start from `defaultValue` without one, or from the first enabled tab without either. With `null`, or a value no item has, no tab MUST be selected and no panel shown. They MUST emit `update:modelValue` with the new value each time the selected tab changes from inside.

#### Scenario: with defaultValue

- **WHEN** `defaultValue` is `password`, without `modelValue`
- **THEN** the Password tab is selected (`aria-selected="true"`) and its panel shows

#### Scenario: with modelValue null

- **WHEN** `modelValue` is `null`
- **THEN** no tab is selected, there is no panel, and the marker is not shown
- **AND** the first tab keeps the tab stop (`tabindex="0"`)

#### Scenario: selecting a tab updates the model

- **WHEN** the user presses a tab that is not selected
- **THEN** it emits `update:modelValue` with that tab's value

#### Scenario: follows the model

- **WHEN** `modelValue` is set and the user presses another tab, without the parent changing it
- **THEN** the tab of `modelValue` stays selected
- **AND** when the parent changes `modelValue`, the tab with that value is selected, or none with `null`

### Requirement: Events

The tabs MUST emit `valueChange` before each change, with the new value and its details: why it changes, `reason`, the `event` behind it, and `cancel`, which stops the change. The `reason` MUST be `item-press`, `list-navigation`, `find-in-page`, `item-removed` or `imperative`.

#### Scenario: a tab is pressed

- **WHEN** the user presses a tab that is not selected
- **THEN** it emits `valueChange` once, with that tab's value and the `reason` `item-press`

#### Scenario: a canceled change

- **WHEN** the listener of `valueChange` calls `cancel` of its details
- **THEN** the selected tab does not change, and it does not emit `update:modelValue`

### Requirement: Slot props

Every slot MUST receive the state of its item: its `item`, its `index`, whether it is `selected`, and whether it is `disabled`.

#### Scenario: state of each tab

- **WHEN** a slot renders in tabs whose first tab is selected and whose second is disabled
- **THEN** it receives `selected` true and `disabled` false for the first, and the opposite for the second

### Requirement: Expose

The tabs MUST expose `getValue`, `setValue`, `select` and `focus`. `setValue` MUST select the tab with that value, or none with `null`, and `select` the tab with that value; both MUST take an optional cause, a `reason`, `imperative` by default, and the `event` behind it, never select a disabled tab, and return false when the change is canceled.

#### Scenario: expose reads and sets the value

- **WHEN** `setValue` is called with another tab's value and a `reason`, then `select` with a third one
- **THEN** both return true, `getValue` returns the last value, its tab is selected, and it emits `valueChange` with the given `reason` and then `imperative`

#### Scenario: expose focuses it

- **WHEN** `focus` is called
- **THEN** focus is on the selected tab, or on the tab that holds the tab stop

### Requirement: Keyboard

The tab list MUST be a single tab stop, on the selected tab, or on the first enabled one when none is selected. The arrow keys of its orientation, Left and Right in a row and Up and Down in a column, MUST move focus to the next or previous tab, following the direction of the text, including disabled tabs, and wrap at the ends unless `loop` is false; Home and End MUST move to the first and last. After `activation`, `automatic` by default, focusing a tab with them MUST select it, or, with `manual`, only Enter or Space MUST select the focused tab. An unknown activation MUST fall back to automatic. From the tab list, Tab MUST move into the selected panel, which is a tab stop when it holds nothing focusable.

#### Scenario: arrow keys select the next tab

- **WHEN** focus is on the selected tab and the user presses the right arrow
- **THEN** the next tab is focused and selected

#### Scenario: arrow keys with an unknown activation

- **WHEN** `activation` is not an activation, like `hover`, and the user presses the right arrow on a tab
- **THEN** the next tab is focused and selected, as with `automatic`

#### Scenario: arrow keys with manual activation

- **WHEN** `activation` is `manual` and the user presses the right arrow on the selected tab
- **THEN** the next tab is focused, and the selected tab does not change
- **AND** pressing Enter then selects it

#### Scenario: arrow keys wrap

- **WHEN** focus is on the last tab and the user presses the right arrow
- **THEN** focus moves to the first tab

#### Scenario: arrow keys stop at the ends

- **WHEN** `loop` is false, focus is on the last tab and the user presses the right arrow
- **THEN** focus stays on the last tab
