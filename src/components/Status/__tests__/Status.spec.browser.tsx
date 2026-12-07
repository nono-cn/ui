import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Status, statusSizes, themeColors } from '@nono/ui'
import { attrsTests, uiTests } from '@test/shared/ui'
import { Part } from '@test/showcase/Part'
import { showcase } from '@test/showcase/showcase'

const ROOT = '[data-ui="status-root"]'

const colors = [...themeColors, '#db2777']
const fallbacks: [string, Record<string, unknown>][] = [
  ['default', {}],
  ["size 'xxl'", { size: 'xxl' }],
  ["color ''", { color: '' }],
]

const view = (props: Record<string, unknown>) => <Status pulse icon="plus" {...props} />

async function renderStatus(props: Record<string, unknown> = {}) {
  const screen = await render(() => <Status {...props} />)

  return { root: screen.container.querySelector(ROOT)! }
}

describe('Status', () => {
  showcase({
    stories: {
      Colors: () =>
        colors.map((color) => (
          <Part name={color} caption>
            <Status color={color} />
          </Part>
        )),
      Sizes: () =>
        statusSizes.map((size) => (
          <Part name={size} caption>
            <Status color="info" size={size} />
          </Part>
        )),
      Icon: () =>
        statusSizes.map((size) => (
          <Part name={size} caption>
            <Status color="primary" size={size} icon="plus" />
          </Part>
        )),
      Slot: () => (
        <Part name="slot" caption>
          <Status color="success" size="xl">
            <span style={{ fontSize: '0.5rem', lineHeight: 1 }}>1</span>
          </Status>
        </Part>
      ),
      Pulse: () => (
        <Part name="pulse" caption>
          <Status
            color="success"
            pulse
            ui={{ ping: () => ({ class: 'animate-none scale-200' }) }}
          />
        </Part>
      ),
      Fallbacks: () =>
        fallbacks.map(([name, props]) => (
          <Part name={name} caption>
            <Status {...props} />
          </Part>
        )),
    },
  })

  describe('props', () => {
    describe('ui', () => {
      uiTests({ name: 'status', nodes: ['root', 'ping', 'icon'], render: view })
    })
  })

  describe('attrs', () => {
    attrsTests({ name: 'status', render: view })

    describe('aria-label', () => {
      it('hides the dot without an accessible name', async () => {
        const { root } = await renderStatus()

        expect(root.getAttribute('aria-hidden')).toBe('true')
        expect(root.hasAttribute('role')).toBe(false)
      })

      it.each([
        ['aria-label', { 'aria-label': 'Online' }],
        ['aria-labelledby', { 'aria-labelledby': 'label' }],
        ['aria-label in ui.root', { ui: { root: () => ({ 'aria-label': 'Online' }) } }],
      ])('exposes the dot as an image with %s', async (_, props) => {
        const { root } = await renderStatus(props)

        expect(root.hasAttribute('aria-hidden')).toBe(false)
        expect(root.getAttribute('role')).toBe('img')
      })
    })
  })
})
