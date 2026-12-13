import { Button, ButtonGroup, buttonGroupSizes, type ButtonGroupSize } from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'

const buttons = {
  default: () =>
    ['Copy', 'Paste', 'Cut'].map((label) => (
      <Button label={label} variant="outline" color="neutral" />
    )),
}

const sizeExpected: Record<ButtonGroupSize, string[]> = {
  xs: ['xs buttons, 28px tall (h-7)'],
  sm: ['sm buttons, 32px tall (h-8)'],
  md: ['md buttons, 36px tall (h-9)'],
  lg: ['lg buttons, 40px tall (h-10)'],
  xl: ['xl buttons, 44px tall (h-11)'],
}

export default defineShowcases(ButtonGroup, [
  // Default
  [
    'default',
    { slots: buttons },
    [
      'grouped (role="group")',
      'buttons in a row (inline-flex), borders overlapping (-space-x-px)',
      'only the outer corners rounded (*:not-first:rounded-s-none, *:not-last:rounded-e-none)',
      'marked horizontal (data-orientation="horizontal")',
      'focused button above its neighbors (*:focus-visible:z-1)',
      'md buttons',
    ],
  ],
  // Size
  ...buttonGroupSizes.map((size): Showcase => [
    `with size ${size}`,
    { props: { size }, slots: buttons },
    sizeExpected[size],
  ]),
  ['with size unknown', { props: { size: 'xxl' }, slots: buttons }, ['falls back to md']],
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
    ['buttons ignore their own size and follow the group: lg (h-10)'],
  ],
  // Orientation
  [
    'with orientation vertical',
    { props: { orientation: 'vertical' }, slots: buttons },
    [
      'buttons in a column (flex-col), borders overlapping (-space-y-px)',
      'only the outer corners rounded (*:not-first:rounded-t-none, *:not-last:rounded-b-none)',
      'marked vertical (data-orientation="vertical")',
    ],
  ],
  [
    'with orientation unknown',
    { props: { orientation: 'diagonal' }, slots: buttons },
    ['falls back to horizontal'],
  ],
])
