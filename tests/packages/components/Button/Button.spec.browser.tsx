import { describe, expect, it, vi } from 'vitest'
import { page, userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import type { VNodeChild } from 'vue'
import {
  Button,
  ButtonGroup,
  buttonSizes,
  buttonVariantNames,
  iconAttrsExclude,
  themeColors,
} from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot, slotDot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const BUTTON = '[data-ui="button-root"]'
const LOADING_ICON = '[data-ui="button-loading-icon"]'
const POLITE = '[aria-live="polite"]'

const label = 'Button'
const icon = 'heart'
const trailingIcon = 'chevronDown'
const complete = { label, icon, trailingIcon } as const

const buttonGroup = (button: VNodeChild) => (
  <ButtonGroup size="lg">
    <Button label="Copy" variant="outline" color="neutral" />
    {button}
    <Button label="Cut" variant="outline" color="neutral" />
  </ButtonGroup>
)

const unsettled = () => new Promise(() => {})

const press = (element: Element) => (element as HTMLElement).click()

const pressButton = async (container: Element) => {
  press(container.querySelector(BUTTON)!)
  await expect.poll(() => container.querySelector(LOADING_ICON)).toBeTruthy()
}

function deferred() {
  let resolve!: () => void
  let reject!: (reason: unknown) => void
  const promise = new Promise<void>((done, fail) => {
    resolve = done
    reject = fail
  })
  return { promise, resolve, reject }
}

const announced = () =>
  [...document.querySelectorAll(POLITE)].map((region) => region.textContent).join('\n')

const viewButton = (props: Record<string, unknown> = {}) => <Button {...complete} {...props} />

describe('Button', () => {
  describe('showcases', () => {
    snapshotShowcases(Button, [
      // Base
      ['every button', { props: { label } }],
      // Prop label
      ['with label', { props: { label } }],
      ['with label empty', {}],
      // Prop variant
      ...buttonVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { ...complete, variant } },
      ]),
      ['with variant unknown', { props: { ...complete, variant: 'ghost' } }],
      // Prop color
      ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { label, color } }]),
      ['with color custom token', { props: { label, color: 'custom' } }],
      ['with color not a token', { props: { label, color: '#db2777' } }],
      // Prop size
      ...buttonSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { ...complete, size } },
      ]),
      ['with size unknown', { props: { ...complete, size: 'xxl' } }],
      // Prop size and square
      ...buttonSizes.map((size): Showcase => [
        `with size ${size} and square`,
        { props: { icon, size } },
      ]),
      // Prop icon
      ['with icon', { props: { label, icon } }],
      ['with icon only', { props: { icon } }],
      // Prop trailingIcon
      ['with trailingIcon', { props: { label, trailingIcon } }],
      ['with trailingIcon only', { props: { trailingIcon } }],
      // Prop block
      ['with block', { props: { label, block: true } }],
      // Prop square
      ['with square', { props: { label: 'A', square: true } }],
      ['without square', { props: { icon, square: false } }],
      // Prop disabled
      ['with disabled', { props: { label, disabled: true } }],
      [
        'with disabled and focusableWhenDisabled',
        { props: { label, disabled: true, focusableWhenDisabled: true } },
      ],
      // Prop type
      ['with type button', { props: { label, type: 'button' } }],
      ['with type submit', { props: { label, type: 'submit' } }],
      // Prop onClick
      ['with onClick returning a promise', { props: { label, onClick: unsettled }, act: press }],
      [
        'with onClick returning a promise and icon',
        { props: { label, icon, onClick: unsettled }, act: press },
      ],
      // Slot default
      ['with default slot', { props: { icon, trailingIcon }, slots: { default: slot('default') } }],
      // Slot leading
      [
        'with leading slot',
        { props: { label, trailingIcon }, slots: { leading: slotDot('leading') } },
      ],
      // Slot trailing
      ['with trailing slot', { props: { label, icon }, slots: { trailing: slotDot('trailing') } }],
      // Slot loading
      [
        'with loading slot',
        {
          props: { label, icon, onClick: unsettled },
          slots: { loading: slotDot('loading') },
          act: press,
        },
      ],
      // Context ButtonGroup
      ['in buttonGroup with own size', { props: { ...complete, size: 'xs' }, wrap: buttonGroup }],
    ])
  })

  describe('behaviors', () => {
    // Ui
    uiTests({
      name: 'button',
      nodes: ['root', 'leading', 'icon', 'label', 'trailing', 'trailingIcon'],
      render: viewButton,
      kept: { icon: iconAttrsExclude, trailingIcon: iconAttrsExclude },
    })
    uiTests({
      name: 'button',
      nodes: ['loadingIcon'],
      render: (props) => viewButton({ onClick: unsettled, ...props }),
      kept: { loadingIcon: iconAttrsExclude },
      act: pressButton,
    })
    // Attrs
    attrsTests({ name: 'button', render: viewButton })

    // Prop onClick
    it('calls onClick with the event and how it was pressed', async () => {
      const onClick = vi.fn()
      await render(Button, { props: { label, onClick } })

      await userEvent.click(page.getByRole('button', { name: label }))

      expect(onClick).toHaveBeenCalledExactlyOnceWith(
        expect.any(MouseEvent),
        expect.objectContaining({ source: expect.any(String) }),
      )
    })

    it('does not call onClick while disabled', async () => {
      const onClick = vi.fn()
      await render(Button, { props: { label, onClick, disabled: true } })

      press(page.getByRole('button', { name: label }).element())

      expect(onClick).not.toHaveBeenCalled()
    })

    it('does not call onClick again while its promise runs', async () => {
      const onClick = vi.fn(unsettled)
      await render(Button, { props: { label, onClick } })
      const button = page.getByRole('button', { name: label })

      press(button.element())
      await expect.element(button).toHaveAttribute('aria-busy', 'true')
      press(button.element())

      expect(onClick).toHaveBeenCalledOnce()
    })

    it('stops being pending once the promise resolves', async () => {
      const action = deferred()
      const onClick = vi.fn(() => action.promise)
      await render(Button, { props: { label, onClick } })
      const button = page.getByRole('button', { name: label })

      press(button.element())
      await expect.element(button).toHaveAttribute('aria-busy', 'true')
      action.resolve()

      await expect.element(button).not.toHaveAttribute('aria-busy')
      press(button.element())
      expect(onClick).toHaveBeenCalledTimes(2)
    })

    it('stops being pending once the promise rejects', async () => {
      const action = deferred()
      await render(Button, { props: { label, onClick: () => action.promise } })
      const button = page.getByRole('button', { name: label })

      press(button.element())
      await expect.element(button).toHaveAttribute('aria-busy', 'true')
      action.reject(new Error('failed'))

      await expect.element(button).not.toHaveAttribute('aria-busy')
    })

    it('announces pendingAnnouncement after a second pending', async () => {
      await render(Button, {
        props: { label, onClick: unsettled, pendingAnnouncement: 'pending-message' },
      })

      press(page.getByRole('button', { name: label }).element())

      await expect.poll(announced, { timeout: 3000 }).toContain('pending-message')
    })

    it('announces nothing when the promise settles within a second', async () => {
      const action = deferred()
      await render(Button, {
        props: {
          label,
          onClick: () => action.promise,
          pendingAnnouncement: 'short-pending-message',
        },
      })

      press(page.getByRole('button', { name: label }).element())
      action.resolve()
      await new Promise((resolve) => setTimeout(resolve, 1500))

      expect(announced()).not.toContain('short-pending-message')
    })

    it('announces Loading after a second pending without pendingAnnouncement', async () => {
      await render(Button, { props: { label, onClick: unsettled } })

      press(page.getByRole('button', { name: label }).element())

      await expect.poll(announced, { timeout: 3000 }).toContain('Loading')
    })
  })
})
