import { describe } from 'vitest'
import { h } from 'vue'
import { Empty, iconAttrsExclude } from '@nono/ui'
import emptyShowcases from '@test/packages/components/Empty/Empty.showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { matchSpecScenarios } from '@test/shared/specs'
import { attrsTests, uiTests } from '@test/shared/ui'

const viewEmpty = (props: Record<string, unknown> = {}) => (
  <Empty
    icon="folder"
    label="No projects yet"
    description="Create your first project to start organizing your work."
    {...props}
  >
    {h('button', { type: 'button' }, 'Create project')}
  </Empty>
)

describe('Empty', () => {
  describe('showcases', () => {
    snapshotShowcases(emptyShowcases)
    matchSpecScenarios(emptyShowcases, 'empty')
  })

  describe('behaviors', () => {
    uiTests({
      name: 'empty',
      nodes: ['root', 'header', 'media', 'icon', 'label', 'description', 'content'],
      render: viewEmpty,
      kept: { icon: iconAttrsExclude },
    })
    attrsTests({ name: 'empty', render: viewEmpty })
  })
})
