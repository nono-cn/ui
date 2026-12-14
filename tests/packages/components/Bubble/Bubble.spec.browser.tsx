import { describe } from 'vitest'
import { Bubble, bubbleReactionsAttrsExclude, bubbleRootAttrsExclude } from '@nono/ui'
import bubbleShowcases from '@test/packages/components/Bubble/Bubble.showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { matchSpecScenarios } from '@test/shared/specs'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const viewBubble = (props: Record<string, unknown> = {}) => (
  <Bubble text="Message" {...props}>
    {{ reactions: slot('reactions') }}
  </Bubble>
)

describe('Bubble', () => {
  describe('showcases', () => {
    snapshotShowcases(bubbleShowcases)
    matchSpecScenarios(bubbleShowcases, 'bubble')
  })

  describe('behaviors', () => {
    uiTests({
      name: 'bubble',
      nodes: ['root', 'content', 'reactions'],
      render: viewBubble,
      kept: { root: bubbleRootAttrsExclude, reactions: bubbleReactionsAttrsExclude },
    })
    attrsTests({ name: 'bubble', node: 'content', render: viewBubble })
  })
})
