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
      // Default
      ['every empty', { props: complete }],
      // Icon
      ['with icon', { props: { icon } }],
      ['with icon empty', { props: { icon: '', label } }],
      // Label
      ['with label', { props: { label } }],
      ['with label empty', { props: { label: '' } }],
      // Description
      ['with description', { props: { description } }],
      ['with description empty', { props: { description: '' } }],
      // Variant
      ...emptyVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { ...complete, variant } },
      ]),
      ['with variant unknown', { props: { ...complete, variant: 'solid' } }],
      // Size
      ...emptySizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { ...complete, size } },
      ]),
      ['with size unknown', { props: { ...complete, size: 'xxl' } }],
      // Slots
      ['with default slot', { props: complete, slots: { default: slot('default') } }],
      ['with media slot', { props: { label, description }, slots: { media: slot('media') } }],
      ['with label slot', { props: { icon, description }, slots: { label: slot('label') } }],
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
