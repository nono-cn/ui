import { describe } from 'vitest'
import { AspectRatio } from '@nono/ui'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const slots = { default: slot('default', 'size-full') }

const viewAspectRatio = (props: Record<string, unknown> = {}) => <AspectRatio {...props} />

describe('AspectRatio', () => {
  describe('showcases', () => {
    snapshotShowcases(AspectRatio, [
      // Base
      ['every aspect ratio', { slots }],
      // Prop ratio
      ['with ratio 1', { props: { ratio: 1 }, slots }],
      ['with ratio 16 / 9', { props: { ratio: 16 / 9 }, slots }],
      ['with ratio 0', { props: { ratio: 0 }, slots }],
      ['with ratio not a number', { props: { ratio: '16 / 9' }, slots }],
    ])
  })

  describe('behaviors', () => {
    uiTests({ name: 'aspect-ratio', nodes: ['root'], render: viewAspectRatio })
    attrsTests({ name: 'aspect-ratio', render: viewAspectRatio })
  })
})
