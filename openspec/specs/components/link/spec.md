# Link

## Purpose

A link that goes to a route of the app or to a URL, as inline text or with the look of a button, with optional icons on either side.

## Requirements

### Requirement: Common

Every link MUST render as an `a` that lays out its icons and label in a row, in medium weight text, drawing no outline of its own.

#### Scenario: every link

- **WHEN** the link renders, whatever its props
- **THEN** it is an `a` that lays out its content in a row, centered across it (`inline-flex items-center`)
- **AND** its text is medium weight (`font-medium`)
- **AND** it draws no focus outline of its own (`outline-none`)

### Requirement: Label

The link MUST render `label` between its leading and trailing boxes. An empty or missing `label` MUST render no label.

#### Scenario: with label

- **WHEN** `label` is `Docs`
- **THEN** the label shows Docs, in a `span` with no classes of its own
- **AND** there is no leading or trailing box

#### Scenario: with label empty

- **WHEN** `label` is empty or not given
- **THEN** there is no label, and the link is empty

### Requirement: To

Without a router, the link MUST use a `to` that is a string as its `href`, and a `to` that is a route location MUST leave it without an `href`. How `to` goes through a router is in `Navigation`.

#### Scenario: with to

- **WHEN** `to` is `/docs`, without a router
- **THEN** it links to it (`href="/docs"`)

#### Scenario: with to object

- **WHEN** `to` is a route location, like `{ name: 'docs' }`, without a router
- **THEN** it has no `href`

### Requirement: Href

The link MUST use `href` as its `href`, over `to`.

#### Scenario: with href

- **WHEN** `href` is `https://ui-sdk.dev`
- **THEN** it links to it (`href="https://ui-sdk.dev"`)

#### Scenario: with href and to

- **WHEN** `href` is `https://ui-sdk.dev` and `to` is `/docs`
- **THEN** it links to `https://ui-sdk.dev`, not to `/docs`

### Requirement: Disabled

When `disabled` is true, the link MUST leave the tab order, be announced as disabled and look faded with a not-allowed cursor, keeping its `href`. That it does not navigate is in `Navigation`.

#### Scenario: with disabled

- **WHEN** `disabled` is true
- **THEN** it leaves the tab order and is announced as disabled, marked so (`tabindex="-1"`, `aria-disabled="true"`, `data-disabled`)
- **AND** it keeps its `href`
- **AND** it is faded, with a not-allowed cursor (`data-disabled:opacity-50 data-disabled:cursor-not-allowed`)

### Requirement: Variant

Without `variant`, the link MUST be inline text in the text tone of its color, with no height or padding, underlined on hover and keyboard focus. With `variant`, `solid`, `outline`, `plain`, `subtle`, `soft` or `link`, it MUST take the look of a button of that variant: its box, border, background, text and hover and press colors. Every variant but `link` MUST NOT be underlined. An unknown variant MUST fall back to `link`.

#### Scenario: without variant

- **WHEN** `variant` is not given
- **THEN** it is inline text, with a small gap and slightly rounded corners for its focus ring (`gap-1 rounded-xs`)
- **AND** its text is in the text tone, not underlined (`text-(--link-color-text) no-underline underline-offset-4`)
- **AND** it is underlined on hover and on keyboard focus, and keyboard focus shows a ring in the text tone at 30% (`interactive:hover:underline focus-visible:underline focus-visible:ring-[3px] focus-visible:ring-(--link-color-text)/30`)
- **AND** its color and ring change smoothly (`transition-[color,box-shadow]`)

#### Scenario: with variant solid

- **WHEN** `variant` is `solid`
- **THEN** it is a box as wide as its content that does not shrink, with a border and rounded corners, its content centered (`inline-flex shrink-0 rounded-md border justify-center`)
- **AND** its text is on one line, not selectable and not underlined, with a pointer cursor (`whitespace-nowrap select-none no-underline cursor-pointer`)
- **AND** its colors change smoothly (`transition-[color,background-color,border-color,box-shadow,opacity]`)
- **AND** keyboard focus shows a border and a ring in the text tone (`focus-visible:border-(--button-color-text) focus-visible:ring-[3px] focus-visible:ring-(--button-color-text)/30`)
- **AND** it has no visible border, and is filled with the color, with its text in the color's foreground (`border-transparent bg-(--button-color) text-(--button-color-foreground)`)
- **AND** its fill is at 90% on hover and at 80% on press (`interactive:hover:bg-(--button-color)/90 interactive:active:bg-(--button-color)/80`)

