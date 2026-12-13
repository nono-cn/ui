import { Icon, iconSizes, themeColors, type IconSize } from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'

const name = 'check'

const sizeExpected: Record<IconSize, string[]> = {
  xs: ['12px (size-3)'],
  sm: ['16px (size-4)'],
  md: ['20px (size-5)'],
  lg: ['24px (size-6)'],
  xl: ['28px (size-7)'],
}

export default defineShowcases(Icon, [
  // Default
  [
    'default',
    { props: { name } },
    [
      'the check drawing in a 24 by 24 box (viewBox="0 0 24 24")',
      'outlined, not filled (fill="none")',
      'takes the color of the text around it (stroke="currentColor")',
      'md size',
      '2px stroke with round ends (stroke-width="2")',
      'decorative, hidden from screen readers (aria-hidden="true")',
    ],
  ],
  // Name
  ['with name unknown', { props: { name: 'unknown' } }, ['empty icon, nothing drawn']],
  // Size
  ...iconSizes.map((size): Showcase => [
    `with size ${size}`,
    { props: { name, size } },
    sizeExpected[size],
  ]),
  ['with size unknown', { props: { name, size: 'xxl' } }, ['falls back to md']],
  // Color
  ...themeColors.map((color): Showcase => [
    `with color ${color}`,
    { props: { name, color } },
    [`icon in ${color} instead of the text color (--${color})`],
  ]),
  [
    'with color custom token',
    { props: { name, color: 'custom' } },
    [
      'icon in your own token (--custom, --custom-foreground, --custom-text)',
      'primary where the token is not defined',
    ],
  ],
  [
    'with color not a token',
    { props: { name, color: '#db2777' } },
    ['takes the text color, like the default'],
  ],
  [
    'with color blank',
    { props: { name, color: '  ' } },
    ['takes the text color, like the default'],
  ],
  // Stroke
  ['with stroke 1.5', { props: { name, stroke: 1.5 } }, ['thinner stroke (stroke-width="1.5")']],
  [
    'with stroke numeric string',
    { props: { name, stroke: '3' } },
    ['read as a number: thicker stroke (stroke-width="3")'],
  ],
  ['with stroke 0', { props: { name, stroke: 0 } }, ['falls back to 2']],
  ['with stroke negative', { props: { name, stroke: -1 } }, ['falls back to 2']],
  ['with stroke not a number', { props: { name, stroke: 'thick' } }, ['falls back to 2']],
])
