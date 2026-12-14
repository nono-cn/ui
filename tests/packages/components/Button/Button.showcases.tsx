import { Button, buttonSizes, buttonVariantNames, themeColors } from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'
import { slot, slotDot } from '@test/shared/slots'

const label = 'Button'
const icon = 'heart'
const trailingIcon = 'chevronDown'

export default defineShowcases(Button, [
  // Default
  ['default', { props: { label } }],
  // Variant
  ...buttonVariantNames.map((variant): Showcase => [
    `with variant ${variant}`,
    { props: { label, icon, trailingIcon, variant } },
  ]),
  ['with variant unknown', { props: { label, variant: 'ghost' } }],
  // Color
  ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { label, color } }]),
  ['with color custom token', { props: { label, color: 'custom' } }],
  ['with color not a token', { props: { label, color: '#db2777' } }],
  // Size
  ...buttonSizes.map((size): Showcase => [
    `with size ${size}`,
    { props: { label, icon, trailingIcon, size } },
  ]),
  ['with size unknown', { props: { label, icon, trailingIcon, size: 'xxl' } }],
  // Icon
  ['with icon', { props: { label, icon } }],
  ['with icon only', { props: { icon } }],
  // TrailingIcon
  ['with trailingIcon', { props: { label, trailingIcon } }],
  ['with trailingIcon only', { props: { trailingIcon } }],
  // Square
  ['with square', { props: { label: 'A', square: true } }],
  ['with square false and icon only', { props: { icon, square: false } }],
  // Block
  ['with block', { props: { label, block: true } }],
  // Disabled
  ['with disabled', { props: { label, disabled: true } }],
  ['with focusableWhenDisabled', { props: { label, disabled: true, focusableWhenDisabled: true } }],
  // Type
  ['with type submit', { props: { label, type: 'submit' } }],
  // Pending
  ['with pending', { props: { label, pending: true } }],
  ['with pending and icon', { props: { label, icon, pending: true } }],
  // Slots
  [
    'with default slot (label prop is ignored)',
    { props: { label }, slots: { default: slot('default') } },
  ],
  ['with default slot', { slots: { default: slot('default') } }],
  [
    'with leading slot (icon prop is ignored)',
    { props: { label, icon }, slots: { leading: slotDot('leading') } },
  ],
  ['with leading slot', { props: { label }, slots: { leading: slotDot('leading') } }],
  [
    'with trailing slot (trailingIcon prop is ignored)',
    { props: { label, trailingIcon }, slots: { trailing: slotDot('trailing') } },
  ],
  ['with trailing slot', { props: { label }, slots: { trailing: slotDot('trailing') } }],
  [
    'with loading slot',
    { props: { label, icon, pending: true }, slots: { loading: slotDot('loading') } },
  ],
])
