import { Chip, chipPositions, chipSizes, themeColors } from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'
import { slot, slotDot } from '@test/shared/slots'

const content = { default: slot('', 'rounded-full', 's') }

export default defineShowcases(Chip, [
  // Default
  ['default', { slots: content }],
  // Text
  ['with text', { props: { text: '99+' }, slots: content }],
  ['with text zero', { props: { text: 0 }, slots: content }],
  ['with text empty', { props: { text: '' }, slots: content }],
  // Color
  ...themeColors.map((color): Showcase => [
    `with color ${color}`,
    { props: { color }, slots: content },
  ]),
  ['with color custom token', { props: { color: 'custom' }, slots: content }],
  ['with color not a token', { props: { color: '#db2777' }, slots: content }],
  // Size
  ...chipSizes.map((size): Showcase => [`with size ${size}`, { props: { size }, slots: content }]),
  ['with size unknown', { props: { size: 'xxl' }, slots: content }],
  ...chipSizes.map((size): Showcase => [
    `with size ${size} and text`,
    { props: { size, text: 3 }, slots: content },
  ]),
  // Position
  ...chipPositions.map((position): Showcase => [
    `with position ${position}`,
    { props: { position }, slots: content },
  ]),
  ['with position unknown', { props: { position: 'center' }, slots: content }],
  // Show
  ['with show false', { props: { show: false }, slots: content }],
  // Inset
  ...chipPositions.map((position): Showcase => [
    `with inset and position ${position}`,
    { props: { position, inset: true }, slots: content },
  ]),
  // Slots
  ['without default slot', {}],
  [
    'with indicator slot (text prop is ignored)',
    { props: { text: '99+' }, slots: { ...content, indicator: slotDot('!') } },
  ],
  ['with indicator slot', { slots: { ...content, indicator: slotDot('!') } }],
])
