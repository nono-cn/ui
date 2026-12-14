import { describe } from 'vitest'
import { h } from 'vue'
import { iconAttrsExclude, Item } from '@nono/ui'
import itemShowcases from '@test/packages/components/Item/Item.showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { matchSpecScenarios } from '@test/shared/specs'
import { attrsTests, uiTests } from '@test/shared/ui'

const viewItem = (props: Record<string, unknown> = {}) => (
  <Item icon="fileText" label="Quarterly report" description="Updated two hours ago." {...props}>
    {{ actions: () => h('button', { type: 'button' }, 'Share') }}
  </Item>
)

describe('Item', () => {
  describe('showcases', () => {
    snapshotShowcases(itemShowcases)
    matchSpecScenarios(itemShowcases, 'item')
  })

  describe('behaviors', () => {
    uiTests({
      name: 'item',
      nodes: ['root', 'media', 'icon', 'content', 'label', 'description', 'actions'],
      render: viewItem,
      kept: { icon: iconAttrsExclude },
    })
    attrsTests({ name: 'item', render: viewItem })
  })
})
