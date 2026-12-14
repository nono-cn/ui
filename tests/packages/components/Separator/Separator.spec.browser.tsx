import { describe } from 'vitest'
import { Separator, separatorAttrsExclude } from '@nono/ui'
import separatorShowcases from '@test/packages/components/Separator/Separator.showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { matchSpecScenarios } from '@test/shared/specs'
import { attrsTests, uiTests } from '@test/shared/ui'

const viewSeparator = (props: Record<string, unknown> = {}) => <Separator label="or" {...props} />

describe('Separator', () => {
  describe('showcases', () => {
    snapshotShowcases(separatorShowcases)
    matchSpecScenarios(separatorShowcases, 'separator')
  })

  describe('behaviors', () => {
    uiTests({
      name: 'separator',
      nodes: ['root', 'label'],
      render: viewSeparator,
      kept: { root: separatorAttrsExclude },
    })

    attrsTests({ name: 'separator', render: viewSeparator, kept: separatorAttrsExclude })
  })
})
