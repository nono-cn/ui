import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import { Button, ButtonGroup, iconAttrsExclude, type ButtonProps, type IconName } from '@nono/ui'
import { expectFill, expectTokens } from '@test/shared/colors'
import { announced, focused, one } from '@test/shared/dom'
import { buttonLook, iconMarkup, look } from '@test/shared/looks'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="button-root"]'
const LEADING = '[data-ui="button-leading"]'
const ICON = '[data-ui="button-icon"]'
const LABEL = '[data-ui="button-label"]'
const TRAILING = '[data-ui="button-trailing"]'
const TRAILING_ICON = '[data-ui="button-trailing-icon"]'
const LOADING_ICON = '[data-ui="button-loading-icon"]'

const never = () => new Promise(() => {})

const sleep = (ms: number) => new Promise((done) => setTimeout(done, ms))

const viewButton = (props: Record<string, unknown> = {}) => (
  <Button label="Button" icon="heart" trailingIcon="chevronDown" {...props} />
)

const viewPendingButton = (props: Record<string, unknown> = {}) => (
  <Button label="Button" pendingAnnouncement="" onClick={never} {...props} />
)

const press = () => userEvent.click(one(ROOT)!, { force: true })

const pressUntilPending = async () => {
  await press()
  await expect.poll(() => one(ROOT)!.hasAttribute('data-pending')).toBe(true)
}

const expectSameColorsUnderPointer = async () => {
  const button = one(ROOT)!
  await userEvent.unhover(button)
  const background = getComputedStyle(button).backgroundColor
  await userEvent.hover(button, { force: true })
  expect(getComputedStyle(button).backgroundColor).toBe(background)
}

