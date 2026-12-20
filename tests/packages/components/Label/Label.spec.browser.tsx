import { describe } from 'vitest'
import { Label } from '@nono/ui'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const label = 'Email'

const viewLabel = (props: Record<string, unknown> = {}) => <Label label={label} {...props} />

describe('Label', () => {
  describe('showcases', () => {
    snapshotShowcases(Label, [
      // Base
      ['every label', { props: { label } }],
      // Prop label
      ['with label', { props: { label } }],
      ['with label empty', { props: { label: '' } }],
      // Slot default
      ['with default slot', { props: { label }, slots: { default: slot('default') } }],
    ])
  })

  describe('behaviors', () => {
    uiTests({ name: 'label', nodes: ['root'], render: viewLabel })
    attrsTests({ name: 'label', render: viewLabel })
  })
})
