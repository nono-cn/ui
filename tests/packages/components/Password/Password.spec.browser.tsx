import { describe, expect, it, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import { defineComponent, type VNodeChild } from 'vue'
import {
  FormField,
  iconAttrsExclude,
  inputSizes,
  inputVariantNames,
  Password,
  provideLocale,
  themeColors,
} from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slotDot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const INPUT = '[data-ui="password-input"]'
const TOGGLE = '[data-ui="password-toggle"]'
const LEADING = '[data-ui="password-leading"]'
const TRAILING_ICON = '[data-ui="password-trailing-icon"]'

const defaultValue = 'correct horse'
const icon = 'lock'
const trailingIcon = 'info'

const formField =
  (props: Record<string, unknown> = {}) =>
  (password: VNodeChild) => (
    <FormField label="Password" description="Use at least 8 characters." {...props}>
      {password}
    </FormField>
  )

const viewPassword = (props: Record<string, unknown> = {}) => (
  <Password icon={icon} trailingIcon={trailingIcon} mask defaultValue={defaultValue} {...props} />
)

const Localized = defineComponent((_, { slots }) => {
  provideLocale('en', { messages: { showPassword: 'show-password-message' } })
  return () => slots.default?.()
})

describe('Password', () => {
  describe('showcases', () => {
    snapshotShowcases(Password, [
      // Base
      ['every password', {}],
      ['with placeholder', { props: { placeholder: 'Enter your password' } }],
      // Prop defaultValue
      ['with defaultValue', { props: { defaultValue } }],
      // Prop modelValue
      ['with modelValue', { props: { modelValue: defaultValue } }],
      [
        'with modelValue and defaultValue',
        { props: { modelValue: defaultValue, defaultValue: 'Ignored' } },
      ],
      // Prop visible
      ['with visible', { props: { defaultValue, mask: true, visible: true } }],
      ['without visible', { props: { defaultValue, mask: true } }],
      // Prop mask
      ['with mask', { props: { defaultValue, mask: true } }],
      ['with mask false', { props: { defaultValue, mask: false } }],
      // Prop mask and trailingIcon
      ['with mask and trailingIcon', { props: { defaultValue, mask: true, trailingIcon } }],
      // Prop autoComplete
      ['with autoComplete current-password', { props: { autoComplete: 'current-password' } }],
      ['with autoComplete new-password', { props: { autoComplete: 'new-password' } }],
      // Prop variant
      ...inputVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { defaultValue, variant } },
      ]),
      ['with variant unknown', { props: { defaultValue, variant: 'ghost' } }],
      // Prop color
      ...themeColors.map((color): Showcase => [
        `with color ${color}`,
        { props: { defaultValue, color } },
      ]),
      ['with color custom token', { props: { defaultValue, color: 'custom' } }],
      ['with color not a token', { props: { defaultValue, color: '#db2777' } }],
      // Prop size
      ...inputSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { defaultValue, icon, mask: true, size } },
      ]),
      ['with size unknown', { props: { defaultValue, icon, mask: true, size: 'xxl' } }],
      // Prop icon
      ['with icon', { props: { defaultValue, icon } }],
      ['with icon empty', { props: { defaultValue, icon: '' } }],
      // Prop trailingIcon
      ['with trailingIcon', { props: { defaultValue, trailingIcon } }],
      ['with trailingIcon empty', { props: { defaultValue, trailingIcon: '' } }],
      // Prop highlight
      ['with highlight', { props: { defaultValue, highlight: true } }],
      // Prop highlight and variant
      [
        'with highlight and variant plain',
        { props: { defaultValue, highlight: true, variant: 'plain' } },
      ],
      // Prop disabled
      ['with disabled', { props: { defaultValue, disabled: true } }],
      // Prop readOnly
      ['with readOnly', { props: { defaultValue, readOnly: true } }],
      // Prop required
      ['with required', { props: { required: true } }],
      // Slot leading
      [
        'with leading slot',
        { props: { defaultValue, icon }, slots: { leading: slotDot('leading') } },
      ],
      // Slot trailing
      [
        'with trailing slot',
        { props: { defaultValue, icon }, slots: { trailing: slotDot('trailing') } },
      ],
      // Slot iconToggle
      [
        'with iconToggle slot',
        { props: { defaultValue, mask: true }, slots: { iconToggle: slotDot('iconToggle') } },
      ],
      // Context FormField
      ['in formField', { wrap: formField(), props: { defaultValue } }],
      [
        'in formField invalid',
        { wrap: formField({ error: 'Enter your password.' }), props: { defaultValue } },
      ],
      [
        'in formField invalid with highlight',
        {
          wrap: formField({ error: 'Enter your password.' }),
          props: { defaultValue, highlight: true },
        },
      ],
      ['with aria-invalid', { props: { defaultValue, 'aria-invalid': 'true' } }],
      [
        'in formField name with own name',
        { wrap: formField({ name: 'password' }), props: { defaultValue, name: 'secret' } },
      ],
      ['in formField size', { wrap: formField({ size: 'xl' }), props: { defaultValue, icon } }],
      [
        'in formField size with own size',
        { wrap: formField({ size: 'lg' }), props: { defaultValue, icon, size: 'xs' } },
      ],
    ])
  })

  describe('behaviors', () => {
    // Ui
    uiTests({
      name: 'password',
      nodes: ['root', 'input', 'icon', 'trailingIcon', 'toggle', 'toggleIcon'],
      render: viewPassword,
      kept: {
        input: ['type'],
        icon: iconAttrsExclude,
        trailingIcon: iconAttrsExclude,
        toggle: ['type', 'aria-pressed', 'aria-controls'],
        toggleIcon: iconAttrsExclude,
      },
    })

    // Attrs
    attrsTests({ name: 'password', render: viewPassword, node: 'input', kept: ['type'] })

    // Prop modelValue
    it('emits update:modelValue as the password changes', async () => {
      const onUpdate = vi.fn()
      const screen = await render(() => <Password onUpdate:modelValue={onUpdate} />)

      await userEvent.type(screen.container.querySelector<HTMLElement>(INPUT)!, 'ab')

      expect(onUpdate.mock.calls).toEqual([['a'], ['ab']])
    })

    // Prop visible
    it('emits update:visible as the toggle shows and hides the password', async () => {
      const onUpdate = vi.fn()
      const screen = await render(() => <Password mask onUpdate:visible={onUpdate} />)
      const toggle = screen.container.querySelector<HTMLElement>(TOGGLE)!

      await userEvent.click(toggle)
      await userEvent.click(toggle)

      expect(onUpdate.mock.calls).toEqual([[true], [false]])
    })

    // Prop mask
    it('keeps focus in the field when the toggle is pressed with a pointer', async () => {
      const screen = await render(() => viewPassword())
      const input = screen.container.querySelector<HTMLInputElement>(INPUT)!
      input.focus()

      await userEvent.click(screen.container.querySelector<HTMLElement>(TOGGLE)!)

      await expect.poll(() => input.type).toBe('text')
      expect(document.activeElement).toBe(input)
    })

    // Prop icon
    it('focuses the field when the leading icon is pressed', async () => {
      const screen = await render(() => <Password icon={icon} />)

      await userEvent.click(screen.container.querySelector<HTMLElement>(LEADING)!)

      await expect.poll(() => document.activeElement).toBe(screen.container.querySelector(INPUT))
    })

    // Prop trailingIcon
    it('focuses the field when the trailing icon is pressed', async () => {
      const screen = await render(() => <Password trailingIcon={trailingIcon} />)

      await userEvent.click(screen.container.querySelector<HTMLElement>(TRAILING_ICON)!, {
        force: true,
      })

      await expect.poll(() => document.activeElement).toBe(screen.container.querySelector(INPUT))
    })

    // Slot iconToggle
    it('gives whether the password is shown to the iconToggle slot', async () => {
      const iconToggle = vi.fn<(props: { visible: boolean }) => string>(() => 'Toggle')
      const screen = await render(() => <Password mask>{{ iconToggle }}</Password>)

      expect(iconToggle.mock.lastCall?.[0]).toEqual({ visible: false })

      await userEvent.click(screen.container.querySelector<HTMLElement>(TOGGLE)!)

      await expect.poll(() => iconToggle.mock.lastCall?.[0]).toEqual({ visible: true })
    })

    // Behavior privacy
    it('hides the password when its form submits or resets', async () => {
      const screen = await render(() => (
        <form onSubmit={(event: Event) => event.preventDefault()}>
          <Password mask defaultValue={defaultValue} />
        </form>
      ))
      const form = screen.container.querySelector('form')!
      const input = screen.container.querySelector<HTMLInputElement>(INPUT)!
      const toggle = screen.container.querySelector<HTMLElement>(TOGGLE)!

      await userEvent.click(toggle)
      await expect.poll(() => input.type).toBe('text')
      form.requestSubmit()
      await expect.poll(() => input.type).toBe('password')

      await userEvent.click(toggle)
      await expect.poll(() => input.type).toBe('text')
      form.reset()
      await expect.poll(() => input.type).toBe('password')
    })

    // Behavior localization
    it('names the toggle with the showPassword message of the locale', async () => {
      const screen = await render(() => (
        <Localized>
          <Password mask />
        </Localized>
      ))

      expect(screen.container.querySelector(TOGGLE)?.getAttribute('aria-label')).toBe(
        'show-password-message',
      )
    })
  })
})