#### Scenario: with variant outline

- **WHEN** `variant` is `outline`
- **THEN** it has the box of variant solid
- **AND** it has a border in the text tone at 40%, no background, and its text in the text tone (`border-(--button-color-text)/40 bg-transparent text-(--button-color-text)`)
- **AND** its background is the color at 10% on hover, and at 20% on press with its border at 60% (`interactive:hover:bg-(--button-color)/10 interactive:active:bg-(--button-color)/20 interactive:active:border-(--button-color-text)/60`)

#### Scenario: with variant plain

- **WHEN** `variant` is `plain`
- **THEN** it has the box of variant solid
- **AND** it has no visible border, no background, and its text in the text tone (`border-transparent bg-transparent text-(--button-color-text)`)
- **AND** its background is the color at 10% on hover and at 20% on press (`interactive:hover:bg-(--button-color)/10 interactive:active:bg-(--button-color)/20`)

#### Scenario: with variant subtle

- **WHEN** `variant` is `subtle`
- **THEN** it has the box of variant solid
- **AND** it has a border in the text tone at 20%, its background is the color at 10%, and its text in the text tone (`border-(--button-color-text)/20 bg-(--button-color)/10 text-(--button-color-text)`)
- **AND** its background is the color at 15% on hover and at 25% on press (`interactive:hover:bg-(--button-color)/15 interactive:active:bg-(--button-color)/25`)

#### Scenario: with variant soft

- **WHEN** `variant` is `soft`
- **THEN** it has the box of variant solid
- **AND** it has no visible border, its background is the color at 10%, and its text in the text tone (`border-transparent bg-(--button-color)/10 text-(--button-color-text)`)
- **AND** its background is the color at 20% on hover and at 30% on press (`interactive:hover:bg-(--button-color)/20 interactive:active:bg-(--button-color)/30`)

#### Scenario: with variant link

- **WHEN** `variant` is `link`
- **THEN** it has the box of variant solid, but underlined
- **AND** it has no visible border, no background, and its text in the text tone, underlined (`border-transparent bg-transparent text-(--button-color-text) underline underline-offset-4`)
- **AND** it loses the underline on hover (`interactive:hover:no-underline`)

#### Scenario: with variant unknown

- **WHEN** `variant` is not a variant, like `ghost`
- **THEN** it looks like variant link

### Requirement: Color

The link MUST take its color from the token named by `color`, primary by default, and set it on its root as `--link-color` (the fill `--<color>`), `--link-color-foreground` (`--<color>-foreground`) and `--link-color-text` (`--<color>-text`). With `variant`, it MUST set them as `--button-color`, `--button-color-foreground` and `--button-color-text` instead. A token the theme does not define MUST fall back to primary for the fill, with its foreground and text tone derived from it; a value that is not a token name, like a CSS color, MUST fall back to primary.

#### Scenario: with color primary

- **WHEN** `color` is `primary` or not given
- **THEN** `--link-color`, `--link-color-foreground` and `--link-color-text` are `--primary`, `--primary-foreground` and `--primary-text`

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

#### Scenario: with color error and variant solid

- **WHEN** `color` is `error` and `variant` is `solid`
- **THEN** `--button-color`, `--button-color-foreground` and `--button-color-text` are `--error`, `--error-foreground` and `--error-text`
- **AND** it sets no `--link-color` variables

### Requirement: Size

With `variant`, the link MUST set its height, text size, gap and side padding, and the box of its icons, after `size`: `xs`, `sm`, `md`, `lg` or `xl`, md by default. Its side padding MUST be smaller when it has a leading or trailing box, and a square link MUST be as wide as it is tall. An unknown size MUST fall back to md. Without `variant`, `size` MUST have no effect: the link takes the font size around it.

#### Scenario: with size xs

