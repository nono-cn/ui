import { Button, ButtonGroup, buttonGroupSizes } from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'

const buttons = {
  default: () =>
    ['Copy', 'Paste', 'Cut'].map((label) => (
      <Button label={label} variant="outline" color="neutral" />
    )),
}

export default defineShowcases(ButtonGroup, [
  // Default
  ['default', { slots: buttons }],
  // Size
  ...buttonGroupSizes.map((size): Showcase => [
    `with size ${size}`,
    { props: { size }, slots: buttons },
  ]),
  ['with size unknown', { props: { size: 'xxl' }, slots: buttons }],
  [
    'with size and buttons with their own size',
    {
      props: { size: 'lg' },
      slots: {
        default: () =>
          (['xs', 'xl'] as const).map((size) => (
            <Button label={size} size={size} variant="outline" color="neutral" />
          )),
      },
    },
  ],
  // Orientation
  ['with orientation vertical', { props: { orientation: 'vertical' }, slots: buttons }],
  ['with orientation unknown', { props: { orientation: 'diagonal' }, slots: buttons }],
])
