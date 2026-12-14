import { Empty, emptySizes, emptyVariantNames } from '@nono/ui'
import { defineShowcases, type Showcase } from '@test/shared/showcases'
import { slot } from '@test/shared/slots'

const text = {
  label: 'No projects yet',
  description: 'Create your first project to start organizing your work.',
}
const icon = 'folder'

const complete = { icon, ...text }

export default defineShowcases(Empty, [
  // Default
  ['default', {}],
  // Icon
  ['with icon', { props: { icon } }],
  // Label
  ['with label', { props: { label: text.label } }],
  ['with label empty', { props: { label: '' } }],
  // Description
  ['with description', { props: { description: text.description } }],
  ['with description empty', { props: { description: '' } }],
  // Variant
  ...emptyVariantNames.map((variant): Showcase => [
    `with variant ${variant}`,
    { props: { ...complete, variant } },
  ]),
  ['with variant unknown', { props: { ...complete, variant: 'solid' } }],
  // Size
  ...emptySizes.map((size): Showcase => [`with size ${size}`, { props: { ...complete, size } }]),
  ['with size unknown', { props: { ...complete, size: 'xxl' } }],
  // Slots
  ['with default slot', { props: complete, slots: { default: slot('default') } }],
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
])
