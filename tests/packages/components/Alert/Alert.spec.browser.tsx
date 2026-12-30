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
  themeColors,
  type AlertProps,
  type ButtonProps,
  type IconName,
} from '@nono/ui'
import { AlertClose, AlertDescription, AlertRoot, AlertTitle } from '@/components/Alert/anatomy'
import { customTokens, expectFill, expectTokens } from '@test/shared/colors'
import { focused, one } from '@test/shared/dom'
import { received } from '@test/shared/received'
import {
  alpha,
  expectFullWidth,
  expectSameSize,
  expectStyle,
  radius,
  spacing,
  text,
  weight,
} from '@test/shared/styles'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="alert-root"]'
const LEADING = '[data-ui="alert-leading"]'
const ICON = '[data-ui="alert-icon"]'
const LABEL = '[data-ui="alert-label"]'
const DESCRIPTION = '[data-ui="alert-description"]'
const CLOSE = '[data-ui="alert-close"]'
const CLOSE_BUTTON = '[data-ui="alert-close-button"]'
const DISMISS = '[data-testid="dismiss"]'

const viewAlert = (props: Record<string, unknown> = {}) => (
  <Alert
    label="Heads up!"
    description="Your report is up to date."
    icon="info"
    closable
    {...props}
  />
)

const viewCloseSlot = (props: Record<string, unknown> = {}) => (
  <Alert label="Heads up!" {...props}>
    {{
      close: () => [<button data-testid="dismiss">Dismiss</button>, <button>Not now</button>],
    }}
  </Alert>
)

const renderExposed = async (props: Record<string, unknown> = {}) => {
  const expose = ref<InstanceType<typeof Alert>>()
  const onOpenChange = vi.fn()
  await render(() => viewAlert({ ...props, onOpenChange, ref: expose }))
  return { alert: expose.value!, onOpenChange }
}

