import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { Icon, iconSizes, themeColors, type IconProps } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'

type Case = [name: string, options: { props: Record<string, unknown> }]

const viewIcon = (props: Record<string, unknown> = {}) => <Icon name="check" {...props} />

const snapshots = (cases: Case[]) =>
  it.each(cases)('renders %s correctly', (_, { props }) => {
    expect(
      mount(Icon, { props: { name: 'check', ...props } as IconProps }).html(),
    ).toMatchSnapshot()
  })

describe('Icon', () => {
  describe('snapshots', () => {
    describe('name', () => {
      snapshots([
        ['with name', { props: {} }],
        ['with an unknown name', { props: { name: 'unknown' } }],
      ])
    })

    describe('size', () => {
      snapshots([
        ...iconSizes.map((size): Case => [`with size ${size}`, { props: { size } }]),
        ['with an unknown size', { props: { size: 'xxl' } }],
      ])
    })

    describe('color', () => {
      snapshots([
        ...themeColors.map((color): Case => [`with color ${color}`, { props: { color } }]),
        ['with a custom color token', { props: { color: 'custom' } }],
        ['with a color that is not a token', { props: { color: '#db2777' } }],
        ['with a blank color', { props: { color: '  ' } }],
      ])
    })

    describe('stroke', () => {
      snapshots([
        ['with stroke', { props: { stroke: 1.5 } }],
        ['with a numeric string stroke', { props: { stroke: '3' } }],
        ['with stroke 0', { props: { stroke: 0 } }],
        ['with a negative stroke', { props: { stroke: -1 } }],
        ['with a stroke that is not a number', { props: { stroke: 'thick' } }],
      ])
    })

    describe('aria-hidden', () => {
      snapshots([
        ['with aria-label', { props: { 'aria-label': 'Done' } }],
        ['with aria-labelledby', { props: { 'aria-labelledby': 'label' } }],
        [
          'with aria-label in ui.root',
          { props: { ui: { root: () => ({ 'aria-label': 'Done' }) } } },
        ],
      ])
    })
  })

  describe('behavior', () => {
    describe('props', () => {
      describe('ui', () => {
        uiTests({ name: 'icon', nodes: ['root'], render: viewIcon })
      })
    })

    describe('attrs', () => {
      attrsTests({ name: 'icon', render: viewIcon })
    })
  })
})