- **WHEN** `size` is `xs`, with a variant
- **THEN** it is the shortest, with extra small text and the tightest gap (`h-7 gap-1 text-xs`)
- **AND** its side padding is the tightest, tighter with a leading or trailing box (`px-2.5 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-2`)
- **AND** its icon boxes are the smallest (`size-3`)

#### Scenario: with size sm

- **WHEN** `size` is `sm`, with a variant
- **THEN** it is short, with small text and a small gap (`h-8 gap-1.5 text-sm`)
- **AND** its side padding is small, tighter with a leading or trailing box (`px-3 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-2.5`)
- **AND** its icon boxes are small (`size-4`)

#### Scenario: with size md

- **WHEN** `size` is `md` or not given, with a variant
- **THEN** it has a medium height, base text and gap (`h-9 gap-2 text-base`)
- **AND** its side padding is medium, tighter with a leading or trailing box (`px-4 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-3`)
- **AND** its icon boxes are medium (`size-5`)

#### Scenario: with size lg

- **WHEN** `size` is `lg`, with a variant
- **THEN** it is tall, with large text and the base gap (`h-10 gap-2 text-lg`)
- **AND** its side padding is large, tighter with a leading or trailing box (`px-6 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-4`)
- **AND** its icon boxes are large (`size-6`)

#### Scenario: with size xl

- **WHEN** `size` is `xl`, with a variant
- **THEN** it is the tallest, with extra large text and the base gap (`h-11 gap-2 text-xl`)
- **AND** its side padding is the widest, tighter with a leading or trailing box (`px-7 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-5`)
- **AND** its icon boxes are the largest (`size-7`)

#### Scenario: with size unknown

- **WHEN** `size` is not a size, like `xxl`, with a variant
- **THEN** it looks like md

#### Scenario: with size xl without variant

- **WHEN** `size` is `xl`, without a variant
- **THEN** it looks like a link without variant, with no height, padding or text size of its own

#### Scenario: with size xs and square

- **WHEN** `size` is `xs`, with a variant, and the link is square
- **THEN** it is as wide as it is tall (`w-7`)

#### Scenario: with size sm and square

- **WHEN** `size` is `sm`, with a variant, and the link is square
- **THEN** it is as wide as it is tall (`w-8`)

#### Scenario: with size md and square

- **WHEN** `size` is `md`, with a variant, and the link is square
- **THEN** it is as wide as it is tall (`w-9`)

#### Scenario: with size lg and square

- **WHEN** `size` is `lg`, with a variant, and the link is square
- **THEN** it is as wide as it is tall (`w-10`)

#### Scenario: with size xl and square

- **WHEN** `size` is `xl`, with a variant, and the link is square
- **THEN** it is as wide as it is tall (`w-11`)

### Requirement: Icon

The link MUST render `icon` before the label, in a box that it fills: 1em square without `variant`, so it follows the font size, and of its size with `variant`. Without `icon` or the leading slot, there MUST be no leading box. With `variant`, a link with an icon and no label MUST be square unless `square` is false.

#### Scenario: with icon

- **WHEN** `icon` is `heart`, without a variant
- **THEN** the heart icon shows before the label, in a centered `span` 1em square that does not shrink (`inline-flex size-[1em] shrink-0 items-center justify-center`), filling it (`size-full`)

#### Scenario: with icon only

- **WHEN** `icon` is `heart`, without a label, with a variant
- **THEN** the link is square, as wide as it is tall and with no padding (`p-0 w-9`)

### Requirement: TrailingIcon

The link MUST render `trailingIcon` after the label, in a box that it fills: 1em square without `variant`, and of its size with `variant`. Without `trailingIcon` or the trailing slot, there MUST be no trailing box. With `variant`, a link with a trailing icon and no label MUST be square unless `square` is false.

#### Scenario: with trailingIcon

- **WHEN** `trailingIcon` is `chevronRight`, without a variant
- **THEN** the chevron icon shows after the label, in a centered `span` 1em square that does not shrink (`inline-flex size-[1em] shrink-0 items-center justify-center`), filling it (`size-full`)

#### Scenario: with trailingIcon only

