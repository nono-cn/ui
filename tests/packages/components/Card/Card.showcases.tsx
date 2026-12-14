import { Card } from '@nono/ui'
import { defineShowcases } from '@test/shared/showcases'
import { slot } from '@test/shared/slots'

const complete = { label: 'Team plan', description: 'Billed monthly, cancel at any time.' }

export default defineShowcases(Card, [
  // Default
  ['default', {}],
  // Label
  ['with label', { props: { label: complete.label } }],
  ['with label empty', { props: { label: '' } }],
  // Description
  ['with description', { props: { description: complete.description } }],
  ['with description empty', { props: { description: '' } }],
  ['with label and description', { props: complete }],
  // As
  ['with as li', { props: { ...complete, as: 'li' } }],
  ['with as a', { props: { ...complete, as: 'a', href: '#team-plan' } }],
  // Slots
  ['with default slot', { props: complete, slots: { default: slot('default') } }],
  ['with media slot', { props: complete, slots: { media: slot('media') } }],
  [
    'with header slot (label and description props are ignored)',
    { props: complete, slots: { header: slot('header') } },
  ],
  ['with header slot', { slots: { header: slot('header') } }],
  ['with label slot (label prop is ignored)', { props: complete, slots: { label: slot('label') } }],
  [
    'with label slot',
    { props: { description: complete.description }, slots: { label: slot('label') } },
  ],
  [
    'with description slot (description prop is ignored)',
    { props: complete, slots: { description: slot('description') } },
  ],
  [
    'with description slot',
    { props: { label: complete.label }, slots: { description: slot('description') } },
  ],
  ['with footer slot', { props: complete, slots: { footer: slot('footer') } }],
])
