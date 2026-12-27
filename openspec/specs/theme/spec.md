# Theme

## Purpose

The tokens every component reads its sizes, type and colors from, their default values, and which Tailwind utilities follow each of them. Component specs write their look as utilities; this spec says what those utilities come to.

## Requirements

### Requirement: Font size

`--font-size` MUST set the root font size, as a unitless px value, 16 by default. It MUST apply as a percentage of 16 on the root, so the reader's browser font size still scales it. Every size in rem MUST follow it.

#### Scenario: default font size

- **WHEN** the theme renders with its defaults in a browser at its default font size
- **THEN** 1rem is 16px

#### Scenario: a larger font size

- **WHEN** `--font-size` is 20
- **THEN** 1rem is 20px, and every rem size grows by 25%

#### Scenario: the reader's font size

- **WHEN** the reader sets the browser font size to 20px and `--font-size` is 16
- **THEN** 1rem is 20px

### Requirement: Spacing

`--spacing` MUST be the spacing unit, 0.25rem by default, 4px at the default font size.

#### Scenario: default spacing

- **WHEN** the theme renders with its defaults
- **THEN** `--spacing` is 4px

### Requirement: Radius

`--radius` MUST be the corner radius, 0.5rem by default, 8px at the default font size. A component MUST read the `--radius` nearest to it, so one set on an element applies to everything inside.

#### Scenario: default radius

- **WHEN** the theme renders with its defaults
- **THEN** `--radius` is 8px

### Requirement: Typography

The theme MUST set the fonts, letter spacing, line height and weights:

- `--font-body`, the font of all text, Geist by default, or the system font where Geist is not loaded (`'Geist', system-ui`): the package does not load it; `--font-heading` and `--font-code` follow it by default.
- `--letter-spacing`, applied on the root, 0em by default.
- `--line-height`, applied on the root, 1.5 by default.
- `--heading-transform`, the text transform of headings, none by default.
- `--weight-normal` 400, `--weight-medium` 500, `--weight-semibold` 700 and `--weight-bold` 800 by default.

#### Scenario: default typography

- **WHEN** the theme renders with its defaults
- **THEN** text is in Geist, or in the system font where Geist is not loaded, with a 1.5 line height and no extra letter spacing

### Requirement: Color scheme

`data-color-scheme` MUST choose the scheme of the element and everything inside: `light`, `dark` or `system`, which follows the reader's preference. Without it, the root MUST follow the reader's preference. A nested `data-color-scheme` MUST resolve its colors with its own scheme.

#### Scenario: dark scheme

- **WHEN** the root has `data-color-scheme="dark"`
- **THEN** every color token resolves to its dark value

#### Scenario: nested scheme

- **WHEN** an element inside a dark root has `data-color-scheme="light"`
- **THEN** the color tokens inside it resolve to their light values

### Requirement: Neutral palette

`--neutral-50` to `--neutral-950` MUST be the gray scale the surface colors come from, a pure gray by default. `data-neutral` on the root MUST swap it for `slate`, `gray`, `zinc` or `stone`.

#### Scenario: a tinted neutral

- **WHEN** the root has `data-neutral="slate"`
- **THEN** the neutral scale and every surface color derived from it are slate

### Requirement: Surface colors

The theme MUST define the colors of the page and its surfaces, each in a light and a dark value from the neutral scale:

- `--background` and `--foreground`, the page and its text.
- `--card` and `--card-foreground`, `--popover` and `--popover-foreground`, raised surfaces and their text.
- `--muted` and `--muted-foreground`, quiet surfaces and secondary text.
- `--accent` and `--accent-foreground`, the highlight of a hovered or selected item.
- `--overlay`, the veil behind a modal, white at 70% in light and black at 70% in dark.
- `--border`, `--input` and `--ring`, the borders, the borders of fields and the focus ring.

#### Scenario: light page

- **WHEN** the scheme is light
- **THEN** `--background` is the 50 of the neutral scale and `--foreground` its 950

#### Scenario: dark page

