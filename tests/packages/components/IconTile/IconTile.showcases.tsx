import {
  IconTile,
  iconTileSizes,
  iconTileVariantNames,
  themeColors,
  type IconTileSize,
  type IconTileVariant,
} from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'
import { slotDot } from '@test/shared/slots'

const icon = 'heart'

const variantExpected: Record<IconTileVariant, string[]> = {
  solid: [
    'no visible border',
    'filled with the color (bg-(--icon-tile-color))',
    'icon in the foreground color (--icon-tile-color-foreground)',
  ],
  outline: [
    'border in the color at 40% (border-(--icon-tile-color-text)/40)',
    'no background',
    'icon in the color (--icon-tile-color-text)',
  ],
  soft: [
    'no visible border',
    'background in the color at 10% (bg-(--icon-tile-color)/10)',
    'icon in the color (--icon-tile-color-text)',
  ],
  subtle: [
    'border in the color at 20% (border-(--icon-tile-color-text)/20)',
    'background in the color at 10% (bg-(--icon-tile-color)/10)',
    'icon in the color (--icon-tile-color-text)',
  ],
  frame: [
    'border (border-border) and muted background (bg-muted/50)',
    'an inner card-colored tile, inset from the edge, with its own border and light shadow (after:bg-card after:shadow-xs)',
    'icon in the text color, not the color',
  ],
  elevated: [
    'thick border in the page background (border-2 border-background), thin in dark mode',
    'drop shadow (shadow-[0_1px_3px_0_rgb(0_0_0/0.14)])',
    'with neutral: muted background (bg-muted) and dark icon (text-accent-foreground)',
  ],
}

const sizeExpected: Record<IconTileSize, string[]> = {
  xs: ['24px tile (size-6)', '14px icon'],
  sm: ['32px tile (size-8)', '16px icon'],
  md: ['40px tile (size-10)', '18px icon'],
  lg: ['48px tile (size-12)', '22px icon'],
  xl: ['56px tile (size-14)', '28px icon'],
}

export default defineShowcases(IconTile, [
  // Default
  [
    'default',
    { props: { icon } },
    [
      'icon centered in a square tile with rounded corners (rounded-md)',
      'outline variant',
      'neutral color',
      'md size',
      'the icon takes the tile size, whatever its own size (size-(--icon-tile-icon-size))',
    ],
  ],
  // Icon
  ['with icon none', {}, ['empty tile']],
  // Variant
  ...iconTileVariantNames.map((variant): Showcase => [
    `with variant ${variant}`,
    { props: { icon, variant } },
    variantExpected[variant],
  ]),
  ['with variant unknown', { props: { icon, variant: 'ghost' } }, ['falls back to outline']],
  // Color
  ...themeColors.map((color): Showcase => [
    `with color ${color}`,
    { props: { icon, color } },
    [`tile in ${color} (--${color})`],
  ]),
  [
    'with color custom token',
    { props: { icon, color: 'custom' } },
    [
      'tile in your own token (--custom, --custom-foreground, --custom-text)',
      'neutral where the token is not defined',
    ],
  ],
  ['with color not a token', { props: { icon, color: '#db2777' } }, ['falls back to neutral']],
  [
    'with color primary and variant elevated',
    { props: { icon, variant: 'elevated', color: 'primary' } },
    [
      'filled with the color (bg-(--icon-tile-color))',
      'icon in the foreground color (--icon-tile-color-foreground)',
    ],
  ],
  [
    'with color blank and variant elevated',
    { props: { icon, variant: 'elevated', color: '  ' } },
    ['falls back to neutral: muted background (bg-muted)'],
  ],
  [
    'with color not a token and variant elevated',
    { props: { icon, variant: 'elevated', color: '#db2777' } },
    ['falls back to neutral: muted background (bg-muted)'],
  ],
  // Size
  ...iconTileSizes.map((size): Showcase => [
    `with size ${size}`,
    { props: { icon, size } },
    sizeExpected[size],
  ]),
  ['with size unknown', { props: { icon, size: 'xxl' } }, ['falls back to md']],
  // Slots
  [
    'with default slot (icon prop is ignored)',
    { props: { icon }, slots: { default: slotDot('default') } },
    ['slot content in place of the icon'],
  ],
  [
    'with default slot',
    { slots: { default: slotDot('default') } },
    ['slot content in place of the icon'],
  ],
])