describe('Alert', () => {
  describe('Ui', () => {
    uiTests({
      name: 'alert',
      nodes: ['root', 'leading', 'icon', 'label', 'description', 'close'],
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

      it('it is full width', () => {
        expectFullWidth(ROOT)
      })

      it('it has a border and rounded corners', () => {
        expect(one(ROOT)).toHaveStyle({ borderStyle: 'solid', borderWidth: '1px' })
        expectStyle(ROOT, { borderRadius: radius('lg') })
      })

      it('it has padding, wider at the sides', () => {
        expectStyle(ROOT, { paddingInline: spacing(4), paddingBlock: spacing(3) })
      })

      it('its text is small', () => {
        expectStyle(ROOT, { fontSize: text('sm') })
      })

      it('its content sits in a grid, aligned to the top', () => {
        expect(one(ROOT)).toHaveStyle({ display: 'grid', alignItems: 'flex-start' })
      })

      it('its columns are the icon, the text and the close button', () => {
        expectStyle(ROOT, { gridTemplateColumns: 'auto 1fr auto' })
      })

      it('there is a small gap between its rows', () => {
        expectStyle(ROOT, { rowGap: spacing(0.5) })
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      beforeEach(async () => {
        await render(viewAlert({ label: 'Heads up!' }))
      })

      it('the label is AlertTitle, a div that shows Heads up!', () => {
        expect(received(LABEL, AlertTitle)).toBeDefined()
        expect(one(LABEL)!.tagName).toBe('DIV')
        expect(one(LABEL)!.textContent).toBe('Heads up!')
      })

      it('it sits in the text column', () => {
        expect(one(LABEL)).toHaveStyle({ gridColumnStart: '2' })
      })

      it('its text is medium weight', () => {
        expectStyle(LABEL, { fontWeight: weight('medium') })
      })
    })

    describe('with label that does not fit', () => {
      it('the label stays on one line and ends in an ellipsis', async () => {
        await render(viewAlert())
        expect(one(LABEL)).toHaveStyle({
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        })
      })
    })

    describe('with label empty', () => {
      it.each(['', undefined])('there is no label with %j', async (label) => {
        await render(viewAlert({ label }))
        expect(one(ROOT)).not.toBeNull()
        expect(one(LABEL)).toBeNull()
      })
    })
  })

  describe('Prop description', () => {
    describe('with description', () => {
      beforeEach(async () => {
        await render(viewAlert({ description: 'Your report is up to date.' }))
      })

      it('the description is AlertDescription, a div that shows Your report is up to date.', () => {
        expect(received(DESCRIPTION, AlertDescription)).toBeDefined()
        expect(one(DESCRIPTION)!.tagName).toBe('DIV')
        expect(one(DESCRIPTION)!.textContent).toBe('Your report is up to date.')
      })

      it('it sits in the text column, below the label', () => {
        expect(one(DESCRIPTION)).toHaveStyle({ gridColumnStart: '2' })
        expect(one(LABEL)!.nextElementSibling).toBe(one(DESCRIPTION))
      })

      it('it is at 80% of the text color', () => {
        expectStyle(DESCRIPTION, { color: 'color-mix(in oklab, currentcolor 80%, transparent)' })
      })

      it('a word too long for the column breaks instead of widening it', () => {
        expect(one(DESCRIPTION)).toHaveStyle({ minWidth: '0px', overflowWrap: 'break-word' })
      })
    })

    describe('with description empty', () => {
      it.each(['', undefined])('there is no description with %j', async (description) => {
        await render(viewAlert({ description }))
        expect(one(ROOT)).not.toBeNull()
        expect(one(DESCRIPTION)).toBeNull()
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      beforeEach(async () => {
        await render(viewAlert({ icon: 'info' }))
      })

      it('the info icon shows in a span before the text', () => {
        expect(one(LEADING)!.tagName).toBe('SPAN')
        expect(one(LEADING)!.nextElementSibling).toBe(one(LABEL))
        expect(one(LEADING)).toContainElement(one(ICON) as HTMLElement)
        expect(received(ICON, Icon)).toMatchObject({ props: { name: 'info' } })
      })

      it('the box of the icon is small', () => {
        expectStyle(LEADING, { width: spacing(4), height: spacing(4) })
      })

      it('it is set apart from the text', () => {
        expectStyle(LEADING, { marginInlineEnd: spacing(3) })
      })

      it('the icon is centered in the box', () => {
        expect(one(LEADING)).toHaveStyle({
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        })
      })

      it('the icon fills the box', () => {
        expectSameSize(ICON, LEADING)
      })

      it('the box is nudged down to line up with the label', () => {
        expectStyle(LEADING, { translate: `0 ${spacing(0.5)}` })
      })
    })

    describe('with icon empty', () => {
      it.each(['', undefined])('there is no icon with %j', async (icon) => {
        await render(viewAlert({ icon: icon as IconName | undefined }))
        expect(one(ROOT)).not.toBeNull()
        expect(one(LEADING)).toBeNull()
      })
    })
  })

  describe('Prop variant', () => {
    describe('with variant solid', () => {
      beforeEach(async () => {
        await render(viewAlert({ variant: 'solid' }))
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its background is the color', () => {
        expectStyle(ROOT, { backgroundColor: 'var(--alert-color)' })
      })

      it("its text is in the color's foreground", () => {
        expectStyle(ROOT, { color: 'var(--alert-color-foreground)' })
      })
    })

    describe('with variant outline', () => {
      beforeEach(async () => {
        await render(viewAlert({ variant: 'outline' }))
      })

      it('it has a border in the text tone at 40%', () => {
        expectStyle(ROOT, { borderColor: alpha('--alert-color-text', 40) })
      })

      it('it has no background', () => {
        expect(one(ROOT)).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its text is in the text tone', () => {
        expectStyle(ROOT, { color: 'var(--alert-color-text)' })
      })
    })

    describe('with variant plain', () => {
      beforeEach(async () => {
        await render(viewAlert({ variant: 'plain' }))
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('it has no background', () => {
        expect(one(ROOT)).toHaveStyle({ backgroundColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its text is in the text tone', () => {
        expectStyle(ROOT, { color: 'var(--alert-color-text)' })
      })
    })

    describe('with variant subtle', () => {
      beforeEach(async () => {
        await render(viewAlert({ variant: 'subtle' }))
      })

      it('it has a border in the text tone at 20%', () => {
        expectStyle(ROOT, { borderColor: alpha('--alert-color-text', 20) })
      })

      it('its background is the color at 10%', () => {
        expectStyle(ROOT, { backgroundColor: alpha('--alert-color', 10) })
      })

      it('its text is in the text tone', () => {
        expectStyle(ROOT, { color: 'var(--alert-color-text)' })
      })
    })

    describe('with variant soft', () => {
      beforeEach(async () => {
        await render(viewAlert({ variant: 'soft' }))
      })

      it('it has no visible border', () => {
        expect(one(ROOT)).toHaveStyle({ borderColor: 'rgba(0, 0, 0, 0)' })
      })

      it('its background is the color at 10%', () => {
        expectStyle(ROOT, { backgroundColor: alpha('--alert-color', 10) })
      })

      it('its text is in the text tone', () => {
        expectStyle(ROOT, { color: 'var(--alert-color-text)' })
      })
    })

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
    describe.each(themeColors)('with color %s', (color) => {
      it(`it uses the --${color} tokens`, async () => {
        await render(viewAlert({ color }))
        expectTokens(one(ROOT)!, 'alert', color)
      })
    })

    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => <div style={customTokens}>{viewAlert({ color: 'custom' })}</div>)
        expectTokens(one(ROOT)!, 'alert', 'custom')
      })
    })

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
          return () => viewAlert({ closable: true })
        })
        await render(LocalizedAlert)
      })

      it('the close box is a span after the text', () => {
        expect(one(CLOSE)!.tagName).toBe('SPAN')
        expect(one(DESCRIPTION)!.nextElementSibling).toBe(one(CLOSE))
      })

      it('the close button is AlertClose, inside that box', () => {
        expect(received(CLOSE_BUTTON, AlertClose)).toBeDefined()
        expect(one(CLOSE)).toContainElement(one(CLOSE_BUTTON) as HTMLElement)
      })

      it('it is an extra small, round Button with only the x icon', () => {
        expect(received(CLOSE_BUTTON, Button)).toMatchObject({
          props: { size: 'xs', icon: 'x', label: undefined },
          attrs: { class: 'rounded-full' },
        })
      })

      it("it is named with the locale's close text", () => {
        expect(received(CLOSE_BUTTON, Button)).toMatchObject({
          attrs: { 'aria-label': 'close-message' },
        })
      })

      it('the close box sits in the last column, at the top', () => {
        expect(one(CLOSE)).toHaveStyle({ gridColumnStart: '3', gridRowStart: '1' })
      })

      it('with a label and a description, it spans both rows, so a taller close button does not push them apart', () => {
        expect(one(CLOSE)).toHaveStyle({ gridRowEnd: 'span 2' })
      })

      it('it is set apart from the text', () => {
        expectStyle(CLOSE, { marginInlineStart: spacing(2) })
      })

      it('it reaches into the padding around it', () => {
        expectStyle(CLOSE, { marginInlineEnd: spacing(-2), marginBlock: spacing(-1.5) })
      })
    })

    describe('without closable', () => {
      it.each([false, undefined])('there is no close box with %s', async (closable) => {
        await render(viewAlert({ closable }))
        expect(one(ROOT)).not.toBeNull()
        expect(one(CLOSE)).toBeNull()
      })
    })

    describe('with closable and closeButton', () => {
      it('the close button takes those props over its own', async () => {
        const closeButton: ButtonProps = {
          icon: 'check',
          variant: 'solid',
          color: 'neutral',
          size: 'sm',
        }
        await render(viewAlert({ closeButton }))
        expect(received(CLOSE_BUTTON, Button)).toMatchObject({ props: closeButton })
      })
    })

    describe('with closable and closeButton label', () => {
      it("the close button is named Dismiss, not with the locale's close text", async () => {
        await render(viewAlert({ closeButton: { label: 'Dismiss' } }))
        expect(one(CLOSE_BUTTON)).toHaveAccessibleName('Dismiss')
      })
    })
  })

  describe('Prop defaultOpen', () => {
    describe('with defaultOpen', () => {
      it('AlertRoot receives it', async () => {
        await render(viewAlert({ defaultOpen: true }))
        expect(received(ROOT, AlertRoot)).toMatchObject({ props: { defaultOpen: true } })
      })
    })
  })

  describe('Prop finalFocus', () => {
    describe('with finalFocus', () => {
      it('AlertRoot receives it', async () => {
        await render(viewAlert({ finalFocus: '#target' }))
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
        expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(
          false,
          expect.objectContaining({ reason: 'close-press' }),
        )
      })
    })
  })

  describe('Slot leading', () => {
    describe('with leading slot', () => {
      it.each<AlertProps>([{ icon: 'info' }, { icon: undefined }])(
        "the slot content shows in the icon's box, in place of the icon, with icon $icon",
        async (props) => {
          await render(() => <Alert {...props}>{{ leading: () => <b>Slot</b> }}</Alert>)
          expect(one(LEADING)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot label', () => {
    describe('with label slot', () => {
      it.each<AlertProps>([{ label: 'Heads up!' }, { label: undefined }])(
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
      it.each<AlertProps>([
        { description: 'Your report is up to date.' },
        { description: undefined },
      ])(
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

      it('the close box is as big as that element, with no space around it', () => {
        expect(one(CLOSE)).toHaveStyle({ display: 'flex' })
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
        const cause = { reason: 'close-press', event: new MouseEvent('click') } as const
        const { alert, onOpenChange } = await renderExposed({ defaultOpen })
        alert[method](cause)
        expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(open, expect.objectContaining(cause))
      })

      it('focus reaches it', async () => {
        const { alert } = await renderExposed()
        alert.focus()
        expect(focused(CLOSE_BUTTON)).toBe(true)
      })
    })
  })
})
