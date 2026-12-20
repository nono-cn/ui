import { describe } from 'vitest'
import { h } from 'vue'
import { Empty, emptySizes, emptyVariantNames, iconAttrsExclude } from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const icon = 'folder'
const label = 'No projects yet'
const description = 'Create your first project to start organizing your work.'
const complete = { icon, label, description } as const

const viewEmpty = (props: Record<string, unknown> = {}) => (
  <Empty {...complete} {...props}>
    {h('button', { type: 'button' }, 'Create project')}
  </Empty>
)

describe('Empty', () => {
  describe('showcases', () => {
    snapshotShowcases(Empty, [
      // Base
      ['every empty', { props: complete }],
      // Prop icon
      ['with icon', { props: { icon } }],
      ['with icon empty', { props: { icon: '', label } }],
      // Prop label
      ['with label', { props: { label } }],
      ['with label empty', { props: { label: '' } }],
      // Prop description
      ['with description', { props: { description } }],
      ['with description empty', { props: { description: '' } }],
      // Prop variant
      ...emptyVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { ...complete, variant } },
      ]),
      ['with variant unknown', { props: { ...complete, variant: 'solid' } }],
      // Prop size
      ...emptySizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { ...complete, size } },
      ]),
      ['with size unknown', { props: { ...complete, size: 'xxl' } }],
      // Slot default
      ['with default slot', { props: complete, slots: { default: slot('default') } }],
      // Slot media
      ['with media slot', { props: { label, description }, slots: { media: slot('media') } }],
      // Slot label
      ['with label slot', { props: { icon, description }, slots: { label: slot('label') } }],
      // Slot description
      [
        'with description slot',
        { props: { icon, label }, slots: { description: slot('description') } },
      ],
    ])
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
