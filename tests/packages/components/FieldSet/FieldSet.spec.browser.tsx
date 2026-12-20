import { describe } from 'vitest'
import { FieldSet } from '@nono/ui'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const legend = 'Shipping address'
const description = 'Where we send your order.'

const field = slot('field')
const fields = { default: () => [field(), field()] }

const viewFieldSet = (props: Record<string, unknown> = {}) => (
  <FieldSet legend={legend} description={description} {...props}>
    {fields}
  </FieldSet>
)

describe('FieldSet', () => {
  describe('showcases', () => {
    snapshotShowcases(FieldSet, [
      // Base
      ['every field set', { slots: fields }],
      // Prop legend
      ['with legend', { props: { legend }, slots: fields }],
      ['with legend empty', { props: { legend: '' }, slots: fields }],
      // Prop description
      ['with description', { props: { description }, slots: fields }],
      ['with description empty', { props: { description: '' }, slots: fields }],
      // Prop legend and description
      ['with legend and description', { props: { legend, description }, slots: fields }],
      // Slot legend
      [
        'with legend slot',
        { props: { description }, slots: { ...fields, legend: slot('legend') } },
      ],
      // Slot description
      [
        'with description slot',
        { props: { legend }, slots: { ...fields, description: slot('description') } },
      ],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'field-set',
      nodes: ['root', 'legend', 'description', 'group'],
      render: viewFieldSet,
    })
    attrsTests({ name: 'field-set', render: viewFieldSet })
  })
})
