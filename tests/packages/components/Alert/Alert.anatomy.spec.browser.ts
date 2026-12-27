import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { mount } from '@ui-sdk/core/testing'
import {
  alert,
  createAlertController,
  type AlertController,
  type AlertOptions,
} from '@/components/Alert/anatomy'

const markup = '<root>Saved <close>Close</close></root>'

describe('Alert anatomy', () => {
  const onOpenChange = vi.fn()
  let view: ReturnType<typeof mount<typeof alert>>
  let controller: AlertController
  let outside: HTMLButtonElement

  const render = (options: AlertOptions = {}, html = markup) => {
    controller = createAlertController()
    view = mount(alert, { onOpenChange, controller, ...options }, html)
  }

  beforeEach(() => {
    onOpenChange.mockClear()
    outside = document.createElement('button')
    outside.id = 'outside'
    document.body.append(outside)
  })

  afterEach(() => {
    view.unmount()
    outside.remove()
  })

  describe('Prop defaultOpen', () => {
    describe('without defaultOpen', () => {
      it('the root is in the page', () => {
        render()
        expect(view.root.isConnected).toBe(true)
      })
    })

    describe('with defaultOpen false', () => {
      it('the root is not in the page', () => {
        render({ defaultOpen: false })
        expect(view.part('root')!.isConnected).toBe(false)
      })
    })
  })

  describe('Prop finalFocus', () => {
    const closeFromInside = async (finalFocus: AlertOptions['finalFocus']) => {
      render({ finalFocus })
      view.part('close')!.focus()
      controller.close()
      await view.settle()
    }

    describe('with finalFocus', () => {
      it('focus is on the element a selector matches', async () => {
        await closeFromInside('#outside')
        expect(document.activeElement).toBe(outside)
      })

      it('focus is on the element given', async () => {
        await closeFromInside(outside)
        expect(document.activeElement).toBe(outside)
      })

      it('focus is on the element a function returns', async () => {
        await closeFromInside(() => outside)
        expect(document.activeElement).toBe(outside)
      })
    })

    describe('with finalFocus none', () => {
      it.each(['none', undefined])('focus is on the page with %s', async (finalFocus) => {
        await closeFromInside(finalFocus)
        expect(document.activeElement).toBe(document.body)
      })
    })

    describe('with finalFocus that finds no element', () => {
      it.each([
        { title: 'a selector that matches nothing', finalFocus: '#missing' },
        { title: 'a function that returns nothing', finalFocus: () => null },
      ])('focus is on the page with $title', async ({ finalFocus }) => {
        await closeFromInside(finalFocus)
        expect(document.activeElement).toBe(document.body)
      })
    })

    describe('with finalFocus and focus outside', () => {
      it('focus stays on that element', async () => {
        render({ finalFocus: '#other' }, `${markup}<button id="other">Other</button>`)
        outside.focus()
        controller.close()
        await view.settle()
        expect(document.activeElement).toBe(outside)
      })
    })
  })

  describe('Emit openChange', () => {
    describe('changed by the controller', () => {
      it.each([
        { method: 'open', defaultOpen: false, open: true },
        { method: 'close', defaultOpen: true, open: false },
        { method: 'toggle', defaultOpen: true, open: false },
      ] as const)(
        'it emits once, with imperative and no event, with $method',
        ({ method, defaultOpen, open }) => {
          render({ defaultOpen })
          controller[method]()
          expect(onOpenChange).toHaveBeenCalledOnce()
          const [value, details] = onOpenChange.mock.lastCall!
          expect(value).toBe(open)
          expect(details.reason).toBe('imperative')
          expect(details.event).toBeUndefined()
        },
      )
    })

    describe('changed by the controller with a cause', () => {
      it.each([
        { method: 'open', defaultOpen: false },
        { method: 'close', defaultOpen: true },
        { method: 'toggle', defaultOpen: true },
      ] as const)('it emits with its reason and event, with $method', ({ method, defaultOpen }) => {
        const event = new MouseEvent('click')
        render({ defaultOpen })
        controller[method]({ reason: 'close-press', event })
        const [, details] = onOpenChange.mock.lastCall!
        expect(details.reason).toBe('close-press')
        expect(details.event).toBe(event)
      })
    })

    describe('canceled by a listener', () => {
      beforeEach(() => {
        render({ finalFocus: outside, onOpenChange: (_, details) => details.cancel() })
        view.part('close')!.focus()
      })

      it('close returns false', () => {
        expect(controller.close()).toBe(false)
      })

      it('focus stays where it is', async () => {
        controller.close()
        await view.settle()
        expect(document.activeElement).toBe(view.part('close'))
      })
    })
  })

  describe('Expose open', () => {
    describe('open a closed alert', () => {
      it('it returns true, and the root is in the page', () => {
        render({ defaultOpen: false })
        expect(controller.open()).toBe(true)
        expect(view.part('root')!.isConnected).toBe(true)
      })
    })

    describe('open an open alert', () => {
      it('it returns false, and emits nothing', () => {
        render()
        expect(controller.open()).toBe(false)
        expect(onOpenChange).not.toHaveBeenCalled()
      })
    })
  })

  describe('Expose close', () => {
    describe('close an open alert', () => {
      it('it returns true, and the root is not in the page', () => {
        render()
        expect(controller.close()).toBe(true)
        expect(view.part('root')!.isConnected).toBe(false)
      })
    })

    describe('close a closed alert', () => {
      it('it returns false, and emits nothing', () => {
        render({ defaultOpen: false })
        expect(controller.close()).toBe(false)
        expect(onOpenChange).not.toHaveBeenCalled()
      })
    })
  })

  describe('Expose toggle', () => {
    describe('toggle', () => {
      it('it closes, and then opens again, and returns true both times', () => {
        render()
        expect(controller.toggle()).toBe(true)
        expect(view.state.open).toBe(false)
        expect(controller.toggle()).toBe(true)
        expect(view.state.open).toBe(true)
      })
    })
  })

  describe('Expose focus', () => {
    describe('focus', () => {
      it('focus is on the close part', () => {
        render()
        controller.focus()
        expect(document.activeElement).toBe(view.part('close'))
      })
    })

    describe('focus without a close part', () => {
      it.each([
        { title: 'no close part', options: {}, html: '<root>Saved</root>' },
        { title: 'a closed alert', options: { defaultOpen: false }, html: markup },
      ])('focus does not move with $title', ({ options, html }) => {
        render(options, html)
        outside.focus()
        controller.focus()
        expect(document.activeElement).toBe(outside)
      })
    })
  })

  describe('Part root', () => {
    describe('with role status', () => {
      it('it is announced as a status', () => {
        render({}, '<root role="status">Saved</root>')
        expect(view.root).toHaveAttribute('role', 'status')
      })
    })

    describe('without role', () => {
      it('it is announced as an alert', () => {
        render()
        expect(view.root).toHaveAttribute('role', 'alert')
      })
    })
  })

  describe('Part close', () => {
    describe('every close part', () => {
      it('it has the type of a plain button', () => {
        render()
        expect(view.part('close')).toHaveAttribute('type', 'button')
      })
    })

    describe('pressed', () => {
      it('the alert closes, and emits once with close-press and the click', async () => {
        render()
        await view.click(view.part('close')!)
        expect(view.state.open).toBe(false)
        expect(onOpenChange).toHaveBeenCalledOnce()
        const [open, details] = onOpenChange.mock.lastCall!
        expect(open).toBe(false)
        expect(details.reason).toBe('close-press')
        expect(details.event.type).toBe('click')
      })
    })
  })
})
