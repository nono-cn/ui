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

const viewButton = (props: Record<string, unknown> = {}) => <Button {...complete} {...props} />

const viewPendingButton = (props: Record<string, unknown> = {}) =>
  viewButton({ pending: true, ...props })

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
      // Prop pending
      ['with pending', { props: { label, pending: true } }],
      ['with pending and icon', { props: { label, icon, pending: true } }],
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
        { props: { label, icon, pending: true }, slots: { loading: slotDot('loading') } },
      ],
      // Context ButtonGroup
      ['in buttonGroup with own size', { props: { ...complete, size: 'xs' }, wrap: buttonGroup }],
    ])
  })

  describe('behaviors', () => {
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
    })
    attrsTests({ name: 'button', render: viewButton })

    // Prop pending
    it('announces pendingAnnouncement while pending', async () => {
      await render(Button, {
        props: { label, pending: true, pendingAnnouncement: 'pending-message' },
      })

      await expect
        .poll(() => document.querySelector(POLITE)?.textContent, { timeout: 3000 })
        .toBe('pending-message')
    })

    // Emit click
    it('calls every click listener with the event', async () => {
      const first = vi.fn()
      const second = vi.fn()
      await render(Button, { props: { label }, attrs: { onClick: [first, second] } })

      await userEvent.click(page.getByRole('button', { name: label }))

      expect(first).toHaveBeenCalledExactlyOnceWith(expect.any(MouseEvent))
      expect(second).toHaveBeenCalledExactlyOnceWith(expect.any(MouseEvent))
    })

    it('does not turn pending from a promise a click listener returns', async () => {
      const onClick = vi.fn(() => new Promise(() => {}))
      await render(Button, { props: { label }, attrs: { onClick } })
      const button = page.getByRole('button', { name: label })

      await userEvent.click(button)
      await userEvent.click(button)

      expect(onClick).toHaveBeenCalledTimes(2)
      expect(button.element().hasAttribute('aria-busy')).toBe(false)
    })
  })
})
