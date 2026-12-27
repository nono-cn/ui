import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import { defineComponent, ref } from 'vue'
import {
  Alert,
  Button,
  Icon,
  iconAttrsExclude,
  provideLocale,
  type AlertProps,
  type ButtonProps,
  type IconName,
} from '@nono/ui'
import {
  AlertAction,
  AlertClose,
  AlertDescription,
  AlertRoot,
  AlertTitle,
} from '@/components/Alert/anatomy'
import { expectFill } from '@test/shared/colors'
import { focused, one } from '@test/shared/dom'
import { received } from '@test/shared/received'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="alert-root"]'
const LEADING = '[data-ui="alert-leading"]'
const ICON = '[data-ui="alert-icon"]'
const LABEL = '[data-ui="alert-label"]'
const DESCRIPTION = '[data-ui="alert-description"]'
const ACTION = '[data-ui="alert-action"]'
const CLOSE = '[data-ui="alert-close"]'
const CLOSE_BUTTON = '[data-ui="alert-close-button"]'
const DISMISS = '[data-testid="dismiss"]'

const label = 'Heads up!'
const description = 'Your report is up to date.'

const cause = { reason: 'close-press', event: new MouseEvent('click') } as const

const viewAlert = (props: Record<string, unknown> = {}) => (
  <Alert label={label} description={description} icon="info" closable {...props} />
)

const viewCloseSlot = (props: Record<string, unknown> = {}) => (
  <Alert label={label} {...props}>
    {{
      close: () => [<button data-testid="dismiss">Dismiss</button>, <button>Not now</button>],
    }}
  </Alert>
)

const renderExposed = async (props: Record<string, unknown> = {}) => {
  const expose = ref<InstanceType<typeof Alert>>()
  const onOpenChange = vi.fn()
  await render(() => <Alert label={label} {...props} onOpenChange={onOpenChange} ref={expose} />)
  return { alert: expose.value!, onOpenChange }
}

