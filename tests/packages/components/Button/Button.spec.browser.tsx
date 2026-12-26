import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { userEvent } from 'vitest/browser'
import { Button as ButtonRoot } from '@ui-sdk/vue/button'
import { Button, ButtonGroup, iconAttrsExclude, type ButtonProps, type IconName } from '@nono/ui'
import { expectFill } from '@test/shared/colors'
import { one } from '@test/shared/dom'
import { buttonLook, iconMarkup, look } from '@test/shared/looks'
import { received } from '@test/shared/received'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="button-root"]'
const LEADING = '[data-ui="button-leading"]'
const ICON = '[data-ui="button-icon"]'
const LABEL = '[data-ui="button-label"]'
const TRAILING = '[data-ui="button-trailing"]'
const TRAILING_ICON = '[data-ui="button-trailing-icon"]'
const LOADING_ICON = '[data-ui="button-loading-icon"]'

const never = () => new Promise(() => {})

const viewButton = (props: Record<string, unknown> = {}) => (
  <Button label="Button" icon="heart" trailingIcon="chevronDown" {...props} />
)

const viewPendingButton = (props: Record<string, unknown> = {}) => (
  <Button label="Button" onClick={never} {...props} />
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

      it("its root is ui-sdk's Button", () => {
        expect(received(ROOT, ButtonRoot)).toBeDefined()
      })

      it('it has a pointer cursor', () => {
        expect(getComputedStyle(one(ROOT)!).cursor).toBe('pointer')
      })

      it('its colors change smoothly', () => {
        expect(one(ROOT)).toHaveClass(
          'transition-[color,background-color,border-color,box-shadow,opacity]',
        )
      })

      it('its text is not selectable', () => {
        expect(getComputedStyle(one(ROOT)!).userSelect).toBe('none')
      })
    })
  })

  describe('Prop label', () => {
    describe('with label', () => {
      beforeEach(async () => {
        await render(Button, { props: { label: 'Button' } })
      })

      it('the label is a span that shows Button', () => {
        expect(one(LABEL)!.tagName).toBe('SPAN')
        expect(one(LABEL)).toHaveTextContent(/^Button$/)
      })
    })

    describe('with label empty', () => {
      it.each(['', undefined])('there is no label with %j', async (label) => {
        await render(Button, { props: { label } })
        expect(one(LABEL)).toBeNull()
      })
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
    describe('with color unknown', () => {
      it.each([undefined, '', '#db2777'])('it looks like primary with %j', async (color) => {
        const unknown = (await render(viewButton({ color }))).container
        const primary = (await render(viewButton({ color: 'primary' }))).container
        expect(unknown.innerHTML).toBe(primary.innerHTML)
      })

      it('where the theme does not define --missing, its fill is primary', async () => {
        await render(Button, { props: { color: 'missing' } })
        expectFill(one(ROOT)!, 'button', 'primary')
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
      beforeEach(async () => {
        await render(Button, { props: { label: 'Button', disabled: true } })
      })

      it("ui-sdk's Button receives it", () => {
        expect(received(ROOT, ButtonRoot)).toMatchObject({ disabled: true })
      })

      it('it has a not-allowed cursor', () => {
        expect(getComputedStyle(one(ROOT)!).cursor).toBe('not-allowed')
      })

      it('it keeps its colors under the pointer', async () => {
        await expectSameColorsUnderPointer()
      })
    })

    describe('with disabled and focusableWhenDisabled', () => {
      it("ui-sdk's Button receives both", async () => {
        await render(Button, {
          props: { label: 'Button', disabled: true, focusableWhenDisabled: true },
        })
        expect(received(ROOT, ButtonRoot)).toMatchObject({
          disabled: true,
          focusableWhenDisabled: true,
        })
      })
    })
  })

  describe('Prop type', () => {
    describe('with type', () => {
      it("ui-sdk's Button receives it", async () => {
        await render(Button, { props: { label: 'Button', type: 'submit' } })
        expect(received(ROOT, ButtonRoot)).toMatchObject({ type: 'submit' })
      })
    })
  })

  describe('Prop onClick', () => {
    describe('with onClick', () => {
      it("ui-sdk's Button receives it", async () => {
        const onClick = vi.fn()
        await render(Button, { props: { label: 'Button', onClick } })
        expect(received(ROOT, ButtonRoot)?.onClick).toBe(onClick)
      })
    })

    describe('with onClick returning a promise', () => {
      beforeEach(async () => {
        await render(Button, { props: { label: 'Button', onClick: never } })
        await pressUntilPending()
      })

      it('it has a wait cursor', () => {
        expect(getComputedStyle(one(ROOT)!).cursor).toBe('wait')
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

    describe('with pendingAnnouncement', () => {
      it("ui-sdk's Button receives it", async () => {
        await render(Button, { props: { label: 'Button', pendingAnnouncement: 'Saving' } })
        expect(received(ROOT, ButtonRoot)).toMatchObject({ pendingAnnouncement: 'Saving' })
      })
    })

    describe('without pendingAnnouncement', () => {
      it("ui-sdk's Button receives an empty one", async () => {
        await render(Button, { props: { label: 'Button' } })
        expect(received(ROOT, ButtonRoot)).toMatchObject({ pendingAnnouncement: '' })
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