- **WHEN** the scheme is dark
- **THEN** `--background` is the 950 of the neutral scale and `--foreground` its 50

### Requirement: Palette colors

The theme MUST define the colors `primary`, `info`, `success`, `warning` and `error`, each as three tokens: the fill `--<color>`, the foreground `--<color>-foreground` for text over the fill, and the text tone `--<color>-text` for text, borders and rings on the page. Setting only the fill MUST be enough: the foreground MUST turn light on a fill darker than lightness 0.6 and dark otherwise, and the text tone MUST be the fill darkened in light and lightened in dark, readable on the background, the card and the fill at 10% and 20% (WCAG AA). `neutral` MUST be the foreground as fill, the background as its foreground and the foreground as its text tone.

#### Scenario: a palette color changed in the theme

- **WHEN** `--primary` is set to a light yellow
- **THEN** `--primary-foreground` is dark, and `--primary-text` is a darker yellow in light and stays light in dark

#### Scenario: neutral

- **WHEN** the scheme is light
- **THEN** `--neutral` is near black and `--neutral-foreground` near white

### Requirement: Custom colors

A component's `color` MUST accept the name of any token, the palette's or the user's own. A custom color MUST need only its fill, `--<color>`: its foreground and text tone MUST be derived from it the same way as the palette's when the theme does not define them.

#### Scenario: a custom color with only its fill

- **WHEN** the theme defines `--brand` and a component has `color` `brand`
- **THEN** it uses `--brand`, with a foreground and text tone derived from it

### Requirement: Utilities

The Tailwind utilities a component uses MUST follow the theme tokens:

- Spacing and sizing (`p-*`, `m-*`, `gap-*`, `space-*`, `inset-*`, `translate-*`, `size-*`, `w-*`, `h-*`, `min-*`, `max-*`): N × `--spacing`. `-` in front makes it negative.
- Radius: `rounded-xs` 0.25, `rounded-sm` 0.5, `rounded-md` 0.75, `rounded-lg` 1, `rounded-xl` 1.5, `rounded-2xl` 2, `rounded-3xl` 3 and `rounded-4xl` 4 × `--radius`; `rounded-full` fully round.
- Text size: `text-xs` 0.75, `text-sm` 0.875, `text-base` 1, `text-lg` 1.125 and `text-xl` 1.25 × `--font-size`, each with `--line-height`.
- Weight: `font-normal`, `font-medium`, `font-semibold` and `font-bold`: `--weight-normal`, `--weight-medium`, `--weight-semibold` and `--weight-bold`.
- Fonts: `font-sans` `--font-body`, `font-mono` `--font-code`.
- Colors: `bg-*`, `text-*`, `border-*` and `ring-*` with a surface or palette color name (`bg-primary`, `text-muted-foreground`) use its token; with a token in parentheses (`text-(--alert-color-text)`) they use that token. `/N` mixes the color at N% (`bg-primary/10`).

Every other utility MUST be a fixed value no token follows, such as `border` (1px), `tracking-tight` (-0.025em), `leading-relaxed` (1.625), `opacity-*` and `duration-*`.

#### Scenario: spacing follows the token

- **WHEN** `--spacing` is 0.3rem
- **THEN** `p-4` is 1.2rem, and `-my-1.5` is -0.45rem

#### Scenario: radius follows the nearest token

- **WHEN** a container sets `--radius` to 0
- **THEN** `rounded-lg`, `rounded-sm` and `rounded-full` inside it are square

#### Scenario: text size follows the font size

- **WHEN** `--font-size` is 20
- **THEN** `text-sm` is 17.5px, with a line height of `--line-height`

#### Scenario: weight follows the token

- **WHEN** `--weight-medium` is 600
- **THEN** `font-medium` is 600

#### Scenario: color follows the token

- **WHEN** `--primary` changes
- **THEN** `bg-primary` and `bg-primary/10` follow it

#### Scenario: a fixed utility ignores the theme

- **WHEN** `--spacing` or `--font-size` changes
- **THEN** `border` stays 1px and `tracking-tight` stays -0.025em
