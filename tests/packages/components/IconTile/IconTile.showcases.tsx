import { IconTile, iconTileSizes, iconTileVariantNames, themeColors } from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'
import { slotDot } from '@test/shared/slots'

const icon = 'heart'

export default defineShowcases(IconTile, [
  // Default
  ['default', { props: { icon } }],
  // Icon
  ['with icon none', {}],
  // Variant
  ...iconTileVariantNames.map((variant): Showcase => [
    `with variant ${variant}`,
    { props: { icon, variant } },
  ]),
  ['with variant unknown', { props: { icon, variant: 'ghost' } }],
  // Color
  ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { icon, color } }]),
  ['with color custom token', { props: { icon, color: 'custom' } }],
  ['with color not a token', { props: { icon, color: '#db2777' } }],
  [
    'with color primary and variant elevated',
    { props: { icon, variant: 'elevated', color: 'primary' } },
  ],
  ['with color blank and variant elevated', { props: { icon, variant: 'elevated', color: '  ' } }],
  [
    'with color not a token and variant elevated',
    { props: { icon, variant: 'elevated', color: '#db2777' } },
  ],
  // Size
  ...iconTileSizes.map((size): Showcase => [`with size ${size}`, { props: { icon, size } }]),
  ['with size unknown', { props: { icon, size: 'xxl' } }],
  // Slots
  [
    'with default slot (icon prop is ignored)',
    { props: { icon }, slots: { default: slotDot('default') } },
  ],
  ['with default slot', { slots: { default: slotDot('default') } }],
])
