import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { Kbd, type KbdState } from '@nono/ui'
import kbdShowcases from '@test/packages/components/Kbd/Kbd.showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { matchSpecScenarios } from '@test/shared/specs'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="kbd-root"]'
const TEXT = '[data-testid="text"]'

const viewKbd = (props: Record<string, unknown> = {}) => <Kbd shortcut="k" {...props} />

describe('Kbd', () => {
  describe('showcases', () => {
    snapshotShowcases(kbdShowcases)
    matchSpecScenarios(kbdShowcases, 'kbd')
  })

  describe('behaviors', () => {
    uiTests({ name: 'kbd', nodes: ['root'], render: viewKbd })

    attrsTests({ name: 'kbd', render: viewKbd })

    it('updates the text when the shortcut changes', async () => {
      const wrapper = mount(Kbd, { props: { shortcut: 'k' } })

      await wrapper.setProps({ shortcut: 'j' })

      expect(wrapper.text()).toContain('J')
    })

    it('passes KbdState to the default slot', async () => {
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
