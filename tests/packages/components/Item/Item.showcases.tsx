import { h } from 'vue'
import { Item, itemSizes, itemVariantNames, type ItemSize, type ItemVariant } from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'
import { slot } from '@test/shared/slots'

const text = { label: 'Quarterly report', description: 'Updated two hours ago.' }
const icon = 'fileText'

const complete = { icon, ...text }
const actions = slot('actions')

const link = () => h('a', { href: '#security', class: 'own-class' }, 'Ignored text')

const variantExpected: Record<ItemVariant, string[]> = {
  plain: ['no visible border', 'no background', 'muted background on hover (hover:bg-muted/50)'],
  outline: [
    'visible border (border-border)',
    'no background',
    'muted background on hover (hover:bg-muted/50)',
  ],
  soft: [
    'no visible border',
    'soft muted background (bg-muted/50)',
    'stronger on hover (hover:bg-muted)',
  ],
  subtle: [
    'visible border (border-border)',
    'soft muted background (bg-muted/50)',
    'stronger on hover (hover:bg-muted)',
  ],
}

const sizeExpected: Record<ItemSize, string[]> = {
  xs: [
    'tight padding (px-2.5 py-1.5)',
    'extra small text (text-xs)',
    '24px icon tile (size-6)',
    '14px icon (size-3.5)',
  ],
  sm: [
    'padding (px-3 py-2)',
    'small text (text-sm)',
    '28px icon tile (size-7)',
    '16px icon (size-4)',
  ],
  md: [
    'padding (px-4 py-3)',
    'small text (text-sm)',
    '32px icon tile (size-8)',
    '16px icon (size-4)',
  ],
  lg: ['padding (p-4)', 'base text (text-base)', '40px icon tile (size-10)', '20px icon (size-5)'],
  xl: [
    'roomy padding (p-5)',
    'large text (text-lg)',
    '48px icon tile (size-12)',
    '24px icon (size-6)',
  ],
}

export default defineShowcases(Item, [
  // Default
  [
    'default',
    {},
    [
      'only the row: no media, content or actions',
      'a div',
      'subtle variant',
      'md size',
      'rounded corners (rounded-md)',
      'focus ring in neutral at 30% (ring-neutral/30)',
      'pointer cursor only when it can be pressed, like a link (pressable:cursor-pointer)',
    ],
  ],
  // Label
  [
    'with label',
    { props: { label: text.label } },
    ['content with only the label', 'label in medium weight (font-medium)'],
  ],
  ['with label empty', { props: { label: '' } }, ['no content, like the default']],
  // Description
  [
    'with description',
    { props: { description: text.description } },
    [
      'content with only the description',
      'muted text (text-muted-foreground)',
      'cut after two lines (line-clamp-2)',
    ],
  ],
  ['with description empty', { props: { description: '' } }, ['no content, like the default']],
  [
    'with label and description',
    { props: text },
    ['label above the description', 'content takes the remaining width (flex-1)'],
  ],
  // Icon
  [
    'with icon',
    { props: { icon } },
    [
      'icon in a bordered muted tile (border-border bg-muted)',
      'tile centered in the row',
      'no content',
    ],
  ],
  [
    'with icon and label',
    { props: { icon, label: text.label } },
    ['tile before the label', 'tile centered: there is no description'],
  ],
  [
    'with icon and description',
    { props: { icon, ...text } },
    ['tile aligned to the top, next to the label (self-start)'],
  ],
  // Variant
  ...itemVariantNames.map((variant): Showcase => [
    `with variant ${variant}`,
    { props: { ...text, variant } },
    variantExpected[variant],
  ]),
  ['with variant unknown', { props: { ...text, variant: 'ghost' } }, ['falls back to subtle']],
  // Size
  ...itemSizes.map((size): Showcase => [
    `with size ${size}`,
    { props: { icon, ...text, size } },
    sizeExpected[size],
  ]),
  ['with size unknown', { props: { icon, ...text, size: 'xxl' } }, ['falls back to md']],
  // As
  ['with as li', { props: { ...text, as: 'li' } }, ['the row is an li']],
  [
    'with as a',
    { props: { ...text, as: 'a', href: '#security' } },
    ['the row is a link', 'href reaches it as an attr (href="#security")'],
  ],
  // AsChild
  [
    'with asChild',
    { props: { icon, ...text, asChild: true }, slots: { default: link, actions: slot('actions') } },
    [
      "the slot's link is the row, with the item look",
      'keeps its own href and class (href="#security", own-class)',
      'holds media, content and actions in place of its own text',
    ],
  ],
  [
    'with asChild and as',
    { props: { ...text, as: 'li', asChild: true }, slots: { default: link } },
    ["asChild wins: the row is the slot's link, not an li"],
  ],
  [
    'with asChild without default slot',
    { props: { ...text, asChild: true } },
    ['renders nothing: there is no element to be the row'],
  ],
  // Slots
  [
    'with default slot',
    { props: complete, slots: { default: slot('default') } },
    ['slot content after the description'],
  ],
  [
    'with default slot alone',
    { slots: { default: slot('default') } },
    ['content holds only the slot'],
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
  [
    'with actions slot',
    { props: complete, slots: { actions } },
    ['slot content at the end of the row'],
  ],
])
