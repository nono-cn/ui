import { Kbd, kbdSizes, kbdVariantNames, themeColors } from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'

export default defineShowcases(Kbd, [
  // Default
  ['default', { props: { shortcut: 'k' } }],
  // Shortcut
  ['with shortcut mod+k', { props: { shortcut: 'mod+k' } }],
  ['with shortcut none', {}],
  ['with shortcut empty', { props: { shortcut: '' } }],
  // Variant
  ...kbdVariantNames.map((variant): Showcase => [
    `with variant ${variant}`,
    { props: { shortcut: 'k', variant } },
  ]),
  ['with variant unknown', { props: { shortcut: 'k', variant: 'ghost' } }],
  // Color
  ...themeColors.map((color): Showcase => [
    `with color ${color}`,
    { props: { shortcut: 'k', color } },
  ]),
  ['with color custom token', { props: { shortcut: 'k', color: 'custom' } }],
  ['with color not a token', { props: { shortcut: 'k', color: '#db2777' } }],
  // Size
  ...kbdSizes.map((size): Showcase => [`with size ${size}`, { props: { shortcut: 'k', size } }]),
  ['with size unknown', { props: { shortcut: 'k', size: 'xxl' } }],
  // Slots
  ['with default slot', { slots: { default: () => 'Fn' } }],
  [
    'with default slot (shortcut prop is ignored)',
    { props: { shortcut: 'k' }, slots: { default: () => 'Fn' } },
  ],
])
