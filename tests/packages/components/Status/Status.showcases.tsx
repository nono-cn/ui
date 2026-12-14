import { Status, statusSizes, themeColors } from '@nono/ui'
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

export default defineShowcases(Status, [
  // Default
  ['default', {}],
  // Color
  ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { color } }]),
  ['with color custom token', { props: { color: 'custom' } }],
  ['with color not a token', { props: { color: '#db2777' } }],
  // Size
  ...statusSizes.map((size): Showcase => [`with size ${size}`, { props: { size } }]),
  ['with size unknown', { props: { size: 'xxl' } }],
  // Pulse
  ['with pulse', { props: { pulse: true } }],
  // Icon
  ['with icon', { props: { icon: 'check', size: 'xl' } }],
  // Slots
  ['with default slot', { props: { size: 'xl' }, slots: { default: dot } }],
  [
    'with default slot (icon prop is ignored)',
    { props: { icon: 'check', size: 'xl' }, slots: { default: dot } },
  ],
])
