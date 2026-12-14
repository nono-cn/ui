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
      // Default
      ['every card', { props: complete, slots: { default: slot('default') } }],
      // Label
      ['with label', { props: { label } }],
      ['with label empty', { props: { label: '' } }],
      // Description
      ['with description', { props: { description } }],
      ['with description empty', { props: { description: '' } }],
      ['with description and label', { props: complete }],
      // As
      ['with as a', { props: { ...complete, as: 'a', href: '#team-plan' } }],
      // Slots
      ['with default slot', { props: complete, slots: { default: slot('default') } }],
      ['with media slot', { props: complete, slots: { media: slot('media') } }],
      ['with header slot', { slots: { header: slot('header') } }],
      ['with label slot', { props: { description }, slots: { label: slot('label') } }],
      ['with description slot', { props: { label }, slots: { description: slot('description') } }],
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
