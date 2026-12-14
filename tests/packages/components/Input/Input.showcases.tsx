import type { VNodeChild } from 'vue'
import { FormField, Input, inputSizes, inputVariantNames, themeColors } from '@nono/ui'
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

export default defineShowcases(Input, [
  // Default
  ['default', {}],
  // Value
  ['with modelValue', { props: { modelValue: 'Design systems' } }],
  ['with defaultValue', { props: { defaultValue: 'Design systems' } }],
  // Attrs
  ['with placeholder', { props: { placeholder: 'Search...' } }],
  // Variant
  ...inputVariantNames.map((variant): Showcase => [
    `with variant ${variant}`,
    { props: { defaultValue: 'Design systems', variant } },
  ]),
  ['with variant unknown', { props: { defaultValue: 'Design systems', variant: 'ghost' } }],
  // Color
  ...themeColors.map((color): Showcase => [
    `with color ${color}`,
    { props: { defaultValue: 'Design systems', color } },
  ]),
  ['with color custom token', { props: { defaultValue: 'Design systems', color: 'custom' } }],
  ['with color not a token', { props: { defaultValue: 'Design systems', color: '#db2777' } }],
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
  ],
  // Clearable
  ['with clearable', { props: { defaultValue: 'Design systems', clearable: true } }],
  [
    'with clearable and trailingIcon',
    { props: { defaultValue: 'Design systems', clearable: true, trailingIcon: 'chevronDown' } },
  ],
  ['with clearable empty', { props: { clearable: true } }],
  [
    'with clearable empty and trailingIcon',
    { props: { clearable: true, trailingIcon: 'chevronDown' } },
  ],
  [
    'with clearable disabled',
    { props: { defaultValue: 'Design systems', clearable: true, disabled: true } },
  ],
  [
    'with clearable readOnly',
    { props: { defaultValue: 'Design systems', clearable: true, readOnly: true } },
  ],
  // Highlight
  ['with highlight', { props: { defaultValue: 'Design systems', highlight: true } }],
  [
    'with highlight and color error',
    { props: { defaultValue: 'Design systems', highlight: true, color: 'error' } },
  ],
  [
    'with highlight and variant plain',
    { props: { defaultValue: 'Design systems', highlight: true, variant: 'plain' } },
  ],
  // Disabled
  ['with disabled', { props: { defaultValue: 'Design systems', disabled: true } }],
  // ReadOnly
  ['with readOnly', { props: { defaultValue: 'Design systems', readOnly: true } }],
  // Required
  ['with required', { props: { required: true } }],
  // Slots
  [
    'with leading slot (icon prop is ignored)',
    {
      props: { defaultValue: 'Design systems', icon: 'search' },
      slots: { leading: slotDot('leading') },
    },
  ],
  [
    'with leading slot',
    { props: { defaultValue: 'Design systems' }, slots: { leading: slotDot('leading') } },
  ],
  [
    'with trailing slot (trailingIcon prop is ignored)',
    {
      props: { defaultValue: 'Design systems', trailingIcon: 'chevronDown' },
      slots: { trailing: slotDot('trailing') },
    },
  ],
  [
    'with trailing slot',
    { props: { defaultValue: 'Design systems' }, slots: { trailing: slotDot('trailing') } },
  ],
  [
    'with clearIcon slot',
    {
      props: { defaultValue: 'Design systems', clearable: true },
      slots: { clearIcon: slotDot('clearIcon') },
    },
  ],
  // FormField
  ['in formField', { wrap: formField(), props: { defaultValue: 'nono.dev' } }],
  [
    'in formField invalid',
    { wrap: formField({ error: 'Enter a valid URL.' }), props: { defaultValue: 'nono' } },
  ],
  ['in formField required', { wrap: formField({ required: true }) }],
  [
    'in formField required with own required',
    { wrap: formField({ required: true }), props: { required: false } },
  ],
  ['in formField size', { wrap: formField({ size: 'xl' }) }],
  ['in formField size with own size', { wrap: formField({ size: 'lg' }), props: { size: 'sm' } }],
  [
    'in formField disabled',
    { wrap: formField({ disabled: true }), props: { defaultValue: 'nono.dev' } },
  ],
])
