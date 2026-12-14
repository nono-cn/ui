import { h } from 'vue'
import { Item, itemSizes, itemVariantNames } from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'
import { slot } from '@test/shared/slots'

const text = { label: 'Quarterly report', description: 'Updated two hours ago.' }
const icon = 'fileText'

const complete = { icon, ...text }
const actions = slot('actions')

const link = () => h('a', { href: '#security', class: 'own-class' }, 'Ignored text')

export default defineShowcases(Item, [
  // Default
  ['default', {}],
  // Label
  ['with label', { props: { label: text.label } }],
  ['with label empty', { props: { label: '' } }],
  // Description
  ['with description', { props: { description: text.description } }],
  ['with description empty', { props: { description: '' } }],
  ['with label and description', { props: text }],
  // Icon
  ['with icon', { props: { icon } }],
  ['with icon and label', { props: { icon, label: text.label } }],
  ['with icon and description', { props: { icon, ...text } }],
  // Variant
  ...itemVariantNames.map((variant): Showcase => [
    `with variant ${variant}`,
    { props: { ...text, variant } },
  ]),
  ['with variant unknown', { props: { ...text, variant: 'ghost' } }],
  // Size
  ...itemSizes.map((size): Showcase => [`with size ${size}`, { props: { icon, ...text, size } }]),
  ['with size unknown', { props: { icon, ...text, size: 'xxl' } }],
  // As
  ['with as li', { props: { ...text, as: 'li' } }],
  ['with as a', { props: { ...text, as: 'a', href: '#security' } }],
  // AsChild
  [
    'with asChild',
    { props: { icon, ...text, asChild: true }, slots: { default: link, actions: slot('actions') } },
  ],
  [
    'with asChild and as',
    { props: { ...text, as: 'li', asChild: true }, slots: { default: link } },
  ],
  ['with asChild without default slot', { props: { ...text, asChild: true } }],
  // Slots
  ['with default slot', { props: complete, slots: { default: slot('default') } }],
  ['with default slot alone', { slots: { default: slot('default') } }],
  ['with media slot (icon prop is ignored)', { props: complete, slots: { media: slot('media') } }],
  ['with media slot', { props: text, slots: { media: slot('media') } }],
  ['with label slot (label prop is ignored)', { props: complete, slots: { label: slot('label') } }],
  [
    'with label slot',
    { props: { icon, description: text.description }, slots: { label: slot('label') } },
  ],
  [
    'with description slot (description prop is ignored)',
    { props: complete, slots: { description: slot('description') } },
  ],
  [
    'with description slot',
    { props: { icon, label: text.label }, slots: { description: slot('description') } },
  ],
  ['with actions slot', { props: complete, slots: { actions } }],
])
