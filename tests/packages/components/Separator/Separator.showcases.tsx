import {
  Separator,
  separatorPositions,
  separatorSizes,
  separatorTypes,
  themeColors,
} from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'
import { slot } from '@test/shared/slots'

const vertical = { orientation: 'vertical' }

export default defineShowcases(Separator, [
  // Default
  ['default', {}],
  // Color
  ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { color } }]),
  ['with color custom token', { props: { color: 'custom' } }],
  ['with color not a token', { props: { color: '#db2777' } }],
  // Type
  ...separatorTypes.map((type): Showcase => [`with type ${type}`, { props: { type, size: 'md' } }]),
  ['with type unknown', { props: { type: 'double', size: 'md' } }],
  // Size
  ...separatorSizes.map((size): Showcase => [`with size ${size}`, { props: { size } }]),
  ['with size unknown', { props: { size: 'xxl' } }],
  // Orientation
  ['with orientation vertical', { props: vertical }],
  ...separatorSizes.map((size): Showcase => [
    `with orientation vertical and size ${size}`,
    { props: { ...vertical, size } },
  ]),
  ['with orientation unknown', { props: { orientation: 'diagonal' } }],
  // Decorative
  ['with decorative false', { props: { decorative: false } }],
  // Label
  ['with label', { props: { label: 'or' } }],
  ['with label empty', { props: { label: '' } }],
  // Position
  ...separatorPositions.map((position): Showcase => [
    `with position ${position}`,
    { props: { label: 'or', position } },
  ]),
  ['with position unknown', { props: { label: 'or', position: 'top' } }],
  // Slots
  ['with default slot', { slots: { default: slot('default') } }],
  [
    'with default slot (label prop is ignored)',
    { props: { label: 'or' }, slots: { default: slot('default') } },
  ],
])
