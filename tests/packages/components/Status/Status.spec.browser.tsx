import { describe } from 'vitest'
import { iconAttrsExclude, Status, statusAttrsExclude } from '@nono/ui'
import statusShowcases from '@test/packages/components/Status/Status.showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { matchSpecScenarios } from '@test/shared/specs'
import { attrsTests, uiTests } from '@test/shared/ui'

const viewStatus = (props: Record<string, unknown> = {}) => <Status pulse icon="check" {...props} />

describe('Status', () => {
  describe('showcases', () => {
    snapshotShowcases(statusShowcases)
    matchSpecScenarios(statusShowcases, 'status')
  })

  describe('behaviors', () => {
    uiTests({
      name: 'status',
      nodes: ['root', 'ping', 'icon'],
      render: viewStatus,
      kept: { root: statusAttrsExclude, icon: iconAttrsExclude },
    })

    attrsTests({ name: 'status', render: viewStatus, kept: statusAttrsExclude })
  })
})
