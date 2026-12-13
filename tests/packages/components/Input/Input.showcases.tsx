import type { VNodeChild } from 'vue'
import {
  FormField,
  Input,
  inputSizes,
  inputVariantNames,
  themeColors,
  type InputSize,
  type InputVariant,
} from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'
import { slotDot } from '@test/shared/slots'

const formField =
  (props: Record<string, unknown> = {}) =>
  (input: VNodeChild) => (
    <FormField
      label="Website"
      hint="Optional"
      description="Shown on your public profile."
      {...props}
    >
      {input}
    </FormField>
  )

const variantExpected: Record<InputVariant, string[]> = {
  outline: [
    'visible border (border-input)',
    'no background, tinted in dark mode (dark:bg-input/30)',
    'light shadow (shadow-xs)',
  ],
  soft: [
    'no visible border',
    'soft muted background (bg-muted/50), stronger on hover and focus (bg-muted)',
    'no shadow',
  ],
  subtle: ['visible border (border-input)', 'muted background (bg-muted)', 'no shadow'],
  plain: ['no visible border', 'no background', 'no shadow'],
}

const sizeExpected: Record<InputSize, string[]> = {
  xs: [
    '28px tall (h-7)',
    'extra small text (text-xs)',
    'icons and the clear x at 12px, like the text (size-3)',
  ],
  sm: [
    '32px tall (h-8)',
    'small text (text-sm)',
    'icons and the clear x at 14px, like the text (size-3.5)',
  ],
  md: [
    '36px tall (h-9)',
    'base text (text-base)',
    'icons and the clear x at 16px, like the text (size-4)',
  ],
  lg: [
    '40px tall (h-10)',
    'large text (text-lg)',
    'icons and the clear x at 18px, like the text (size-4.5)',
  ],
  xl: [
    '44px tall (h-11)',
    'extra large text (text-xl)',
    'icons and the clear x at 20px, like the text (size-5)',
  ],
}

