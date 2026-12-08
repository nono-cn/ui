import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import type { VNodeChild } from 'vue'
import {
  Separator,
  separatorOrientations,
  separatorPositions,
  separatorSizes,
  separatorTypes,
  themeColors,
} from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'

type Slots = Record<string, () => VNodeChild>
type Case = [name: string, options: { props?: Record<string, unknown>; slots?: Slots }]

const label = 'Label'

const viewSeparator = (props: Record<string, unknown> = {}) => (
  <Separator label={label} {...props} />
)

const snapshots = (cases: Case[]) =>
  it.each(cases)('%s', (_, options) => {
    expect(mount(Separator, options).html()).toMatchSnapshot()
  })

describe('Separator', () => {
  describe('snapshots', () => {
    describe('label', () => {
      snapshots([
        ['label', { props: { label } }],
        ['none', {}],
        ['empty', { props: { label: '' } }],
      ])
    })

    describe('orientation', () => {
      snapshots([
        ...separatorOrientations.map((orientation): Case => [
          orientation,
          { props: { orientation } },
        ]),
        ['unknown', { props: { orientation: 'diagonal' } }],
      ])
    })

    describe('decorative', () => {
      snapshots([
        ['false', { props: { decorative: false } }],
        ['false and vertical', { props: { decorative: false, orientation: 'vertical' } }],
      ])
    })

    describe('type', () => {
      snapshots([
        ...separatorTypes.map((type): Case => [type, { props: { type } }]),
        ['unknown', { props: { type: 'double' } }],
      ])
    })

    describe('size', () => {
      snapshots([
        ...separatorSizes.map((size): Case => [size, { props: { size } }]),
        ['unknown', { props: { size: 'xxl' } }],
      ])
    })

    describe('vertical size', () => {
      snapshots([
        ...separatorSizes.map((size): Case => [size, { props: { orientation: 'vertical', size } }]),
      ])
    })

    describe('color', () => {
      snapshots([
        ...themeColors.map((color): Case => [color, { props: { color } }]),
        ['custom token', { props: { color: 'custom' } }],
        ['not a token', { props: { color: '#db2777' } }],
      ])
    })

    describe('position', () => {
      snapshots([
        ...separatorPositions.map((position): Case => [position, { props: { label, position } }]),
        ['unknown', { props: { label, position: 'top' } }],
      ])
    })

    describe('slots', () => {
      snapshots([
        ['default', { slots: { default: () => 'Slot' } }],
        ['default and label', { props: { label }, slots: { default: () => 'Slot' } }],
      ])
    })
  })

  describe('behavior', () => {
    describe('props', () => {
      describe('ui', () => {
        uiTests({
          name: 'separator',
          nodes: ['root', 'label'],
          render: viewSeparator,
          kept: { root: ['role'] },
        })
      })
    })

    describe('attrs', () => {
      attrsTests({ name: 'separator', render: viewSeparator, kept: ['role'] })
    })
  })
})
