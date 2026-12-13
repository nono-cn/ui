import { Status, statusSizes, themeColors, type StatusSize } from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'

const dot = () => (
  <span
    style={{
      display: 'inline-block',
      width: '0.5em',
      height: '0.5em',
      borderRadius: '50%',
      background: 'white',
    }}
  />
)

const sizeExpected: Record<StatusSize, string[]> = {
  xs: ['6px dot (size-1.5)'],
  sm: ['8px dot (size-2)'],
  md: ['10px dot (size-2.5)'],
  lg: ['12px dot (size-3)'],
  xl: ['14px dot (size-3.5)'],
}

export default defineShowcases(Status, [
  // Default
  [
    'default',
    {},
    [
      'round dot (rounded-full)',
      'neutral color',
      'md size',
      'decorative, hidden from screen readers (aria-hidden="true")',
      'no ping and no icon',
    ],
  ],
  // Color
  ...themeColors.map((color): Showcase => [
    `with color ${color}`,
    { props: { color } },
    [`dot in ${color} (--${color})`],
  ]),
  [
    'with color custom token',
    { props: { color: 'custom' } },
    [
      'dot in your own token (--custom, --custom-foreground, --custom-text)',
      'neutral where the token is not defined',
    ],
  ],
  ['with color not a token', { props: { color: '#db2777' } }, ['falls back to neutral']],
  // Size
  ...statusSizes.map((size): Showcase => [
    `with size ${size}`,
    { props: { size } },
    sizeExpected[size],
  ]),
  ['with size unknown', { props: { size: 'xxl' } }, ['falls back to md']],
  // Pulse
  [
    'with pulse',
    { props: { pulse: true } },
    ['ping ring behind the dot, in its color (animate-ping, opacity-75)'],
  ],
  // Icon
  [
    'with icon',
    { props: { icon: 'check', size: 'xl' } },
    [
      'icon inside the dot, at 80% of its size (size-4/5)',
      'in the foreground color (--status-color-foreground)',
    ],
  ],
  // Slots
  [
    'with default slot',
    { props: { size: 'xl' }, slots: { default: dot } },
    ['slot content inside the dot'],
  ],
  [
    'with default slot (icon prop is ignored)',
    { props: { icon: 'check', size: 'xl' }, slots: { default: dot } },
    ['slot content inside the dot'],
  ],
])
