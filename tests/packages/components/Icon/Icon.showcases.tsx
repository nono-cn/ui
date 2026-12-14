import { Icon, iconSizes, themeColors } from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'

const name = 'check'

export default defineShowcases(Icon, [
  // Default
  ['default', { props: { name } }],
  // Name
  ['with name unknown', { props: { name: 'unknown' } }],
  // Size
  ...iconSizes.map((size): Showcase => [`with size ${size}`, { props: { name, size } }]),
  ['with size unknown', { props: { name, size: 'xxl' } }],
  // Color
  ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { name, color } }]),
  ['with color custom token', { props: { name, color: 'custom' } }],
  ['with color not a token', { props: { name, color: '#db2777' } }],
  ['with color blank', { props: { name, color: '  ' } }],
  // Stroke
  ['with stroke 1.5', { props: { name, stroke: 1.5 } }],
  ['with stroke numeric string', { props: { name, stroke: '3' } }],
  ['with stroke 0', { props: { name, stroke: 0 } }],
  ['with stroke negative', { props: { name, stroke: -1 } }],
  ['with stroke not a number', { props: { name, stroke: 'thick' } }],
])
