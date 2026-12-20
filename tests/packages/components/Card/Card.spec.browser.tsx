import { describe } from 'vitest'
import { h } from 'vue'
import { Card } from '@nono/ui'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const label = 'Team plan'
const description = 'Billed monthly, cancel at any time.'
const complete = { label, description }

const viewCard = (props: Record<string, unknown> = {}) => (
  <Card label={label} description={description} {...props}>
    {{
      default: () => 'Up to 10 members, shared projects and priority support.',
      media: () => h('span', 'Cover'),
      footer: () => h('button', { type: 'button' }, 'Upgrade'),
    }}
  </Card>
)

describe('Card', () => {
  describe('showcases', () => {
    snapshotShowcases(Card, [
      // Base
      ['every card', { props: complete, slots: { default: slot('default') } }],
      // Prop label
      ['with label', { props: { label } }],
      // Prop description
      ['with description', { props: { description } }],
      // Prop label and description
      ['with label and description', { props: complete }],
      ['with label and description empty', { props: { label: '', description: '' } }],
      // Prop as
      ['with as a', { props: { ...complete, as: 'a', href: '#team-plan' } }],
      // Slot default
      ['with default slot', { props: complete, slots: { default: slot('default') } }],
      // Slot media
      ['with media slot', { props: complete, slots: { media: slot('media') } }],
      // Slot header
      ['with header slot', { slots: { header: slot('header') } }],
      // Slot label
      ['with label slot', { props: { description }, slots: { label: slot('label') } }],
      // Slot description
      ['with description slot', { props: { label }, slots: { description: slot('description') } }],
      // Slot footer
      ['with footer slot', { props: complete, slots: { footer: slot('footer') } }],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'card',
      nodes: ['root', 'media', 'header', 'label', 'description', 'content', 'footer'],
      render: viewCard,
    })
    attrsTests({ name: 'card', render: viewCard })
  })
})