describe('Button', () => {
  describe('Ui', () => {
    uiTests({
      name: 'button',
      nodes: ['root', 'leading', 'icon', 'label', 'trailing', 'trailingIcon'],
      render: viewButton,
      kept: { icon: iconAttrsExclude, trailingIcon: iconAttrsExclude },
    })

    uiTests({
      name: 'button',
      nodes: ['loadingIcon'],
      render: viewPendingButton,
      kept: { loadingIcon: iconAttrsExclude },
      act: async (container) => {
        container.querySelector('button')!.click()
        await expect.poll(() => container.querySelector(LOADING_ICON)).not.toBeNull()
      },
    })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'button', render: viewButton })
  })

  describe('Base', () => {
    describe('every button', () => {
      beforeEach(async () => {
        await render(Button)
      })

      it('it is a native button', () => {
        expect(one(ROOT)!.tagName).toBe('BUTTON')
      })

      it('it has a pointer cursor', () => {
        expect(one(ROOT)).toHaveClass('cursor-pointer')
      })

      it('its colors change smoothly', () => {
        expect(one(ROOT)).toHaveClass(
          'transition-[color,background-color,border-color,box-shadow,opacity]',
        )
      })

      it('its text is not selectable', () => {
        expect(one(ROOT)).toHaveClass('select-none')
      })

      it('it has no outline of its own', () => {
        expect(one(ROOT)).toHaveClass('outline-none')
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      beforeEach(async () => {
        await render(Button, { props: { label: 'Button' } })
      })

      it('the label shows Button, in a span', () => {
        expect(one(LABEL)!.tagName).toBe('SPAN')
        expect(one(LABEL)).toHaveTextContent(/^Button$/)
      })
    })

    describe('with label empty', () => {
      it.each(['', undefined])(
        'there is no label, and the button is empty with %j',
        async (label) => {
          await render(Button, { props: { label } })
          expect(one(LABEL)).toBeNull()
          expect(one(ROOT)!.childElementCount).toBe(0)
          expect(one(ROOT)!.textContent).toBe('')
        },
      )
    })
  })

  describe('Prop variant', () => {
    describe('with variant unknown', () => {
      it.each(['ghost', undefined])('it looks like solid with %s', async (variant) => {
        const unknown = (await render(viewButton({ variant }))).container
        const solid = (await render(viewButton({ variant: 'solid' }))).container
        expect(unknown.innerHTML).toBe(solid.innerHTML)
      })
    })
  })

  describe('Prop color', () => {
    describe('with color custom token', () => {
      it('it uses --custom, --custom-foreground and --custom-text', async () => {
        await render(() => (
          <div style="--custom: rgb(1, 2, 3); --custom-foreground: rgb(4, 5, 6); --custom-text: rgb(7, 8, 9)">
            <Button color="custom" />
          </div>
        ))
        expectTokens(one(ROOT)!, 'button', 'custom')
      })

      it('where the theme does not define --custom, it is primary', async () => {
        await render(Button, { props: { color: 'custom' } })
        expectFill(one(ROOT)!, 'button', 'primary')
      })
    })

    describe('with color not a token', () => {
      it.each(['#db2777', undefined])('it is primary with %s', async (color) => {
        await render(Button, { props: { color } })
        expectTokens(one(ROOT)!, 'button', 'primary')
      })
    })
  })

  describe('Prop size', () => {
    describe('with size unknown', () => {
      it.each(['xxl', undefined])('it looks like md with %s', async (size) => {
        const unknown = (await render(viewButton({ size }))).container
        const md = (await render(viewButton({ size: 'md' }))).container
        expect(unknown.innerHTML).toBe(md.innerHTML)
      })
    })
  })

  describe('Prop icon', () => {
    describe('with icon', () => {
      beforeEach(async () => {
        await render(Button, { props: { icon: 'heart', label: 'Button' } })
      })

      it('the heart icon shows before the label, in a span', async () => {
        expect(one(LEADING)!.tagName).toBe('SPAN')
        expect(one(LEADING)!.nextElementSibling).toBe(one(LABEL))
        expect(one(LEADING)).toContainElement(one(ICON) as HTMLElement)
        expect(one(ICON)!.innerHTML).toBe(await iconMarkup('heart'))
      })

      it('the box does not shrink', () => {
        expect(one(LEADING)).toHaveClass('shrink-0')
      })
    })

    describe('with icon empty', () => {
      it.each(['', undefined])('there is no leading box with %j', async (icon) => {
        await render(Button, { props: { icon: icon as IconName | undefined, label: 'Button' } })
        expect(one(LEADING)).toBeNull()
      })
    })
  })

  describe('Prop trailingIcon', () => {
    describe('with trailingIcon', () => {
      beforeEach(async () => {
        await render(Button, { props: { trailingIcon: 'chevronDown', label: 'Button' } })
      })

      it('the chevron icon shows after the label, in a span', async () => {
        expect(one(TRAILING)!.tagName).toBe('SPAN')
        expect(one(TRAILING)!.previousElementSibling).toBe(one(LABEL))
        expect(one(TRAILING)).toContainElement(one(TRAILING_ICON) as HTMLElement)
        expect(one(TRAILING_ICON)!.innerHTML).toBe(await iconMarkup('chevronDown'))
      })

      it('the box does not shrink', () => {
        expect(one(TRAILING)).toHaveClass('shrink-0')
      })
    })

    describe('with trailingIcon empty', () => {
      it.each(['', undefined])('there is no trailing box with %j', async (trailingIcon) => {
        await render(Button, {
          props: { trailingIcon: trailingIcon as IconName | undefined, label: 'Button' },
        })
        expect(one(TRAILING)).toBeNull()
      })
    })
  })

  describe('Prop disabled', () => {
    describe('with disabled', () => {
      const onClick = vi.fn()

      beforeEach(async () => {
        onClick.mockClear()
        await render(Button, { props: { label: 'Button', disabled: true, onClick } })
      })

      it('it is disabled and marked so', () => {
        expect(one(ROOT)).toHaveAttribute('disabled')
        expect(one(ROOT)).toHaveAttribute('data-disabled')
      })

      it('it has a not-allowed cursor', () => {
        expect(one(ROOT)).toHaveClass('data-disabled:not-data-pending:cursor-not-allowed')
      })

      it('it keeps its colors under the pointer', async () => {
        await expectSameColorsUnderPointer()
      })

      it('a press does not call onClick', async () => {
        await press()
        expect(onClick).not.toHaveBeenCalled()
      })
    })

    describe('with disabled and focusableWhenDisabled', () => {
      const onClick = vi.fn()
      const onSubmit = vi.fn((event: Event) => event.preventDefault())

      beforeEach(async () => {
        onClick.mockClear()
        onSubmit.mockClear()
        await render(() => (
          <form onSubmit={onSubmit}>
            <Button label="Button" type="submit" disabled focusableWhenDisabled onClick={onClick} />
          </form>
        ))
      })

      it('it stays focusable, announced as disabled and marked so, without the disabled attribute', async () => {
        await userEvent.tab()
        expect(focused(ROOT)).toBe(true)
        expect(one(ROOT)).toHaveAttribute('aria-disabled', 'true')
        expect(one(ROOT)).toHaveAttribute('data-disabled')
        expect(one(ROOT)).not.toHaveAttribute('disabled')
      })

      it('it looks like a disabled button', async () => {
        expect(look(one(ROOT)!)).toEqual(await buttonLook({ label: 'Button', disabled: true }))
      })

      it('a press does not call onClick, nor submit its form', async () => {
        await press()
        expect(onClick).not.toHaveBeenCalled()
        expect(onSubmit).not.toHaveBeenCalled()
      })
    })
  })

  describe('Prop type', () => {
    describe('with type button', () => {
      it.each(['button', undefined] as const)('it is a plain button with %s', async (type) => {
        await render(Button, { props: { type } })
        expect(one(ROOT)).toHaveAttribute('type', 'button')
      })
    })

    describe('with type submit', () => {
      it('it submits its form', async () => {
        await render(Button, { props: { type: 'submit' } })
        expect(one(ROOT)).toHaveAttribute('type', 'submit')
      })
    })

    describe('with type reset', () => {
      it('it resets its form', async () => {
        await render(Button, { props: { type: 'reset' } })
        expect(one(ROOT)).toHaveAttribute('type', 'reset')
      })
    })
  })

  describe('Prop onClick', () => {
    describe('a press calls onClick', () => {
      const onClick = vi.fn()

      beforeEach(async () => {
        onClick.mockClear()
        await render(Button, { props: { label: 'Button', onClick } })
        await press()
      })

      it('onClick is called once, with the click event and how it was pressed', () => {
        expect(onClick).toHaveBeenCalledOnce()
        expect(onClick).toHaveBeenCalledWith(
          expect.any(MouseEvent),
          expect.objectContaining({ source: 'mouse' }),
        )
      })
    })

    describe('with onClick returning a promise', () => {
      beforeEach(async () => {
        await render(Button, { props: { label: 'Button', onClick: never } })
        await pressUntilPending()
      })

      it('it is marked busy', () => {
        expect(one(ROOT)).toHaveAttribute('aria-busy', 'true')
        expect(one(ROOT)).toHaveAttribute('data-pending')
      })

      it('it stays focusable and is announced as disabled', () => {
        expect(focused(ROOT)).toBe(true)
        expect(one(ROOT)).toHaveAttribute('aria-disabled', 'true')
        expect(one(ROOT)).not.toHaveAttribute('disabled')
      })

      it('it has a wait cursor', () => {
        expect(one(ROOT)).toHaveClass('data-pending:cursor-wait')
      })

      it('it keeps its colors under the pointer', async () => {
        await expectSameColorsUnderPointer()
      })

      it('a leading box shows a spinner icon', async () => {
        expect(one(LEADING)).toContainElement(one(LOADING_ICON) as HTMLElement)
        expect(one(LOADING_ICON)!.innerHTML).toBe(await iconMarkup('spinner'))
      })

      it('the spinner spins', () => {
        expect(one(LOADING_ICON)).toHaveClass('animate-spin')
      })
    })

    describe('with onClick returning a promise and icon', () => {
      beforeEach(async () => {
        await render(Button, { props: { label: 'Button', icon: 'heart', onClick: never } })
        await pressUntilPending()
      })

      it('the spinner icon shows in the leading box, in place of the heart icon', () => {
        expect(one(LEADING)).toContainElement(one(LOADING_ICON) as HTMLElement)
        expect(one(ICON)).toBeNull()
      })
    })

    describe('with onClick returning a promise and leading slot', () => {
      beforeEach(async () => {
        await render(() => <Button onClick={never}>{{ leading: () => <b>Slot</b> }}</Button>)
        await pressUntilPending()
      })

      it('the spinner icon shows in the leading box, in place of the slot content', () => {
        expect(one(LEADING)).toContainElement(one(LOADING_ICON) as HTMLElement)
        expect(one(LEADING)!.querySelector('b')).toBeNull()
      })
    })

    describe('a pending button ignores presses', () => {
      const onClick = vi.fn(never)
      const onSubmit = vi.fn((event: Event) => event.preventDefault())

      beforeEach(async () => {
        onClick.mockClear()
        onSubmit.mockClear()
        await render(() => (
          <form onSubmit={onSubmit}>
            <Button label="Button" type="submit" onClick={onClick} />
          </form>
        ))
        await pressUntilPending()
        await press()
      })

      it('onClick is not called again', () => {
        expect(onClick).toHaveBeenCalledOnce()
      })

      it('with type submit, its form is not submitted again', () => {
        expect(onSubmit).toHaveBeenCalledOnce()
      })
    })

    describe('the promise settles', () => {
      const onClick = vi.fn()

      afterEach(() => {
        vi.restoreAllMocks()
      })

      it.each(['resolves', 'rejects'])(
        'the button is no longer marked busy, and can be pressed again when it %s',
        async (outcome) => {
          vi.spyOn(console, 'warn').mockImplementation(() => {})
          vi.spyOn(console, 'error').mockImplementation(() => {})
          let resolve!: () => void
          let reject!: (error: Error) => void
          const promise = new Promise<void>((done, fail) => {
            resolve = done
            reject = fail
          })
          onClick.mockReset()
          onClick.mockReturnValueOnce(promise)
          await render(Button, { props: { label: 'Button', onClick } })
          await pressUntilPending()

          if (outcome === 'resolves') resolve()
          else reject(new Error('failed'))

          await expect.poll(() => one(ROOT)!.hasAttribute('data-pending')).toBe(false)
          expect(one(ROOT)).not.toHaveAttribute('aria-busy')
          expect(one(ROOT)).not.toHaveAttribute('aria-disabled')
          await press()
          expect(onClick).toHaveBeenCalledTimes(2)
        },
      )
    })

    describe('a long pending is announced', () => {
      const heard: string[] = []

      const observer = new MutationObserver((records) => {
        for (const { target, addedNodes } of records) {
          if (!(target instanceof Element) || !target.matches('[aria-live="polite"]')) continue
          heard.push(...[...addedNodes].map((node) => node.textContent ?? ''))
        }
      })

      beforeEach(async () => {
        heard.length = 0
        observer.observe(document.body, { childList: true, subtree: true })
        await render(Button, {
          props: { label: 'Button', pendingAnnouncement: 'Saving', onClick: never },
        })
        await press()
      })

      afterEach(() => {
        observer.disconnect()
      })

      it('screen readers hear Saving, politely', async () => {
        await expect.poll(announced, { timeout: 3000 }).toContain('Saving')
      })

      it('they hear it once', async () => {
        await sleep(2500)
        expect(heard).toEqual(['Saving'])
      })
    })

    describe('a short pending is not announced', () => {
      beforeEach(async () => {
        let resolve!: () => void
        const promise = new Promise<void>((done) => (resolve = done))
        await render(Button, {
          props: { label: 'Button', pendingAnnouncement: 'Publishing', onClick: () => promise },
        })
        await pressUntilPending()
        resolve()
        await sleep(1300)
      })

      it('nothing is announced', () => {
        expect(announced()).not.toContain('Publishing')
      })
    })

    // Before "without pendingAnnouncement": a live region keeps Loading for a few seconds.
    describe('with pendingAnnouncement empty', () => {
      beforeEach(async () => {
        await render(Button, {
          props: { label: 'Button', pendingAnnouncement: '', onClick: never },
        })
        await pressUntilPending()
        await sleep(1300)
      })

      it('nothing is announced', () => {
        expect(announced()).not.toContain('Loading')
      })
    })

    describe('without pendingAnnouncement', () => {
      beforeEach(async () => {
        await render(Button, { props: { label: 'Button', onClick: never } })
        await press()
      })

      it('screen readers hear Loading, politely', async () => {
        await expect.poll(announced, { timeout: 3000 }).toContain('Loading')
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      it.each<ButtonProps>([{ label: 'Button' }, { label: undefined }])(
        'the slot content shows in the label, in place of its text, with label $label',
        async (props) => {
          await render(() => <Button {...props}>{{ default: () => <b>Slot</b> }}</Button>)
          expect(one(LABEL)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot leading', () => {
    describe('with leading slot', () => {
      it.each<ButtonProps>([{ icon: 'heart' }, { icon: undefined }])(
        'the slot content shows in the leading box, in place of the icon, with icon $icon',
        async (props) => {
          await render(() => <Button {...props}>{{ leading: () => <b>Slot</b> }}</Button>)
          expect(one(LEADING)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Slot loading', () => {
    describe('with loading slot', () => {
      beforeEach(async () => {
        await render(() => (
          <Button label="Button" onClick={never}>
            {{ loading: () => <b>Slot</b> }}
          </Button>
        ))
        await pressUntilPending()
      })

      it('the slot content shows in the leading box, in place of the spinner icon', () => {
        expect(one(LEADING)!.innerHTML).toBe('<b>Slot</b>')
      })
    })
  })

  describe('Slot trailing', () => {
    describe('with trailing slot', () => {
      it.each<ButtonProps>([{ trailingIcon: 'chevronDown' }, { trailingIcon: undefined }])(
        'the slot content shows in the trailing box, in place of the trailing icon, with trailingIcon $trailingIcon',
        async (props) => {
          await render(() => <Button {...props}>{{ trailing: () => <b>Slot</b> }}</Button>)
          expect(one(TRAILING)!.innerHTML).toBe('<b>Slot</b>')
        },
      )
    })
  })

  describe('Context ButtonGroup', () => {
    describe('in buttonGroup with own size', () => {
      it("it is lg, the group's size", async () => {
        await render(() => (
          <ButtonGroup size="lg">
            <Button label="Copy" size="xs" />
          </ButtonGroup>
        ))
        const inGroup = look(one(ROOT)!)
        expect(inGroup).toEqual(await buttonLook({ label: 'Copy', size: 'lg' }))
      })
    })
  })
})