- **WHEN** `trailingIcon` is `chevronRight`, without a label, with a variant
- **THEN** the link is square, as wide as it is tall and with no padding (`p-0 w-9`)

### Requirement: Block

With `variant`, when `block` is true, the link MUST fill the width of its container. Without `variant`, `block` MUST have no effect.

#### Scenario: with block

- **WHEN** `block` is true, with a variant
- **THEN** it is full width (`w-full`)

#### Scenario: with block without variant

- **WHEN** `block` is true, without a variant
- **THEN** it looks like a link without variant, as wide as its content

### Requirement: Square

With `variant`, when `square` is true, the link MUST be as wide as it is tall, with no padding, whatever it holds. When `square` is false, it MUST keep the side padding of its size. Without `square`, it MUST be square only when it has a leading or trailing box and no label.

#### Scenario: with square

- **WHEN** `square` is true, with the label `A` and a variant
- **THEN** it has no padding (`p-0`), and is as wide as it is tall (`w-9`)

#### Scenario: without square

- **WHEN** `square` is false, with `icon`, no label and a variant
- **THEN** it keeps the side padding of its size (`px-4 has-[>[data-ui$=-leading],>[data-ui$=-trailing]]:px-3`)

### Requirement: Slots

The `default`, `leading` and `trailing` slots MUST render in place of the label, the icon and the trailing icon, and their node MUST render when either the slot or the prop is given.

#### Scenario: with default slot

- **WHEN** the default slot is given, with or without `label`
- **THEN** the slot content shows in the label, in place of its text

#### Scenario: with leading slot

- **WHEN** the leading slot is given, with or without `icon`
- **THEN** the slot content shows in the leading box, in place of the icon

#### Scenario: with trailing slot

- **WHEN** the trailing slot is given, with or without `trailingIcon`
- **THEN** the slot content shows in the trailing box, in place of the trailing icon

### Requirement: Navigation

When the app has a router (vue-router), a link with `to` MUST navigate through it on click instead of loading the page, take its `href` from the route `to` resolves to, and replace the current history entry when `replace` is true. It MUST be marked active (`data-active`) while its route matches the current one, or only while it matches exactly when `exact` is true. It MUST skip the router, and behave as a plain link, when it has `href`, when `external` is true, or when `to` is a string that starts with a protocol or `//`. A disabled link MUST NOT navigate, through the router or the browser.

#### Scenario: a click navigates through the router

- **WHEN** the user clicks a link whose `to` is `/docs`, in an app with a router
- **THEN** the router goes to `/docs`, and the browser does not load the page

#### Scenario: a route location takes its href from the router

- **WHEN** `to` is a route location, like `{ name: 'docs-link' }`, in an app with a router
- **THEN** its `href` is the path the router resolves it to, `/docs/link`

#### Scenario: replace replaces the history entry

- **WHEN** the user clicks a link with `replace` true, in an app with a router
- **THEN** the router replaces the current entry instead of adding one

#### Scenario: a matching route marks it active

- **WHEN** the current route is `/docs/link`, a child of `/docs`, and `to` is `/docs`
- **THEN** it is marked active (`data-active`)

#### Scenario: exact marks it active only on an exact match

- **WHEN** `exact` is true, `to` is `/docs` and the current route is `/docs/link`
- **THEN** it is not marked active, until the current route is `/docs`

#### Scenario: href skips the router

- **WHEN** the user clicks a link with `href` `/elsewhere` and `to` `/docs`, in an app with a router
- **THEN** it links to `/elsewhere`, and the browser follows it without the router

#### Scenario: external skips the router

- **WHEN** the user clicks a link with `external` true and `to` `/docs`, in an app with a router
- **THEN** the browser follows it without the router

#### Scenario: a URL skips the router

- **WHEN** `to` starts with a protocol or `//`, like `https://ui-sdk.dev`, `mailto:hello@ui-sdk.dev` or `//ui-sdk.dev`, in an app with a router
- **THEN** it links to it, and the browser follows it without the router

#### Scenario: a disabled link does not navigate

- **WHEN** the user clicks a disabled link
- **THEN** neither the router nor the browser navigates
