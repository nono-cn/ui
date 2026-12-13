import {
  Kbd,
  kbdSizes,
  kbdVariantNames,
  themeColors,
  type KbdSize,
  type KbdVariant,
} from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'

const variantExpected: Record<KbdVariant, string[]> = {
  solid: [
    'no visible border',
    'filled with the color (bg-(--kbd-color))',
    'text in the foreground color (--kbd-color-foreground)',
  ],
  outline: [
    'border in the color at 40% (border-(--kbd-color-text)/40)',
    'no background',
    'text in the color (--kbd-color-text)',
  ],
  soft: [
    'no visible border',
    'background in the color at 10% (bg-(--kbd-color)/10)',
    'text in the color (--kbd-color-text)',
  ],
  subtle: [
    'border in the color at 20% (border-(--kbd-color-text)/20)',
    'background in the color at 10% (bg-(--kbd-color)/10)',
    'text in the color (--kbd-color-text)',
  ],
}

const sizeExpected: Record<KbdSize, string[]> = {
  sm: ['16px tall (h-4)', '10px text (text-[10px])'],
  md: ['20px tall (h-5)', '11px text (text-[11px])'],
  lg: ['24px tall (h-6)', '12px text (text-xs)'],
}

export default defineShowcases(Kbd, [
  // Default
  [
    'default',
    { props: { shortcut: 'k' } },
    [
      'shows K, uppercase and monospace (uppercase, font-mono)',
      'rounded corners (rounded-md)',
      'text isolated so it reads left to right on right-to-left pages (U+2066…U+2069)',
      'subtle variant',
      'neutral color',
      'md size',
    ],
  ],
  // Shortcut
  [
    'with shortcut mod+k',
    { props: { shortcut: 'mod+k' } },
    ['mod shows as the platform modifier: Ctrl+K in the test browser'],
  ],
  ['with shortcut none', {}, ['empty key, no text']],
  ['with shortcut empty', { props: { shortcut: '' } }, ['empty key, no text']],
  // Variant
  ...kbdVariantNames.map((variant): Showcase => [
    `with variant ${variant}`,
    { props: { shortcut: 'k', variant } },
    variantExpected[variant],
  ]),
  [
    'with variant unknown',
    { props: { shortcut: 'k', variant: 'ghost' } },
    ['falls back to subtle'],
  ],
  // Color
  ...themeColors.map((color): Showcase => [
    `with color ${color}`,
    { props: { shortcut: 'k', color } },
    [`key in ${color} (--${color})`],
  ]),
  [
    'with color custom token',
    { props: { shortcut: 'k', color: 'custom' } },
    [
      'key in your own token (--custom, --custom-foreground, --custom-text)',
      'neutral where the token is not defined',
    ],
  ],
  [
    'with color not a token',
    { props: { shortcut: 'k', color: '#db2777' } },
    ['falls back to neutral'],
  ],
  // Size
  ...kbdSizes.map((size): Showcase => [
    `with size ${size}`,
    { props: { shortcut: 'k', size } },
    sizeExpected[size],
  ]),
  ['with size unknown', { props: { shortcut: 'k', size: 'xxl' } }, ['falls back to md']],
  // Slots
  [
    'with default slot',
    { slots: { default: () => 'Fn' } },
    ['slot content in place of the shortcut text'],
  ],
  [
    'with default slot (shortcut prop is ignored)',
    { props: { shortcut: 'k' }, slots: { default: () => 'Fn' } },
    ['slot content in place of the shortcut text'],
  ],
])
