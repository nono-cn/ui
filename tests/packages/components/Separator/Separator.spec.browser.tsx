import { describe } from 'vitest'
import {
  Separator,
  separatorAttrsExclude,
  separatorPositions,
  separatorSizes,
  separatorTypes,
  themeColors,
} from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const vertical = { orientation: 'vertical' }

const viewSeparator = (props: Record<string, unknown> = {}) => <Separator label="or" {...props} />

describe('Separator', () => {
  describe('showcases', () => {
    snapshotShowcases(Separator, [
      // Base
      ['every separator', {}],
      // Prop label
      ['with label', { props: { label: 'or' } }],
      ['with label empty', { props: { label: '' } }],
      // Prop orientation
      ['with orientation horizontal', { props: { orientation: 'horizontal' } }],
      ['with orientation vertical', { props: vertical }],
      ...separatorSizes.map((size): Showcase => [
        `with orientation vertical and size ${size}`,
        { props: { ...vertical, size } },
      ]),
      ['with orientation unknown', { props: { orientation: 'diagonal' } }],
      // Prop decorative
      ['with decorative', { props: { decorative: true } }],
      ['without decorative', { props: { decorative: false } }],
      // Prop type
      ...separatorTypes.map((type): Showcase => [
        `with type ${type}`,
        { props: { type, size: 'md' } },
      ]),
      ['with type unknown', { props: { type: 'double', size: 'md' } }],
      // Prop size
      ...separatorSizes.map((size): Showcase => [`with size ${size}`, { props: { size } }]),
      ['with size unknown', { props: { size: 'xxl' } }],
      // Prop color
      ['with color empty', { props: { color: '' } }],
      ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { color } }]),
      ['with color custom token', { props: { color: 'custom' } }],
      ['with color not a token', { props: { color: '#db2777' } }],
      // Prop position
      ...separatorPositions.map((position): Showcase => [
        `with position ${position}`,
        { props: { label: 'or', position } },
      ]),
      ['with position unknown', { props: { label: 'or', position: 'top' } }],
      // Slot default
      ['with default slot', { slots: { default: slot('default') } }],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'separator',
      nodes: ['root', 'label'],
      render: viewSeparator,
      kept: { root: separatorAttrsExclude },
    })
    attrsTests({ name: 'separator', render: viewSeparator, kept: separatorAttrsExclude })
  })
})
