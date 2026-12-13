import {
  Button,
  buttonSizes,
  buttonVariantNames,
  themeColors,
  type ButtonSize,
  type ButtonVariant,
} from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'
import { slot, slotDot } from '@test/shared/slots'

const label = 'Button'
const icon = 'heart'
const trailingIcon = 'chevronDown'

const variantExpected: Record<ButtonVariant, string[]> = {
  solid: [
    'no visible border',
    'filled with the color (bg-(--button-color))',
    'text in the foreground color (--button-color-foreground)',
    'hover: background in the color at 90% (hover:bg-(--button-color)/90)',
    'press: background in the color at 80% (active:bg-(--button-color)/80)',
  ],
  outline: [
    'border in the color at 40% (border-(--button-color-text)/40)',
    'no background',
    'text in the color (--button-color-text)',
    'hover: background in the color at 10% (hover:bg-(--button-color)/10)',
    'press: background in the color at 20% (active:bg-(--button-color)/20)',
    'press: border in the color at 60% (active:border-(--button-color-text)/60)',
  ],
  plain: [
    'no visible border',
    'no background',
    'text in the color (--button-color-text)',
    'hover: background in the color at 10% (hover:bg-(--button-color)/10)',
    'press: background in the color at 20% (active:bg-(--button-color)/20)',
  ],
  subtle: [
    'border in the color at 20% (border-(--button-color-text)/20)',
    'background in the color at 10% (bg-(--button-color)/10)',
    'text in the color (--button-color-text)',
    'hover: background in the color at 15% (hover:bg-(--button-color)/15)',
    'press: background in the color at 25% (active:bg-(--button-color)/25)',
  ],
  soft: [
    'no visible border',
    'background in the color at 10% (bg-(--button-color)/10)',
    'text in the color (--button-color-text)',
    'hover: background in the color at 20% (hover:bg-(--button-color)/20)',
    'press: background in the color at 30% (active:bg-(--button-color)/30)',
  ],
  link: [
    'no visible border',
    'no background',
    'text in the color (--button-color-text)',
    'underlined (underline)',
    'hover: no underline (hover:no-underline)',
  ],
}

const sizeExpected: Record<ButtonSize, string[]> = {
  xs: [
    '28px tall (h-7)',
    '12px text (text-xs)',
    '10px side padding (px-2.5), 8px with icons (px-2)',
    '4px gap (gap-1)',
    '12px icon areas (size-3)',
  ],
  sm: [
    '32px tall (h-8)',
    '14px text (text-sm)',
    '12px side padding (px-3), 10px with icons (px-2.5)',
    '6px gap (gap-1.5)',
    '16px icon areas (size-4)',
  ],
  md: [
    '36px tall (h-9)',
    '16px text (text-base)',
    '16px side padding (px-4), 12px with icons (px-3)',
    '8px gap (gap-2)',
    '20px icon areas (size-5)',
  ],
  lg: [
    '40px tall (h-10)',
    '18px text (text-lg)',
    '24px side padding (px-6), 16px with icons (px-4)',
    '8px gap (gap-2)',
    '24px icon areas (size-6)',
  ],
  xl: [
    '44px tall (h-11)',
    '20px text (text-xl)',
    '28px side padding (px-7), 20px with icons (px-5)',
    '8px gap (gap-2)',
    '28px icon areas (size-7)',
  ],
}

export default defineShowcases(Button, [
  // Default
  [
    'default',
    { props: { label } },
    [
      'native button (type="button")',
      'the label alone, no icon areas',
      'medium weight on one line (font-medium, whitespace-nowrap)',
      'rounded corners (rounded-md)',
      'focus: border in the color (focus-visible:border-(--button-color-text))',
      'focus: 3px ring in the color at 30% (focus-visible:ring-[3px], focus-visible:ring-(--button-color-text)/30)',
      'solid variant',
      'primary color',
      'md size',
    ],
  ],
  // Variant
  ...buttonVariantNames.map((variant): Showcase => [
    `with variant ${variant}`,
    { props: { label, icon, trailingIcon, variant } },
    variantExpected[variant],
  ]),
  ['with variant unknown', { props: { label, variant: 'ghost' } }, ['falls back to solid']],
  // Color
  ...themeColors.map((color): Showcase => [
    `with color ${color}`,
    { props: { label, color } },
    [`button in ${color} (--${color})`],
  ]),
  [
    'with color custom token',
    { props: { label, color: 'custom' } },
    [
      'button in your own token (--custom, --custom-foreground, --custom-text)',
      'primary where the token is not defined',
    ],
  ],
  ['with color not a token', { props: { label, color: '#db2777' } }, ['falls back to primary']],
  // Size
  ...buttonSizes.map((size): Showcase => [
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
  [
    'with icon only',
    { props: { icon } },
    ['no label node', 'square: as wide as it is tall, no padding (w-9, p-0)'],
  ],
  // TrailingIcon
  [
    'with trailingIcon',
    { props: { label, trailingIcon } },
    ['icon after the label, filling its area (size-full)'],
  ],
  [
    'with trailingIcon only',
    { props: { trailingIcon } },
    ['no label node', 'square: as wide as it is tall, no padding (w-9, p-0)'],
  ],
  // Square
  [
    'with square',
    { props: { label: 'A', square: true } },
    ['square with a label: as wide as it is tall, no padding (w-9, p-0)'],
  ],
  [
    'with square false and icon only',
    { props: { icon, square: false } },
    ['not square, side padding with icons (px-3)'],
  ],
  // Block
  ['with block', { props: { label, block: true } }, ['full width (w-full)']],
  // Disabled
  [
    'with disabled',
    { props: { label, disabled: true } },
    [
      'passed to ui-sdk',
      'native disabled (disabled, data-disabled)',
      'faded with a not-allowed cursor (data-disabled:opacity-50, data-disabled:cursor-not-allowed)',
    ],
  ],
  [
    'with focusableWhenDisabled',
    { props: { label, disabled: true, focusableWhenDisabled: true } },
    ['passed to ui-sdk', 'disabled but focusable (aria-disabled="true", no disabled)'],
  ],
  // Type
  [
    'with type submit',
    { props: { label, type: 'submit' } },
    ['passed to ui-sdk', 'submits its form (type="submit")'],
  ],
  // Pending
  [
    'with pending',
    { props: { label, pending: true } },
    [
      'spinning loading icon before the label (animate-spin)',
      'marked as busy (aria-busy="true", data-pending)',
      'disabled but focusable through ui-sdk (aria-disabled="true", data-disabled)',
      'faded with a wait cursor (data-pending:opacity-50, data-pending:cursor-wait)',
    ],
  ],
  [
    'with pending and icon',
    { props: { label, icon, pending: true } },
    ['loading icon in place of the icon'],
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
  [
    'with loading slot',
    { props: { label, icon, pending: true }, slots: { loading: slotDot('loading') } },
    ['slot content in place of the loading icon and the icon'],
  ],
])
