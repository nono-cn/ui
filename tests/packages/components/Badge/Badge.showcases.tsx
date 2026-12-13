import {
  Badge,
  badgeSizes,
  badgeVariantNames,
  themeColors,
  type BadgeSize,
  type BadgeVariant,
} from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'
import { slot, slotDot } from '@test/shared/slots'

const label = 'Badge'
const icon = 'heart'
const trailingIcon = 'chevronDown'

const variantExpected: Record<BadgeVariant, string[]> = {
  solid: [
    'no visible border',
    'filled with the color (bg-(--badge-color))',
    'text in the foreground color (--badge-color-foreground)',
  ],
  outline: [
    'border in the color at 40% (border-(--badge-color-text)/40)',
    'no background',
    'text in the color (--badge-color-text)',
  ],
  plain: ['no visible border', 'no background', 'text in the color (--badge-color-text)'],
  subtle: [
    'border in the color at 20% (border-(--badge-color-text)/20)',
    'background in the color at 10% (bg-(--badge-color)/10)',
    'text in the color (--badge-color-text)',
  ],
  soft: [
    'no visible border',
    'background in the color at 10% (bg-(--badge-color)/10)',
    'text in the color (--badge-color-text)',
  ],
}

const sizeExpected: Record<BadgeSize, string[]> = {
  xs: [
    '12px text (text-xs)',
    '2px side padding (px-0.5)',
    '2px gap (gap-0.5)',
    '12px icon areas (size-3)',
  ],
  sm: [
    '14px text (text-sm)',
    '2px side padding (px-0.5)',
    '2px gap (gap-0.5)',
    '16px icon areas (size-4)',
  ],
  md: [
    '16px text (text-base)',
    '4px side padding (px-1)',
    '4px gap (gap-1)',
    '20px icon areas (size-5)',
  ],
  lg: [
    '18px text (text-lg)',
    '8px side padding (px-2)',
    '6px gap (gap-1.5)',
    '24px icon areas (size-6)',
  ],
  xl: [
    '20px text (text-xl)',
    '10px side padding (px-2.5)',
    '8px gap (gap-2)',
    '28px icon areas (size-7)',
  ],
}

export default defineShowcases(Badge, [
  // Default
  [
    'default',
    { props: { label } },
    [
      'the label alone, no icons',
      'medium weight on one line (font-medium, whitespace-nowrap)',
      'rounded corners (rounded-md)',
      'solid variant',
      'primary color',
      'md size',
    ],
  ],
  // Label
  ['with label none', {}, ['empty badge, no label node']],
  // Variant
  ...badgeVariantNames.map((variant): Showcase => [
    `with variant ${variant}`,
    { props: { label, variant } },
    variantExpected[variant],
  ]),
  ['with variant unknown', { props: { label, variant: 'ghost' } }, ['falls back to solid']],
  // Color
  ...themeColors.map((color): Showcase => [
    `with color ${color}`,
    { props: { label, color } },
    [`badge in ${color} (--${color})`],
  ]),
  [
    'with color custom token',
    { props: { label, color: 'custom' } },
    [
      'badge in your own token (--custom, --custom-foreground, --custom-text)',
      'primary where the token is not defined',
    ],
  ],
  ['with color not a token', { props: { label, color: '#db2777' } }, ['falls back to primary']],
  // Size
  ...badgeSizes.map((size): Showcase => [
    `with size ${size}`,
    { props: { label, icon, trailingIcon, size } },
    sizeExpected[size],
  ]),
  [
    'with size unknown',
    { props: { label, icon, trailingIcon, size: 'xxl' } },
    ['falls back to md'],
  ],
  // Icon
  [
    'with icon',
    { props: { label, icon } },
    ['icon before the label, filling its area (size-full)'],
  ],
  // TrailingIcon
  [
    'with trailingIcon',
    { props: { label, trailingIcon } },
    ['icon after the label, filling its area (size-full)'],
  ],
  // Slots
  [
    'with default slot (label prop is ignored)',
    { props: { label }, slots: { default: slot('default') } },
    ['slot content in place of the label text'],
  ],
  [
    'with default slot',
    { slots: { default: slot('default') } },
    ['slot content in place of the label text'],
  ],
  [
    'with leading slot (icon prop is ignored)',
    { props: { label, icon }, slots: { leading: slotDot('leading') } },
    ['slot content in place of the icon'],
  ],
  [
    'with leading slot',
    { props: { label }, slots: { leading: slotDot('leading') } },
    ['slot content in place of the icon'],
  ],
  [
    'with trailing slot (trailingIcon prop is ignored)',
    { props: { label, trailingIcon }, slots: { trailing: slotDot('trailing') } },
    ['slot content in place of the trailing icon'],
  ],
  [
    'with trailing slot',
    { props: { label }, slots: { trailing: slotDot('trailing') } },
    ['slot content in place of the trailing icon'],
  ],
])
