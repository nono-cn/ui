import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { Icon, iconAttrsExclude, iconSizes, themeColors, type IconProps } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'

type Case = [name: string, options: { props: Record<string, unknown> }]

const viewIcon = (props: Record<string, unknown> = {}) => <Icon name="check" {...props} />

const snapshots = (cases: Case[]) =>
  it.each(cases)('%s', (_, { props }) => {
    expect(
      mount(Icon, { props: { name: 'check', ...props } as IconProps }).html(),
    ).toMatchSnapshot()
  })

describe('Icon', () => {
  describe('snapshots', () => {
    describe('name', () => {
      snapshots([
        ['check', { props: {} }],
        ['unknown', { props: { name: 'unknown' } }],
      ])
    })

    describe('size', () => {
      snapshots([
        ...iconSizes.map((size): Case => [size, { props: { size } }]),
        ['unknown', { props: { size: 'xxl' } }],
      ])
    })

    describe('color', () => {
      snapshots([
        ...themeColors.map((color): Case => [color, { props: { color } }]),
        ['custom token', { props: { color: 'custom' } }],
        ['not a token', { props: { color: '#db2777' } }],
        ['blank', { props: { color: '  ' } }],
      ])
    })

    describe('stroke', () => {
      snapshots([
        ['1.5', { props: { stroke: 1.5 } }],
        ['numeric string', { props: { stroke: '3' } }],
        ['0', { props: { stroke: 0 } }],
        ['negative', { props: { stroke: -1 } }],
        ['not a number', { props: { stroke: 'thick' } }],
      ])
    })
  })

  describe('behavior', () => {
    describe('props', () => {
      describe('ui', () => {
        uiTests({
          name: 'icon',
          nodes: ['root'],
          render: viewIcon,
          kept: { root: iconAttrsExclude },
        })
      })
    })

    describe('attrs', () => {
      attrsTests({ name: 'icon', render: viewIcon, kept: iconAttrsExclude })
    })
  })
})
