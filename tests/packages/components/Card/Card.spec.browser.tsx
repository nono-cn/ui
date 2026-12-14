import { describe } from 'vitest'
import { h } from 'vue'
import { Card } from '@nono/ui'
import cardShowcases from '@test/packages/components/Card/Card.showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { matchSpecScenarios } from '@test/shared/specs'
import { attrsTests, uiTests } from '@test/shared/ui'

const viewCard = (props: Record<string, unknown> = {}) => (
  <Card label="Team plan" description="Billed monthly, cancel at any time." {...props}>
    {{
      default: () => 'Up to 10 members, shared projects and priority support.',
      media: () => h('span', 'Cover'),
      footer: () => h('button', { type: 'button' }, 'Upgrade'),
    }}
  </Card>
)

describe('Card', () => {
  describe('showcases', () => {
    snapshotShowcases(cardShowcases)
    matchSpecScenarios(cardShowcases, 'card')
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
