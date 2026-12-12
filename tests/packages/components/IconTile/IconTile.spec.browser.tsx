import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import type { VNodeChild } from 'vue'
import {
  iconAttrsExclude,
  IconTile,
  iconTileSizes,
  iconTileVariantNames,
  themeColors,
} from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'

type Slots = Record<string, () => VNodeChild>
type Case = [name: string, options: { props?: Record<string, unknown>; slots?: Slots }]

const icon = 'heart'

const viewIconTile = (props: Record<string, unknown> = {}) => <IconTile icon={icon} {...props} />

const snapshots = (cases: Case[]) =>
  it.each(cases)('%s', (_, { props, slots }) => {
    expect(mount(IconTile, { props: { icon, ...props }, slots }).html()).toMatchSnapshot()
  })

describe('IconTile', () => {
  describe('snapshots', () => {
    describe('icon', () => {
      snapshots([['none', { props: { icon: undefined } }]])
    })

    describe('variant', () => {
      snapshots([
        ...iconTileVariantNames.map((variant): Case => [variant, { props: { variant } }]),
        ['unknown', { props: { variant: 'ghost' } }],
      ])
    })

    describe('color', () => {
      snapshots([
        ...themeColors.map((color): Case => [color, { props: { color } }]),
        ['custom token', { props: { color: 'custom' } }],
        ['not a token', { props: { color: '#db2777' } }],
        ['elevated and primary', { props: { variant: 'elevated', color: 'primary' } }],
        ['elevated and blank', { props: { variant: 'elevated', color: '  ' } }],
        ['elevated and not a token', { props: { variant: 'elevated', color: '#db2777' } }],
      ])
    })

    describe('size', () => {
      snapshots([
        ...iconTileSizes.map((size): Case => [size, { props: { size } }]),
        ['unknown', { props: { size: 'xxl' } }],
      ])
    })

    describe('slots', () => {
      snapshots([
        ['default', { props: { icon: undefined }, slots: { default: () => 'A' } }],
        ['default and icon', { slots: { default: () => 'A' } }],
      ])
    })
  })

  describe('behavior', () => {
    describe('props', () => {
      describe('ui', () => {
        uiTests({
          name: 'icon-tile',
          nodes: ['root', 'icon'],
          render: viewIconTile,
          kept: { icon: iconAttrsExclude },
        })
      })
    })

    describe('attrs', () => {
      attrsTests({ name: 'icon-tile', render: viewIconTile })
    })
  })
})
