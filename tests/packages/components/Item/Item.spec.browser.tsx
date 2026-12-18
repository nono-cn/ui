import { describe } from 'vitest'
import { h } from 'vue'
import { iconAttrsExclude, Item, itemSizes, itemVariantNames } from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const icon = 'fileText'
const label = 'Quarterly report'
const description = 'Updated two hours ago by the finance team.'
const text = { label, description } as const
const complete = { icon, label, description } as const

const link = () => h('a', { href: '#security', class: 'own-class' }, 'Link text')

const viewItem = (props: Record<string, unknown> = {}) => (
  <Item {...complete} {...props}>
    {{ actions: () => h('button', { type: 'button' }, 'Share') }}
  </Item>
)

describe('Item', () => {
  describe('showcases', () => {
    snapshotShowcases(Item, [
      // Default
      ['every item', { props: text }],
      // Label
      ['with label', { props: { label } }],
      ['with label empty', { props: { label: '' } }],
      // Description
      ['with description', { props: { description } }],
      ['with description empty', { props: { description: '' } }],
      // Icon
      ['with icon', { props: { icon, label } }],
      ['with icon and description', { props: complete }],
      ['with icon empty', { props: { icon: '', label } }],
      // Variant
      ...itemVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { ...complete, variant } },
      ]),
      ['with variant unknown', { props: { ...complete, variant: 'ghost' } }],
      // Size
      ...itemSizes.map((size): Showcase => [`with size ${size}`, { props: { ...complete, size } }]),
      ['with size unknown', { props: { ...complete, size: 'xxl' } }],
      // As
      ['with as a', { props: { ...complete, as: 'a', href: '#security' } }],
      // AsChild
      ['with asChild', { props: { ...complete, asChild: true }, slots: { default: link } }],
      // Slots
      ['with default slot', { props: complete, slots: { default: slot('default') } }],
      ['with default slot alone', { slots: { default: slot('default') } }],
      ['with media slot', { props: complete, slots: { media: slot('media') } }],
      ['with label slot', { props: { icon, description }, slots: { label: slot('label') } }],
      [
        'with description slot',
        { props: { icon, label }, slots: { description: slot('description') } },
      ],
      ['with actions slot', { props: complete, slots: { actions: slot('actions') } }],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'item',
      nodes: ['root', 'media', 'icon', 'content', 'label', 'description', 'actions'],
      render: viewItem,
      kept: { icon: iconAttrsExclude },
    })
    attrsTests({ name: 'item', render: viewItem })
  })
})