export default defineShowcases(Input, [
  // Default
  [
    'default',
    {},
    [
      'just the field, no icons or clear button',
      'primary color',
      'outline variant',
      'md size',
      'focus border in the input color (--input-color-text)',
      'focus ring in the input color at 30% (--input-color-text/30)',
    ],
  ],
  // Value
  [
    'with modelValue',
    { props: { modelValue: 'Design systems' } },
    ['passed to ui-sdk', 'shows Design systems', 'marked as filled (data-filled)'],
  ],
  [
    'with defaultValue',
    { props: { defaultValue: 'Design systems' } },
    ['passed to ui-sdk', 'shows Design systems', 'marked as filled (data-filled)'],
  ],
  // Attrs
  [
    'with placeholder',
    { props: { placeholder: 'Search...' } },
    ['placeholder shows muted inside the input (placeholder)', 'reaches the input, not the group'],
  ],
  // Variant
  ...inputVariantNames.map((variant): Showcase => [
    `with variant ${variant}`,
    { props: { defaultValue: 'Design systems', variant } },
    variantExpected[variant],
  ]),
  [
    'with variant unknown',
    { props: { defaultValue: 'Design systems', variant: 'ghost' } },
    ['falls back to outline'],
  ],
  // Color
  ...themeColors.map((color): Showcase => [
    `with color ${color}`,
    { props: { defaultValue: 'Design systems', color } },
    [`input color is ${color} (--${color})`],
  ]),
  [
    'with color custom token',
    { props: { defaultValue: 'Design systems', color: 'custom' } },
    [
      'input color is your own token (--custom, --custom-foreground, --custom-text)',
      'primary where the token is not defined',
    ],
  ],
  [
    'with color not a token',
    { props: { defaultValue: 'Design systems', color: '#db2777' } },
    ['falls back to primary'],
  ],
  // Size
  ...inputSizes.map((size): Showcase => [
    `with size ${size}`,
    {
      props: {
        defaultValue: 'Design systems',
        icon: 'search',
        trailingIcon: 'chevronDown',
        clearable: true,
        size,
      },
    },
    sizeExpected[size],
  ]),
  [
    'with size unknown',
    {
      props: {
        defaultValue: 'Design systems',
        icon: 'search',
        trailingIcon: 'chevronDown',
        clearable: true,
        size: 'xxl',
      },
    },
    ['falls back to md'],
  ],
  // Clearable
  [
    'with clearable',
    { props: { defaultValue: 'Design systems', clearable: true } },
    [
      'clear button at the end with an x icon',
      'named Clear (aria-label="Clear")',
      'square, as tall as the input minus a 4px inset (h-full aspect-square)',
      'focus ring in the input color at 30%, inside the input border (--input-color-text/30)',
      'x darkens on hover (hover:text-foreground)',
      'text stops before the button',
    ],
  ],
  [
    'with clearable and trailingIcon',
    { props: { defaultValue: 'Design systems', clearable: true, trailingIcon: 'chevronDown' } },
    ['clear button before the trailing icon', 'text stops before both'],
  ],
  [
    'with clearable empty',
    { props: { clearable: true } },
    ['no clear button while there is no text'],
  ],
  [
    'with clearable empty and trailingIcon',
    { props: { clearable: true, trailingIcon: 'chevronDown' } },
    ['only the trailing icon, no clear button'],
  ],
  [
    'with clearable disabled',
    { props: { defaultValue: 'Design systems', clearable: true, disabled: true } },
    ['no clear button while disabled'],
  ],
  [
    'with clearable readOnly',
    { props: { defaultValue: 'Design systems', clearable: true, readOnly: true } },
    ['no clear button while read-only'],
  ],
  // Highlight
  [
    'with highlight',
    { props: { defaultValue: 'Design systems', highlight: true } },
    ['border in the input color, even without focus (border-(--input-color-text))'],
  ],
  [
    'with highlight and color error',
    { props: { defaultValue: 'Design systems', highlight: true, color: 'error' } },
    ['border in error, even without focus'],
  ],
  [
    'with highlight and variant plain',
    { props: { defaultValue: 'Design systems', highlight: true, variant: 'plain' } },
    ['border in the input color, even though plain has no visible border'],
  ],
  // Disabled
  [
    'with disabled',
    { props: { defaultValue: 'Design systems', disabled: true } },
    [
      'passed to ui-sdk',
      'not editable (disabled)',
      'marked as disabled on root and input (data-disabled)',
      'faded (opacity-50)',
      'not-allowed cursor (cursor-not-allowed)',
    ],
  ],
  // ReadOnly
  [
    'with readOnly',
    { props: { defaultValue: 'Design systems', readOnly: true } },
    [
      'passed to ui-sdk',
      'text selectable but not editable (readonly)',
      'marked as read-only on root and input (data-readonly)',
      'looks like an editable input: not faded',
    ],
  ],
  // Required
  [
    'with required',
    { props: { required: true } },
    [
      'passed to ui-sdk',
      'needs text before its form submits (required)',
      'marked as required (data-required)',
      'looks the same as an optional input',
    ],
  ],
  // Slots
  [
    'with leading slot (icon prop is ignored)',
    {
      props: { defaultValue: 'Design systems', icon: 'search' },
      slots: { leading: slotDot('leading') },
    },
    ['slot content at the start', 'text starts after it, however wide it is'],
  ],
  [
    'with leading slot',
    { props: { defaultValue: 'Design systems' }, slots: { leading: slotDot('leading') } },
    ['slot content at the start', 'text starts after it, however wide it is'],
  ],
  [
    'with trailing slot (trailingIcon prop is ignored)',
    {
      props: { defaultValue: 'Design systems', trailingIcon: 'chevronDown' },
      slots: { trailing: slotDot('trailing') },
    },
    ['slot content at the end', 'text ends before it, however wide it is'],
  ],
  [
    'with trailing slot',
    { props: { defaultValue: 'Design systems' }, slots: { trailing: slotDot('trailing') } },
    ['slot content at the end', 'text ends before it, however wide it is'],
  ],
  [
    'with clearIcon slot',
    {
      props: { defaultValue: 'Design systems', clearable: true },
      slots: { clearIcon: slotDot('clearIcon') },
    },
    [
      'slot content in the clear button, in place of the x',
      'the button keeps its name (aria-label="Clear")',
    ],
  ],
  // FormField
  [
    'in formField',
    { wrap: formField(), props: { defaultValue: 'nono.dev' } },
    [
      'label, hint and description around the input',
      'input named by the label and described by the description (aria-labelledby, aria-describedby)',
    ],
  ],
  [
    'in formField invalid',
    { wrap: formField({ error: 'Enter a valid URL.' }), props: { defaultValue: 'nono' } },
    [
      'error in place of the description',
      'shows as invalid (aria-invalid="true")',
      'error border instead of the input color (border-error)',
      'focus ring in error at 30% instead of the input color (ring-error/30)',
    ],
  ],
  [
    'in formField required',
    { wrap: formField({ required: true }) },
    ['input is required because the field is (required)'],
  ],
  [
    'in formField required with own required',
    { wrap: formField({ required: true }), props: { required: false } },
    ['own required wins: not required'],
  ],
  ['in formField size', { wrap: formField({ size: 'xl' }) }, ['follows the field: xl size (h-11)']],
  [
    'in formField size with own size',
    { wrap: formField({ size: 'lg' }), props: { size: 'sm' } },
    ['own size wins: sm size (h-8)'],
  ],
  [
    'in formField disabled',
    { wrap: formField({ disabled: true }), props: { defaultValue: 'nono.dev' } },
    ['follows the field: not editable and faded (disabled, data-disabled)'],
  ],
])
