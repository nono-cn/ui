import { Empty, emptySizes, emptyVariantNames, type EmptySize, type EmptyVariant } from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'
import { slot } from '@test/shared/slots'

const text = {
  label: 'No projects yet',
  description: 'Create your first project to start organizing your work.',
}
const icon = 'folder'

const complete = { icon, ...text }

const variantExpected: Record<EmptyVariant, string[]> = {
  plain: ['no visible border', 'no background', 'icon tile on a muted background (bg-muted)'],
  outline: [
    'dashed border (border-dashed border-border)',
    'no background',
    'icon tile on a muted background (bg-muted)',
  ],
  soft: [
    'no visible border',
    'soft muted background (bg-muted/50)',
    'icon tile on the page background, to stand out (bg-background)',
  ],
  subtle: [
    'solid border (border-border)',
    'soft muted background (bg-muted/50)',
    'icon tile on the page background, to stand out (bg-background)',
  ],
}

const sizeExpected: Record<EmptySize, string[]> = {
  xs: [
    'padding (p-4)',
    '32px icon tile (size-8)',
    '16px icon (size-4)',
    'small label (text-sm)',
    'extra small description (text-xs)',
  ],
  sm: [
    'padding (p-6)',
    '36px icon tile (size-9)',
    '18px icon (size-4.5)',
    'small label (text-sm)',
    'extra small description (text-xs)',
  ],
  md: [
    'padding (p-8)',
    '40px icon tile (size-10)',
    '20px icon (size-5)',
    'base label (text-base)',
    'small description (text-sm)',
  ],
  lg: [
    'padding (p-10)',
    '44px icon tile (size-11)',
    '22px icon (size-5.5)',
    'base label (text-base)',
    'small description (text-sm)',
  ],
  xl: [
    'padding (p-12)',
    '48px icon tile (size-12)',
    '24px icon (size-6)',
    'large label (text-lg)',
    'base description (text-base)',
  ],
}

export default defineShowcases(Empty, [
  // Default
  [
    'default',
    {},
    [
      'only the box: no header or content',
      'everything centered (items-center text-center)',
      'rounded corners (rounded-xl)',
      'outline variant',
      'md size',
    ],
  ],
  // Icon
  [
    'with icon',
    { props: { icon } },
    ['header with the icon in a rounded tile (rounded-lg)', 'no label or description'],
  ],
  // Label
  [
    'with label',
    { props: { label: text.label } },
    ['header with only the label', 'label in medium weight (font-medium)'],
  ],
  ['with label empty', { props: { label: '' } }, ['no header, like the default']],
  // Description
  [
    'with description',
    { props: { description: text.description } },
    [
      'header with only the description',
      'muted text (text-muted-foreground)',
      'links inside are underlined (underline)',
    ],
  ],
  ['with description empty', { props: { description: '' } }, ['no header, like the default']],
  // Variant
  ...emptyVariantNames.map((variant): Showcase => [
    `with variant ${variant}`,
    { props: { ...complete, variant } },
    variantExpected[variant],
  ]),
  ['with variant unknown', { props: { ...complete, variant: 'solid' } }, ['falls back to outline']],
  // Size
  ...emptySizes.map((size): Showcase => [
    `with size ${size}`,
    { props: { ...complete, size } },
    sizeExpected[size],
  ]),
  ['with size unknown', { props: { ...complete, size: 'xxl' } }, ['falls back to md']],
  // Slots
  [
    'with default slot',
    { props: complete, slots: { default: slot('default') } },
    ['slot content below the header'],
  ],
  [
    'with media slot (icon prop is ignored)',
    { props: complete, slots: { media: slot('media') } },
    ['slot content in place of the icon, without the tile'],
  ],
  [
    'with media slot',
    { props: text, slots: { media: slot('media') } },
    ['slot content in place of the icon, without the tile'],
  ],
  [
    'with label slot (label prop is ignored)',
    { props: complete, slots: { label: slot('label') } },
    ['slot content in the label'],
  ],
  [
    'with label slot',
    { props: { icon, description: text.description }, slots: { label: slot('label') } },
    ['slot content in the label'],
  ],
  [
    'with description slot (description prop is ignored)',
    { props: complete, slots: { description: slot('description') } },
    ['slot content in the description'],
  ],
  [
    'with description slot',
    { props: { icon, label: text.label }, slots: { description: slot('description') } },
    ['slot content in the description'],
  ],
])
