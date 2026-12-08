import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import type { VNodeChild } from 'vue'
import { Badge, badgeSizes, badgeVariantNames, themeColors } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'

type Slots = Record<string, () => VNodeChild>
type Case = [name: string, options: { props?: Record<string, unknown>; slots?: Slots }]

const icon = 'heart'
const trailingIcon = 'chevronDown'

const dot = () => (
  <span
    data-testid="dot"
    style={{
      display: 'inline-block',
      width: '0.5em',
      height: '0.5em',
      borderRadius: '50%',
      background: 'white',
    }}
  />
)

const viewBadge = (props: Record<string, unknown> = {}) => (
  <Badge label="Badge" icon={icon} trailingIcon={trailingIcon} {...props} />
)

const snapshots = (cases: Case[]) =>
  it.each(cases)('%s', (_, { props, slots }) => {
    expect(mount(Badge, { props: { label: 'Badge', ...props }, slots }).html()).toMatchSnapshot()
  })

describe('Badge', () => {
  describe('snapshots', () => {
    describe('label', () => {
      snapshots([
        ['label', {}],
        ['none', { props: { label: undefined } }],
        ['empty', { props: { label: '' } }],
      ])
    })

    describe('variant', () => {
      snapshots([
        ...badgeVariantNames.map((variant): Case => [variant, { props: { variant } }]),
        ['unknown', { props: { variant: 'ghost' } }],
      ])
    })

    describe('color', () => {
      snapshots([
        ...themeColors.map((color): Case => [color, { props: { color } }]),
        ['custom token', { props: { color: 'custom' } }],
        ['not a token', { props: { color: '#db2777' } }],
      ])
    })

    describe('size', () => {
      snapshots([
        ...badgeSizes.map((size): Case => [size, { props: { icon, trailingIcon, size } }]),
        ['unknown', { props: { icon, trailingIcon, size: 'xxl' } }],
      ])
    })

    describe('icon', () => {
      snapshots([
        ['icon', { props: { icon } }],
        ['only icon', { props: { label: undefined, icon } }],
      ])
    })

    describe('trailingIcon', () => {
      snapshots([
        ['trailingIcon', { props: { trailingIcon } }],
        ['only trailingIcon', { props: { label: undefined, trailingIcon } }],
      ])
    })

    describe('slots', () => {
      snapshots([
        ['default', { props: { label: undefined }, slots: { default: () => 'Slot' } }],
        ['default and label', { slots: { default: () => 'Slot' } }],
        ['leading', { slots: { leading: dot } }],
        ['leading and icon', { props: { icon }, slots: { leading: dot } }],
        ['trailing', { slots: { trailing: dot } }],
        ['trailing and trailingIcon', { props: { trailingIcon }, slots: { trailing: dot } }],
      ])
    })
  })

  describe('behavior', () => {
    describe('props', () => {
      describe('ui', () => {
        uiTests({
          name: 'badge',
          nodes: ['root', 'leading', 'leadingIcon', 'label', 'trailing', 'trailingIcon'],
          render: viewBadge,
        })
      })
    })

    describe('attrs', () => {
      attrsTests({ name: 'badge', render: viewBadge })
    })
  })
})
