import { describe } from 'vitest'
import { Icon, iconAttrsExclude } from '@nono/ui'
import iconShowcases from '@test/packages/components/Icon/Icon.showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { attrsTests, uiTests } from '@test/shared/ui'

const viewIcon = (props: Record<string, unknown> = {}) => <Icon name="check" {...props} />

describe('Icon', () => {
  describe('showcases', () => {
    snapshotShowcases(iconShowcases)
  })

  describe('behaviors', () => {
    uiTests({ name: 'icon', nodes: ['root'], render: viewIcon, kept: { root: iconAttrsExclude } })
    attrsTests({ name: 'icon', render: viewIcon, kept: iconAttrsExclude })
  })
})
