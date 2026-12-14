import { describe } from 'vitest'
import { iconAttrsExclude, IconTile } from '@nono/ui'
import iconTileShowcases from '@test/packages/components/IconTile/IconTile.showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { matchSpecScenarios } from '@test/shared/specs'
import { attrsTests, uiTests } from '@test/shared/ui'

const viewIconTile = (props: Record<string, unknown> = {}) => <IconTile icon="heart" {...props} />

describe('IconTile', () => {
  describe('showcases', () => {
    snapshotShowcases(iconTileShowcases)
    matchSpecScenarios(iconTileShowcases, 'icon-tile')
  })

  describe('behaviors', () => {
    uiTests({
      name: 'icon-tile',
      nodes: ['root', 'icon'],
      render: viewIconTile,
      kept: { icon: iconAttrsExclude },
    })
    attrsTests({ name: 'icon-tile', render: viewIconTile })
  })
})
