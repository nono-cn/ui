import { describe } from 'vitest'
import { h } from 'vue'
import { iconAttrsExclude, Item, itemSizes, itemVariantNames } from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const text = { label: 'Quarterly report', description: 'Updated two hours ago.' }
const icon = 'fileText'
const complete = { icon, ...text }

const link = () => h('a', { href: '#security', class: 'own-class' }, 'Ignored text')

const viewItem = (props: Record<string, unknown> = {}) => (
  <Item icon="fileText" label="Quarterly report" description="Updated two hours ago." {...props}>
    {{ actions: () => h('button', { type: 'button' }, 'Share') }}
  </Item>
)

describe('Item', () => {
  describe('showcases', () => {
    snapshotShowcases(Item, [
      // Default
      ['every item', { props: text }],
      // Label
      ['with label', { props: { label: text.label } }],
      ['with label empty', { props: { label: '' } }],
      // Description
      ['with description', { props: { description: text.description } }],
      ['with description empty', { props: { description: '' } }],
      ['with label and description', { props: text }],
      // Icon
      ['with icon', { props: { icon, label: text.label } }],
      ['with icon and description', { props: complete }],
      ['with icon empty', { props: { icon: '', label: text.label } }],
      // Variant
      ...itemVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { ...text, variant } },
      ]),
      ['with variant unknown', { props: { ...text, variant: 'ghost' } }],
      // Size
      ...itemSizes.map((size): Showcase => [`with size ${size}`, { props: { ...complete, size } }]),
      ['with size unknown', { props: { ...complete, size: 'xxl' } }],
      // As
      ['with as li', { props: { ...text, as: 'li' } }],
      ['with as a', { props: { ...text, as: 'a', href: '#security' } }],
      // AsChild
      [
        'with asChild',
        {
          props: { ...complete, asChild: true },
          slots: { default: link, actions: slot('actions') },
        },
      ],
      [
        'with asChild and as',
        { props: { ...text, as: 'li', asChild: true }, slots: { default: link } },
      ],
      ['with asChild without default slot', { props: { ...text, asChild: true } }],
      // Slots
      ['with default slot', { props: complete, slots: { default: slot('default') } }],
      ['with default slot alone', { slots: { default: slot('default') } }],
      ['with media slot', { props: text, slots: { media: slot('media') } }],
      [
        'with label slot',
        { props: { icon, description: text.description }, slots: { label: slot('label') } },
      ],
      [
        'with description slot',
        { props: { icon, label: text.label }, slots: { description: slot('description') } },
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
