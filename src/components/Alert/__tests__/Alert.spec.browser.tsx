import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import { defineComponent, ref } from 'vue'
import { Alert, provideLocale, type AlertExpose } from '@nono/ui'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'

const ROOT = '[data-ui="alert-root"]'
const CLOSE_BUTTON = '[data-ui="alert-close-button"]'

async function renderWithInputs(props: Record<string, unknown> = {}) {
  let expose: AlertExpose | undefined
  const screen = await render(() => (
    <div>
      <input id="target" />
      <input id="other" />
      <Alert
        ref={(value) => (expose = value as unknown as AlertExpose)}
        label="Saved"
        closable
        {...props}
      />
    </div>
  ))
  const closeButton = screen.container.querySelector<HTMLElement>(CLOSE_BUTTON)!
  const root = () => screen.container.querySelector(ROOT)
  return { closeButton, root, expose: () => expose! }
}

async function closeFromKeyboard(closeButton: HTMLElement) {
  closeButton.focus()
  await userEvent.keyboard('{Enter}')
}

function withExitTransition() {
  const style = document.createElement('style')
  // The test setup turns transitions off; the exit fade makes the root inert while it runs.
  style.textContent = `${ROOT} { transition-duration: 150ms !important; }`
  beforeAll(() => document.head.append(style))
  afterAll(() => style.remove())
}

describe('Alert', () => {
  describe('props', () => {
    describe('closeButton', () => {
      it('is named with the close message', async () => {
        const WithMessages = defineComponent((_, { slots }) => {
          provideLocale('en', { messages: { close: 'close-message' } })
          return () => slots.default?.()
        })
        const screen = await render(() => (
          <WithMessages>
            <Alert label="Saved" closable />
          </WithMessages>
        ))

        expect(screen.container.querySelector(CLOSE_BUTTON)!.getAttribute('aria-label')).toBe(
          'close-message',
        )
      })

      it('keeps closing when onClick is passed', async () => {
        const onClick = vi.fn()
        const { closeButton, root } = await renderWithInputs({ closeButton: { onClick } })

        await userEvent.click(closeButton)

        await expect.poll(root).toBeNull()
      })
    })

    describe('finalFocus', () => {
      withExitTransition()

      it('focuses the element that matches a selector', async () => {
        const { closeButton, root } = await renderWithInputs({ finalFocus: '#target' })

        await closeFromKeyboard(closeButton)

        await expect.poll(root).toBeNull()
        await expect.poll(() => document.activeElement?.id).toBe('target')
      })

      it('focuses the element a function returns', async () => {
        const { closeButton, root } = await renderWithInputs({
          finalFocus: () => document.getElementById('other'),
        })

        await closeFromKeyboard(closeButton)

        await expect.poll(root).toBeNull()
        await expect.poll(() => document.activeElement?.id).toBe('other')
      })

      it('does not move focus without finalFocus', async () => {
        const { closeButton, root } = await renderWithInputs()

        await closeFromKeyboard(closeButton)

        await expect.poll(root).toBeNull()
        expect(document.activeElement).toBe(document.body)
      })

      it('does not move focus that was outside the alert', async () => {
        const { root, expose } = await renderWithInputs({ finalFocus: '#target' })
        document.getElementById('other')!.focus()

        expose().close()

        await expect.poll(root).toBeNull()
        expect(document.activeElement?.id).toBe('other')
      })
    })
  })

  describe('emits', () => {
    describe('close', () => {
      it('is emitted once when the close button is pressed', async () => {
        const onClose = vi.fn()
        const { closeButton, root } = await renderWithInputs({ onClose })

        await userEvent.click(closeButton)

        await expect.poll(root).toBeNull()
        expect(onClose).toHaveBeenCalledOnce()
      })

      it('is not emitted when the parent sets open to false', async () => {
        const onClose = vi.fn()
        const open = ref(true)
        const screen = await render(() => (
          <Alert label="Saved" closable open={open.value} onClose={onClose} />
        ))

        open.value = false

        await expect.poll(() => screen.container.querySelector(ROOT)).toBeNull()
        expect(onClose).not.toHaveBeenCalled()
      })
    })
  })
})
