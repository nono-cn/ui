import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import type { VNodeChild } from 'vue'
import { Status, statusSizes, themeColors } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'

type Slots = Record<string, () => VNodeChild>
type Case = [name: string, options: { props?: Record<string, unknown>; slots?: Slots }]

const icon = 'check'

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

const viewStatus = (props: Record<string, unknown> = {}) => <Status pulse icon={icon} {...props} />

const snapshots = (cases: Case[]) =>
  it.each(cases)('%s', (_, options) => {
    expect(mount(Status, options).html()).toMatchSnapshot()
  })

describe('Status', () => {
  describe('snapshots', () => {
    describe('color', () => {
      snapshots([
        ...themeColors.map((color): Case => [color, { props: { color } }]),
        ['custom token', { props: { color: 'custom' } }],
        ['not a token', { props: { color: '#db2777' } }],
      ])
    })

    describe('size', () => {
      snapshots([
        ...statusSizes.map((size): Case => [size, { props: { size } }]),
        ['unknown', { props: { size: 'xxl' } }],
      ])
    })

    describe('pulse', () => {
      snapshots([['pulse', { props: { pulse: true } }]])
    })

    describe('icon', () => {
      snapshots([['icon', { props: { icon } }]])
    })

    describe('slots', () => {
      snapshots([
        ['default', { slots: { default: dot } }],
        ['default and icon', { props: { icon }, slots: { default: dot } }],
      ])
    })

    describe('aria', () => {
      snapshots([
        ['aria-label', { props: { 'aria-label': 'Online' } }],
        ['aria-labelledby', { props: { 'aria-labelledby': 'label' } }],
        ['aria-label in ui.root', { props: { ui: { root: () => ({ 'aria-label': 'Online' }) } } }],
      ])
    })
  })

  describe('behavior', () => {
    describe('props', () => {
      describe('ui', () => {
        uiTests({ name: 'status', nodes: ['root', 'ping', 'icon'], render: viewStatus })
      })
    })

    describe('attrs', () => {
      attrsTests({ name: 'status', render: viewStatus })
    })
  })
})
