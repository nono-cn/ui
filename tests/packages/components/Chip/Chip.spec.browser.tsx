import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { ref, type VNodeChild } from 'vue'
import { Chip, chipPositions, chipSizes, themeColors } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'

type Slots = Record<string, () => VNodeChild>
type Case = [name: string, options: { props?: Record<string, unknown>; slots?: Slots }]

const INDICATOR = '[data-ui="chip-indicator"]'

const box = () => (
  <span
    style={{
      display: 'block',
      width: '2.5rem',
      height: '2.5rem',
      borderRadius: '50%',
      background: 'gray',
    }}
  />
)

const viewChip = (props: Record<string, unknown> = {}) => <Chip {...props}>{box()}</Chip>

const snapshots = (cases: Case[]) =>
  it.each(cases)('%s', (_, { props, slots = { default: box } }) => {
    expect(mount(Chip, { props, slots }).html()).toMatchSnapshot()
  })

describe('Chip', () => {
  describe('snapshots', () => {
    describe('text', () => {
      snapshots([
        ['none', {}],
        ['string', { props: { text: '99+' } }],
        ['zero', { props: { text: 0 } }],
        ['empty', { props: { text: '' } }],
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
        ...chipSizes.map((size): Case => [size, { props: { size } }]),
        ['unknown', { props: { size: 'xxl' } }],
      ])
    })

    describe('size with text', () => {
      snapshots(chipSizes.map((size): Case => [size, { props: { size, text: 3 } }]))
    })

    describe('position', () => {
      snapshots([
        ...chipPositions.map((position): Case => [position, { props: { position } }]),
        ['unknown', { props: { position: 'center' } }],
      ])
    })

    describe('show', () => {
      snapshots([['false', { props: { show: false } }]])
    })

    describe('inset', () => {
      snapshots(
        chipPositions.map((position): Case => [position, { props: { position, inset: true } }]),
      )
    })

    describe('slots', () => {
      snapshots([
        ['no default', { slots: {} }],
        ['indicator', { slots: { default: box, indicator: () => '!' } }],
      ])
    })
  })

  describe('behavior', () => {
    describe('props', () => {
      describe('show', () => {
        it('removes the indicator and adds it back when it changes', async () => {
          const show = ref(true)
          const screen = await render(() => viewChip({ show: show.value }))
          const indicator = () => screen.container.querySelector(INDICATOR)

          show.value = false
          await expect.poll(indicator).toBeNull()

          show.value = true
          await expect.poll(indicator).not.toBeNull()
        })
      })

      describe('ui', () => {
        uiTests({ name: 'chip', nodes: ['root', 'content', 'indicator'], render: viewChip })
      })
    })

    describe('attrs', () => {
      attrsTests({ name: 'chip', render: viewChip })
    })
  })
})
