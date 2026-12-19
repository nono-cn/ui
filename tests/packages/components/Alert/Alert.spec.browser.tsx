import { describe, expect, it, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import { defineComponent, ref } from 'vue'
import {
  Alert,
  alertRootAttrsExclude,
  alertVariantNames,
  iconAttrsExclude,
  provideLocale,
  themeColors,
} from '@nono/ui'
import type { AlertExpose, AlertFinalFocus, ButtonProps } from '@nono/ui'
import { reactivityTests } from '@test/shared/reactivity'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot, slotDot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="alert-root"]'
const CLOSE = '[data-ui="alert-close-button"]'

const label = 'Heads up!'
const description = 'You can add components to your app using the CLI.'
const icon = 'info'
const complete = { label, description, icon } as const

const viewAlert = (props: Record<string, unknown> = {}) => (
  <Alert {...complete} closable {...props} />
)

const closeButton = () => document.querySelector<HTMLElement>(CLOSE)!
const isShown = () => document.querySelector(ROOT) !== null

const LocaleProvider = defineComponent({
  setup(_, { slots }) {
    provideLocale('en', { messages: { close: 'close-message' } })
    return () => slots.default?.()
  },
})

describe('Alert', () => {
  describe('showcases', () => {
    snapshotShowcases(Alert, [
      // Default
      ['every alert', { props: { label, description } }],
      // Label
      ['with label', { props: { label } }],
      ['with label empty', { props: { label: '', description } }],
      // Description
      ['with description', { props: { description } }],
      ['with description empty', { props: { label, description: '' } }],
      // Icon
      ['with icon', { props: { label, description, icon } }],
      ['with icon empty', { props: { label, description, icon: '' } }],
      // Variant
      ...alertVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { ...complete, closable: true, variant } },
      ]),
      ['with variant unknown', { props: { ...complete, closable: true, variant: 'ghost' } }],
      // Color
      ...themeColors.map((color): Showcase => [
        `with color ${color}`,
        { props: { label, closable: true, color } },
      ]),
      ['with color custom token', { props: { label, closable: true, color: 'custom' } }],
      ['with color not a token', { props: { label, closable: true, color: '#db2777' } }],
      // Closable
      ['with closable', { props: { label, description, closable: true } }],
      ['without closable', { props: { label, description, closable: false } }],
      [
        'with closable and closeButton',
        {
          props: {
            label,
            description,
            closable: true,
            closeButton: { label: 'Dismiss', icon: 'check', variant: 'outline', size: 'sm' },
          },
        },
      ],
      // Slots
      ['with icon slot', { props: { label, description }, slots: { icon: slotDot('icon') } }],
      ['with label slot', { props: { description }, slots: { label: slot('label') } }],
      ['with description slot', { props: { label }, slots: { description: slot('description') } }],
      [
        'with close slot',
        { props: { label, description, closable: true }, slots: { close: slotDot('close') } },
      ],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'alert',
      nodes: ['root', 'leading', 'icon', 'label', 'description', 'action'],
      render: viewAlert,
      kept: { root: alertRootAttrsExclude, icon: iconAttrsExclude },
    })
    attrsTests({ name: 'alert', render: viewAlert, kept: alertRootAttrsExclude })
    reactivityTests({ render: viewAlert, changes: { open: [true, false] } })

    // Model
    it('emits update:open with false and hides when the close button is pressed', async () => {
      const onUpdate = vi.fn()
      await render(() => <Alert {...complete} closable onUpdate:open={onUpdate} />)

      await userEvent.click(closeButton())

      expect(onUpdate.mock.calls).toEqual([[false]])
      await expect.poll(isShown).toBe(false)
    })

    it('follows open, and only open', async () => {
      const open = ref(true)
      await render(() => <Alert {...complete} closable open={open.value} />)

      await userEvent.click(closeButton())
      expect(isShown()).toBe(true)

      open.value = false
      await expect.poll(isShown).toBe(false)

      open.value = true
      await expect.poll(isShown).toBe(true)
    })

    // Events
    it('emits close with close-press and the click when the close button is pressed', async () => {
      const onClose = vi.fn()
      await render(() => <Alert {...complete} closable onClose={onClose} />)

      await userEvent.click(closeButton())

      expect(onClose.mock.calls).toEqual([
        [{ reason: 'close-press', event: expect.any(MouseEvent) }],
      ])
    })

    it('does not emit close when open turns false from the parent', async () => {
      const onClose = vi.fn()
      const open = ref(true)
      await render(() => <Alert {...complete} open={open.value} onClose={onClose} />)

      open.value = false

      await expect.poll(isShown).toBe(false)
      expect(onClose).not.toHaveBeenCalled()
    })

    it('closes even when closeButton has its own click listener', async () => {
      const onClick = vi.fn()
      const onClose = vi.fn()
      await render(() => (
        <Alert {...complete} closable closeButton={{ onClick } as ButtonProps} onClose={onClose} />
      ))

      await userEvent.click(closeButton())

      expect(onClose).toHaveBeenCalledOnce()
      await expect.poll(isShown).toBe(false)
    })

    // Slot props
    it('gives the close slot a close that hides the alert and emits close', async () => {
      const onClose = vi.fn()
      const screen = await render(() => (
        <Alert {...complete} closable onClose={onClose}>
          {{
            close: ({ close }: { close: () => void }) => <button onClick={close}>Dismiss</button>,
          }}
        </Alert>
      ))

      await screen.getByRole('button', { name: 'Dismiss' }).click()

      expect(onClose.mock.calls).toEqual([[expect.objectContaining({ reason: 'close-press' })]])
      await expect.poll(isShown).toBe(false)
    })

    // Expose
    it('exposes close, open, setOpen and isOpen', async () => {
      const expose = ref<AlertExpose>()
      const onClose = vi.fn()
      await render(() => <Alert ref={expose} {...complete} onClose={onClose} />)

      expect(expose.value!.isOpen()).toBe(true)
      expect(expose.value!.open()).toBe(false)
      expect(expose.value!.close()).toBe(true)

      expect(expose.value!.isOpen()).toBe(false)
      expect(onClose.mock.calls).toEqual([[{ reason: 'imperative', event: undefined }]])
      await expect.poll(isShown).toBe(false)

      expect(expose.value!.setOpen(true)).toBe(true)
      await expect.poll(isShown).toBe(true)
    })

    // Focus
    it.each([
      ['a selector', () => '#next'],
      ['an element', () => document.querySelector<HTMLElement>('#next')!],
      ['a function', () => () => document.querySelector<HTMLElement>('#next')],
    ])('moves focus to finalFocus as %s when it closes with focus inside', async (_, target) => {
      const finalFocus = ref<AlertFinalFocus>()
      await render(() => (
        <div>
          <Alert {...complete} closable finalFocus={finalFocus.value} />
          <button id="next">Next</button>
        </div>
      ))
      finalFocus.value = target()

      await userEvent.click(closeButton())

      await expect.element(page.getByRole('button', { name: 'Next' })).toHaveFocus()
    })

    // Localization
    it('names the close button with the close message of the locale', async () => {
      await render(() => (
        <LocaleProvider>
          <Alert {...complete} closable closeButton={{ label: 'Dismiss' }} />
        </LocaleProvider>
      ))

      expect(closeButton().getAttribute('aria-label')).toBe('close-message')
    })
  })
})
