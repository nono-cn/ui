import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import type { VNodeChild } from 'vue'
import { Kbd, kbdSizes, kbdVariantNames, themeColors, type KbdState } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="kbd-root"]'
const TEXT = '[data-testid="text"]'

type Slots = Record<string, () => VNodeChild>
type Case = [name: string, options: { props?: Record<string, unknown>; slots?: Slots }]

const viewKbd = (props: Record<string, unknown> = {}) => <Kbd shortcut="k" {...props} />

const snapshots = (cases: Case[]) =>
  it.each(cases)('%s', (_, { props, slots }) => {
    expect(mount(Kbd, { props: { shortcut: 'k', ...props }, slots }).html()).toMatchSnapshot()
  })

describe('Kbd', () => {
  describe('snapshots', () => {
    describe('shortcut', () => {
      snapshots([
        ['mod+k', { props: { shortcut: 'mod+k' } }],
        ['none', { props: { shortcut: undefined } }],
        ['empty', { props: { shortcut: '' } }],
      ])
    })

    describe('variant', () => {
      snapshots([
        ...kbdVariantNames.map((variant): Case => [variant, { props: { variant } }]),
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
        ...kbdSizes.map((size): Case => [size, { props: { size } }]),
        ['unknown', { props: { size: 'xxl' } }],
      ])
    })

    describe('slots', () => {
      snapshots([
        ['default', { props: { shortcut: undefined }, slots: { default: () => 'Fn' } }],
        ['default and shortcut', { slots: { default: () => 'Fn' } }],
      ])
    })
  })

  describe('behavior', () => {
    describe('props', () => {
      describe('ui', () => {
        uiTests({ name: 'kbd', nodes: ['root'], render: viewKbd })
      })

      describe('shortcut', () => {
        it('updates the text when it changes', async () => {
          const wrapper = mount(Kbd, { props: { shortcut: 'k' } })

          await wrapper.setProps({ shortcut: 'j' })

          expect(wrapper.text()).toContain('J')
        })
      })
    })

    describe('attrs', () => {
      attrsTests({ name: 'kbd', render: viewKbd })
    })

    describe('slots', () => {
      describe('default', () => {
        it('receives KbdState as slot props', async () => {
          const fallback = await render(() => <Kbd shortcut="mod+k" />)
          const text = fallback.container.querySelector(ROOT)!.textContent
          const { container } = await render(() => (
            <Kbd shortcut="mod+k">
              {{
                default: (props: KbdState) => <span data-testid="text">{props.text}</span>,
              }}
            </Kbd>
          ))

          expect(text).not.toBe('')
          expect(container.querySelector(TEXT)!.textContent).toBe(text)
        })
      })
    })
  })
})
