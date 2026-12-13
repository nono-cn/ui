import {
  Chip,
  chipPositions,
  chipSizes,
  themeColors,
  type ChipPosition,
  type ChipSize,
} from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'
import { slot, slotDot } from '@test/shared/slots'

const content = { default: slot('', 'rounded-full', 's') }

const dotPx: Record<ChipSize, number> = {
  '3xs': 4,
  '2xs': 5,
  xs: 6,
  sm: 7,
  md: 8,
  lg: 9,
  xl: 10,
  '2xl': 11,
  '3xl': 12,
}

const sizeExpected: Record<ChipSize, string[]> = Object.fromEntries(
  chipSizes.map((size) => [size, [`${dotPx[size]}px dot (--chip-dot-size)`]]),
) as Record<ChipSize, string[]>

const sizeTextExpected: Record<ChipSize, string[]> = {
  '3xs': ['12px tall badge', '8px text (text-[0.5rem])'],
  '2xs': ['13px tall badge', '8px text (text-[0.5rem])'],
  xs: ['14px tall badge', '9px text (text-[0.5625rem])'],
  sm: ['15px tall badge', '9px text (text-[0.5625rem])'],
  md: ['16px tall badge', '10px text (text-[0.625rem])'],
  lg: ['17px tall badge', '10px text (text-[0.625rem])'],
  xl: ['18px tall badge', '11px text (text-[0.6875rem])'],
  '2xl': ['19px tall badge', '11px text (text-[0.6875rem])'],
  '3xl': ['20px tall badge', '12px text (text-xs)'],
}

const positionExpected: Record<ChipPosition, string[]> = {
  'top-right': ['dot on the top-right corner, half outside the content'],
  'bottom-right': ['dot on the bottom-right corner, half outside the content'],
  'top-left': ['dot on the top-left corner, half outside the content'],
  'bottom-left': ['dot on the bottom-left corner, half outside the content'],
}

export default defineShowcases(Chip, [
  // Default
  [
    'default',
    { slots: content },
    [
      'the content with a round dot over it (rounded-full)',
      'primary color',
      'md size',
      'top-right position',
      'ring in the page background around the dot, to stand out from the content (ring-2 ring-background)',
    ],
  ],
  // Text
  [
    'with text',
    { props: { text: '99+' }, slots: content },
    [
      'the dot grows into a badge with the text',
      'text in the foreground color (--chip-color-foreground), medium weight, on one line',
      'grows outwards, away from the content',
    ],
  ],
  ['with text zero', { props: { text: 0 }, slots: content }, ['badge with 0: zero is a value']],
  ['with text empty', { props: { text: '' }, slots: content }, ['plain dot, like the default']],
  // Color
  ...themeColors.map((color): Showcase => [
    `with color ${color}`,
    { props: { color }, slots: content },
    [`dot in ${color} (--${color})`],
  ]),
  [
    'with color custom token',
    { props: { color: 'custom' }, slots: content },
    [
      'dot in your own token (--custom, --custom-foreground, --custom-text)',
      'primary where the token is not defined',
    ],
  ],
  [
    'with color not a token',
    { props: { color: '#db2777' }, slots: content },
    ['falls back to primary'],
  ],
  // Size
  ...chipSizes.map((size): Showcase => [
    `with size ${size}`,
    { props: { size }, slots: content },
    sizeExpected[size],
  ]),
  ['with size unknown', { props: { size: 'xxl' }, slots: content }, ['falls back to md']],
  ...chipSizes.map((size): Showcase => [
    `with size ${size} and text`,
    { props: { size, text: 3 }, slots: content },
    sizeTextExpected[size],
  ]),
  // Position
  ...chipPositions.map((position): Showcase => [
    `with position ${position}`,
    { props: { position }, slots: content },
    positionExpected[position],
  ]),
  [
    'with position unknown',
    { props: { position: 'center' }, slots: content },
    ['falls back to top-right'],
  ],
  // Show
  [
    'with show false',
    { props: { show: false }, slots: content },
    ['passed to anatomy', 'only the content, no dot'],
  ],
  // Inset
  ...chipPositions.map((position): Showcase => [
    `with inset and position ${position}`,
    { props: { position, inset: true }, slots: content },
    [`dot inside the ${position} corner of the content`],
  ]),
  // Slots
  ['without default slot', {}, ['only the dot, no content node']],
  [
    'with indicator slot (text prop is ignored)',
    { props: { text: '99+' }, slots: { ...content, indicator: slotDot('!') } },
    ['badge with the slot content'],
  ],
  [
    'with indicator slot',
    { slots: { ...content, indicator: slotDot('!') } },
    ['badge with the slot content'],
  ],
])
