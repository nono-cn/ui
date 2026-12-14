import { describe } from 'vitest'
import { AspectRatio } from '@nono/ui'
import aspectRatioShowcases from '@test/packages/components/AspectRatio/AspectRatio.showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { matchSpecScenarios } from '@test/shared/specs'
import { attrsTests, uiTests } from '@test/shared/ui'

const viewAspectRatio = (props: Record<string, unknown> = {}) => <AspectRatio {...props} />

describe('AspectRatio', () => {
  describe('showcases', () => {
    snapshotShowcases(aspectRatioShowcases)
    matchSpecScenarios(aspectRatioShowcases, 'aspect-ratio')
  })

  describe('behaviors', () => {
    uiTests({ name: 'aspect-ratio', nodes: ['root'], render: viewAspectRatio })

    attrsTests({ name: 'aspect-ratio', render: viewAspectRatio })
  })
})
