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
import {
  AlertAction,
  AlertClose,
  AlertDescription,
  AlertRoot,
  AlertTitle,
} from '@/components/Alert/anatomy'
import { customTokens, expectFill, expectTokens } from '@test/shared/colors'
import { focused, one } from '@test/shared/dom'
import { received } from '@test/shared/received'
import {
  alpha,
  expectCenteredRow,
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
const ACTION = '[data-ui="alert-action"]'
const CLOSE = '[data-ui="alert-close"]'
const CLOSE_BUTTON = '[data-ui="alert-close-button"]'
const DISMISS = '[data-testid="dismiss"]'

const label = 'Heads up!'
const description = 'Your report is up to date.'

const iconColumns = { gridTemplateColumns: `${spacing(4)} 1fr auto`, columnGap: spacing(3) }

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

const box = (selector: string) => one(selector)!.getBoundingClientRect()

const contentBox = () => {
  const { left, top, right } = box(ROOT)
  const { paddingLeft, paddingTop, paddingRight } = getComputedStyle(one(ROOT)!)
  const border = one(ROOT)!.clientLeft
  return {
    left: left + border + parseFloat(paddingLeft),
    top: top + border + parseFloat(paddingTop),
    right: right - border - parseFloat(paddingRight),
  }
}

const expectTextColumn = (selector: string) => {
  expect(box(selector).left).toBeCloseTo(contentBox().left, 1)
  expect(box(selector).right).toBeCloseTo(contentBox().right, 1)
}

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

      it('it is full width', () => {
        one(ROOT)!.parentElement!.style.display = 'flex'
        expectStyle(ROOT, { width: '100%' })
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
        one(LABEL)!.setAttribute('style', 'height: 5rem')
        one(LEADING)!.setAttribute('style', 'height: auto; translate: none')
        expect(one(ROOT)).toHaveStyle({ display: 'grid' })
        expect(box(LEADING).top).toBeCloseTo(contentBox().top, 1)
        expect(box(LEADING).height).toBeLessThan(box(LABEL).height)
      })

      it('there is a small gap between its rows', () => {
        expectStyle(ROOT, { rowGap: spacing(0.5) })
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      beforeEach(async () => {
        await render(Alert, { props: { label } })
      })

      it('the label is AlertTitle, a div that shows Heads up!', () => {
        expect(received(LABEL, AlertTitle)).toBeDefined()
        expect(one(LABEL)!.tagName).toBe('DIV')
        expect(one(LABEL)!.textContent).toBe('Heads up!')
      })

      it('it sits in the text column', () => {
        expectTextColumn(LABEL)
      })

      it('it is medium weight with tight letter spacing', () => {
        expectStyle(LABEL, { fontWeight: weight('medium'), letterSpacing: '-0.025em' })
      })

      it('it is cut to one line', () => {
        one(LABEL)!.textContent = 'Heads up! '.repeat(200)
        expect(one(LABEL)).toHaveStyle({ overflow: 'hidden' })
        expectStyle(LABEL, { height: '1lh' })
      })

      it('it has a minimum height, for a slot content shorter than a line', () => {
        expectStyle(LABEL, { minHeight: spacing(4) })
      })
    })

    describe('with label empty', () => {
      it.each(['', undefined])('there is no label with %j', async (value) => {
        await render(Alert, { props: { label: value } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(LABEL)).toBeNull()
      })

      it.each(['', undefined])(
        'the description takes its place, at the top, with %j',
        async (value) => {
          await render(Alert, { props: { label: value, description, icon: 'info' } })
          expect(box(DESCRIPTION).top).toBeCloseTo(contentBox().top, 1)
        },
      )
    })
  })

  describe('Prop description', () => {
    describe('with description', () => {
      beforeEach(async () => {
        await render(Alert, { props: { label, description } })
      })

      it('the description is AlertDescription, a div that shows Your report is up to date.', () => {
        expect(received(DESCRIPTION, AlertDescription)).toBeDefined()
        expect(one(DESCRIPTION)!.tagName).toBe('DIV')
        expect(one(DESCRIPTION)!.textContent).toBe('Your report is up to date.')
      })

      it('it sits in the text column, below the label', () => {
        expectTextColumn(DESCRIPTION)
        expect(box(DESCRIPTION).top).toBeGreaterThanOrEqual(box(LABEL).bottom)
      })

      it('it is at 80% of the text color', () => {
        expectStyle(DESCRIPTION, { color: 'color-mix(in oklab, currentcolor 80%, transparent)' })
      })

      it('a word too long for the column breaks instead of widening it', () => {
        one(ROOT)!.parentElement!.style.width = '15rem'
        one(DESCRIPTION)!.textContent = 'https://example.com/reports/2026/quarterly-results'
        const { scrollWidth, clientWidth } = one(DESCRIPTION)!
        expectTextColumn(DESCRIPTION)
        expect(scrollWidth).toBeLessThanOrEqual(clientWidth)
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
      beforeEach(async () => {
        await render(Alert, { props: { icon: 'info', label } })
      })

      it('the info icon shows in a span before the text', () => {
        expect(one(LEADING)!.tagName).toBe('SPAN')
        expect(one(LEADING)!.nextElementSibling).toBe(one(LABEL))
        expect(one(LEADING)).toContainElement(one(ICON) as HTMLElement)
        expect(received(ICON, Icon)).toMatchObject({ props: { name: 'info' } })
      })

      it('its columns are the icon, the text and the close button', () => {
        expectStyle(ROOT, { gridTemplateColumns: iconColumns.gridTemplateColumns })
      })

      it('there is a gap between its columns', () => {
        expectStyle(ROOT, { columnGap: iconColumns.columnGap })
      })

      it('the box of the icon is small', () => {
        expectStyle(LEADING, { width: spacing(4), height: spacing(4) })
      })

      it('the icon is centered in the box', () => {
        one(ICON)!.setAttribute('style', 'width: 50%; height: 50%')
        expectCenteredRow(LEADING, [ICON])
      })

      it('the icon fills the box', () => {
        expectSameSize(ICON, LEADING)
      })

      it('the box is nudged down to line up with the label', () => {
        const middle = ({ top, bottom }: DOMRect) => (top + bottom) / 2
        expect(Math.abs(middle(box(LEADING)) - middle(box(LABEL)))).toBeLessThan(1)
      })
    })

    describe('with icon empty', () => {
      it.each(['', undefined])('there is no icon with %j', async (icon) => {
        await render(Alert, { props: { icon: icon as IconName | undefined, label } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(LEADING)).toBeNull()
      })

      it.each(['', undefined])('its column collapses, with no gap, with %j', async (icon) => {
        await render(Alert, { props: { icon: icon as IconName | undefined, label } })
        expectStyle(ROOT, { gridTemplateColumns: '0 1fr auto' })
        expect(one(ROOT)).toHaveStyle({ columnGap: 'normal' })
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
          return () => <Alert label={label} description={description} closable />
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

      it('AlertAction sits after the text, at the top', () => {
        expect(box(ACTION).left).toBeGreaterThanOrEqual(box(LABEL).right)
        expect(box(ACTION).top).toBeLessThan(box(LABEL).top)
      })

      it('it spans the rows of the label and the description, so a taller close button does not push them apart', () => {
        const distance = () => box(DESCRIPTION).top - box(LABEL).bottom
        const before = distance()
        one(CLOSE_BUTTON)!.setAttribute('style', 'height: 44px')
        expect(box(ACTION).height).toBeCloseTo(44, 1)
        expect(distance()).toBeCloseTo(before, 1)
      })

      it('it is set apart from the text', () => {
        expectStyle(ACTION, { marginInlineStart: spacing(2) })
      })

      it('it reaches into the padding around it', () => {
        expectStyle(ACTION, { marginInlineEnd: spacing(-2), marginBlock: spacing(-1.5) })
      })
    })

    describe('without closable', () => {
      it.each([false, undefined])('there is no close box with %s', async (closable) => {
        await render(Alert, { props: { label, closable } })
        expect(one(ROOT)).not.toBeNull()
        expect(one(CLOSE)).toBeNull()
      })

      it.each([false, undefined])(
        'AlertAction is empty and takes no space with %s',
        async (closable) => {
          await render(Alert, { props: { label, closable } })
          expect(one(ACTION)!.childElementCount).toBe(0)
          expect(one(ACTION)).toHaveStyle({ display: 'none' })
        },
      )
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
        expect(onOpenChange).toHaveBeenCalledExactlyOnceWith(
          false,
          expect.objectContaining({ reason: 'close-press' }),
        )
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

      it.each<AlertProps>([{ icon: 'info' }, { icon: undefined }])(
        'its columns are the ones it has with icon, with icon $icon',
        async (props) => {
          await render(() => <Alert {...props}>{{ icon: () => <b>Slot</b> }}</Alert>)
          expectStyle(ROOT, iconColumns)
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

      it('the close box is as big as that element, with no space around it', () => {
        one(DISMISS)!.setAttribute('style', 'width: 8px; height: 8px')
        expectSameSize(CLOSE, DISMISS)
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

      it.each([
        { method: 'open', changes: { defaultOpen: false }, stays: { defaultOpen: true } },
        { method: 'close', changes: { defaultOpen: true }, stays: { defaultOpen: false } },
      ] as const)('$method returns what it returns', async ({ method, changes, stays }) => {
        expect((await renderExposed(changes)).alert[method]()).toBe(true)
        expect((await renderExposed(stays)).alert[method]()).toBe(false)
      })

      it('toggle returns what it returns', async () => {
        expect((await renderExposed()).alert.toggle()).toBe(true)
      })

      it('focus reaches it', async () => {
        const { alert } = await renderExposed({ closable: true })
        alert.focus()
        expect(focused(CLOSE_BUTTON)).toBe(true)
      })
    })
  })
})