describe('Alert', () => {
  describe('Ui', () => {
    uiTests({
      name: 'alert',
      nodes: ['root', 'leading', 'icon', 'label', 'description', 'action', 'close'],
      render: viewAlert,
      kept: { icon: iconAttrsExclude },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'alert', render: viewAlert })
  })

  describe('Base', () => {
    describe('every alert', () => {
      beforeEach(async () => {
        await render(viewAlert())
      })

      it('its root is AlertRoot, a div', () => {
        expect(received(ROOT, AlertRoot)).toBeDefined()
        expect(one(ROOT)!.tagName).toBe('DIV')
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      it('the label is AlertTitle, a div that shows Heads up!', async () => {
        await render(Alert, { props: { label } })
        expect(received(LABEL, AlertTitle)).toBeDefined()
        expect(one(LABEL)!.tagName).toBe('DIV')
        expect(one(LABEL)!.textContent).toBe('Heads up!')
      })
    })

    describe('with label empty', () => {
      it.each(['', undefined])('there is no label with %j', async (value) => {
        await render(Alert, { props: { label: value } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(LABEL)).toBeNull()
      })
    })
  })

  describe('Prop description', () => {
    describe('with description', () => {
      it('the description is AlertDescription, a div that shows Your report is up to date.', async () => {
        await render(Alert, { props: { description } })
        expect(received(DESCRIPTION, AlertDescription)).toBeDefined()
        expect(one(DESCRIPTION)!.tagName).toBe('DIV')
        expect(one(DESCRIPTION)!.textContent).toBe('Your report is up to date.')
      })
    })

    describe('with description empty', () => {
      it.each(['', undefined])('there is no description with %j', async (value) => {
        await render(Alert, { props: { description: value } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(DESCRIPTION)).toBeNull()
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      it('the info icon shows in a span before the text', async () => {
        await render(Alert, { props: { icon: 'info', label } })
        expect(one(LEADING)!.tagName).toBe('SPAN')
        expect(one(LEADING)!.nextElementSibling).toBe(one(LABEL))
        expect(one(LEADING)).toContainElement(one(ICON) as HTMLElement)
        expect(received(ICON, Icon)).toMatchObject({ props: { name: 'info' } })
      })
    })

    describe('with icon empty', () => {
      it.each(['', undefined])('there is no icon with %j', async (icon) => {
        await render(Alert, { props: { icon: icon as IconName | undefined, label } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(LEADING)).toBeNull()
      })
    })
  })

  describe('Prop variant', () => {
    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like soft with %s', async (variant) => {
        const unknown = (await render(viewAlert({ variant }))).container
        const soft = (await render(viewAlert({ variant: 'soft' }))).container
        expect(unknown.innerHTML).toBe(soft.innerHTML)
      })
    })

    describe('with variant and closable', () => {
      it.each([
        { variant: 'solid', expected: 'solid' },
        { variant: 'ghost', expected: 'soft' },
      ])('the close button is $expected with $variant', async ({ variant, expected }) => {
        await render(viewAlert({ variant }))
        expect(received(CLOSE_BUTTON, Button)).toMatchObject({ props: { variant: expected } })
      })
    })
  })

  describe('Prop color', () => {
    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777', 'missing'])(
        'it looks like primary with %j',
        async (color) => {
          await render(viewAlert({ color }))
          expectFill(one(ROOT)!, 'alert', 'primary')
        },
      )
    })

    describe('with color and closable', () => {
      it('the close button is in the error color', async () => {
        await render(viewAlert({ color: 'error' }))
        expect(received(CLOSE_BUTTON, Button)).toMatchObject({ props: { color: 'error' } })
      })
    })
  })

  describe('Prop closable', () => {
    describe('with closable', () => {
      beforeEach(async () => {
        const LocalizedAlert = defineComponent(() => {
          provideLocale('en', { messages: { close: 'close-message' } })
          return () => <Alert label={label} closable />
        })
        await render(LocalizedAlert)
      })

      it('the close box is a span inside AlertAction, a div', () => {
        expect(received(CLOSE, AlertAction)).toBeDefined()
        expect(one(ACTION)!.tagName).toBe('DIV')
        expect(one(CLOSE)!.tagName).toBe('SPAN')
      })

      it('the close button is AlertClose, inside that box', () => {
        expect(received(CLOSE_BUTTON, AlertClose)).toBeDefined()
        expect(one(CLOSE)).toContainElement(one(CLOSE_BUTTON) as HTMLElement)
      })

      it('it is an extra small, round Button with only the x icon', () => {
        expect(received(CLOSE_BUTTON, Button)).toMatchObject({
          props: { size: 'xs', variant: 'soft', icon: 'x', label: undefined },
          attrs: { class: 'rounded-full' },
        })
      })

      it("it is named with the locale's close text", () => {
        expect(received(CLOSE_BUTTON, Button)).toMatchObject({
          attrs: { 'aria-label': 'close-message' },
        })
      })
    })

    describe('without closable', () => {
      it.each([false, undefined])('there is no close box with %s', async (closable) => {
        await render(Alert, { props: { label, closable } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(CLOSE)).toBeNull()
      })
    })

    describe('with closable and closeButton', () => {
      const closeButton: ButtonProps = {
        icon: 'check',
        variant: 'solid',
        color: 'neutral',
        size: 'sm',
      }

      it('the close button takes those props over its own', async () => {
        await render(viewAlert({ closeButton }))
        expect(received(CLOSE_BUTTON, Button)).toMatchObject({ props: closeButton })
      })
    })
  })

  describe('Prop defaultOpen', () => {
    describe('with defaultOpen', () => {
      it('AlertRoot receives it', async () => {
        await render(Alert, { props: { label, defaultOpen: true } })
        expect(received(ROOT, AlertRoot)).toMatchObject({ props: { defaultOpen: true } })
      })
    })
  })

  describe('Prop finalFocus', () => {
    describe('with finalFocus', () => {
      it('AlertRoot receives it', async () => {
        await render(Alert, { props: { label, finalFocus: '#target' } })
        expect(received(ROOT, AlertRoot)).toMatchObject({ props: { finalFocus: '#target' } })
      })
    })
  })

  describe('Emit openChange', () => {
    describe('openChange', () => {
      it('the alert emits it once, with the same values', async () => {
        const onOpenChange = vi.fn()
        await render(viewAlert({ onOpenChange }))
        await userEvent.click(one(CLOSE_BUTTON)!)
        expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(false, expect.anything())
      })
    })
  })

  describe('Slot icon', () => {
    describe('with icon slot', () => {
      it.each<AlertProps>([{ icon: 'info' }, { icon: undefined }])(
        "the slot content shows in the icon's box, in place of the icon, with icon $icon",
        async (props) => {
          await render(() => <Alert {...props}>{{ icon: () => <b>Slot</b> }}</Alert>)
          expect(one(LEADING)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot label', () => {
    describe('with label slot', () => {
      it.each<AlertProps>([{ label }, { label: undefined }])(
        'the slot content shows in the label, in place of its text, with label $label',
        async (props) => {
          await render(() => <Alert {...props}>{{ label: () => <b>Slot</b> }}</Alert>)
          expect(one(LABEL)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot description', () => {
    describe('with description slot', () => {
      it.each<AlertProps>([{ description }, { description: undefined }])(
        'the slot content shows in the description, in place of its text, with description $description',
        async (props) => {
          await render(() => <Alert {...props}>{{ description: () => <b>Slot</b> }}</Alert>)
          expect(one(DESCRIPTION)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot close', () => {
    describe('with close slot', () => {
      beforeEach(async () => {
        await render(viewCloseSlot({ closable: true }))
      })

      it('only its first element shows in the close box, in place of the close button', () => {
        expect([...one(CLOSE)!.children]).toEqual([one(DISMISS)])
      })

      it('pressing it closes the alert', async () => {
        await userEvent.click(one(DISMISS)!)
        await expect.poll(() => one(ROOT)).toBeNull()
      })
    })

    describe('with close slot without closable', () => {
      it.each([false, undefined])('the slot does not render with %s', async (closable) => {
        await render(viewCloseSlot({ closable }))
        expect(one(ROOT)).not.toBeNull()
        expect(one(DISMISS)).toBeNull()
      })
    })
  })

  describe('Expose open, close, toggle and focus', () => {
    describe('the methods of the anatomy', () => {
      it.each([
        { method: 'open', defaultOpen: false, open: true },
        { method: 'close', defaultOpen: true, open: false },
        { method: 'toggle', defaultOpen: true, open: false },
      ] as const)('$method reaches it, with its cause', async ({ method, defaultOpen, open }) => {
        const { alert, onOpenChange } = await renderExposed({ defaultOpen })
        alert[method](cause)
        expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(open, expect.objectContaining(cause))
      })

      it('focus reaches it', async () => {
        const { alert } = await renderExposed({ closable: true })
        alert.focus()
        expect(focused(CLOSE_BUTTON)).toBe(true)
      })
    })
  })
})
