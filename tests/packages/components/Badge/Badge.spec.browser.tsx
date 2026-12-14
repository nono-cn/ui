import { describe } from 'vitest'
import { Badge, iconAttrsExclude } from '@nono/ui'
import badgeShowcases from '@test/packages/components/Badge/Badge.showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { matchSpecScenarios } from '@test/shared/specs'
import { attrsTests, uiTests } from '@test/shared/ui'

const viewBadge = (props: Record<string, unknown> = {}) => (
  <Badge label="Badge" icon="heart" trailingIcon="chevronDown" {...props} />
)

describe('Badge', () => {
  describe('showcases', () => {
    snapshotShowcases(badgeShowcases)
    matchSpecScenarios(badgeShowcases, 'badge')
  })

  describe('behaviors', () => {
    uiTests({
      name: 'badge',
      nodes: ['root', 'leading', 'icon', 'label', 'trailing', 'trailingIcon'],
      render: viewBadge,
      kept: { icon: iconAttrsExclude, trailingIcon: iconAttrsExclude },
    })
    attrsTests({ name: 'badge', render: viewBadge })
  })
})
