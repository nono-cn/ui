import { describe, expect, it, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import { defineComponent, h, type VNodeChild } from 'vue'
import {
  FormField,
  iconAttrsExclude,
  Input,
  inputSizes,
  inputVariantNames,
  provideLocale,
  themeColors,
} from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slotDot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const INPUT = '[data-ui="input-input"]'
const CLEAR = '[data-ui="input-clear"]'

const defaultValue = 'Design systems'

const complete = {
  defaultValue,
  icon: 'search',
  trailingIcon: 'chevronDown',
  clearable: true,
} as const

const formField =
  (props: Record<string, unknown> = {}) =>
  (input: VNodeChild) => (
    <FormField
      label="Website"
      hint="Optional"
      description="Shown on your public profile."
      {...props}
    >
      {input}
    </FormField>
  )

const viewInput = (props: Record<string, unknown> = {}) => <Input {...complete} {...props} />

const showClear = async (container: HTMLElement) => {
  await expect.poll(() => container.querySelector(CLEAR)).not.toBeNull()
}

describe('Input', () => {
  describe('showcases', () => {
    snapshotShowcases(Input, [
      // Default
      ['every input', { props: { placeholder: 'Search...' } }],
      // Variant
      ...inputVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { defaultValue, variant } },
      ]),
      ['with variant unknown', { props: { defaultValue, variant: 'ghost' } }],
      // Color
      ...themeColors.map((color): Showcase => [
        `with color ${color}`,
        { props: { defaultValue, color } },
      ]),
      ['with color custom token', { props: { defaultValue, color: 'custom' } }],
      ['with color not a token', { props: { defaultValue, color: '#db2777' } }],
      // Size
      ...inputSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { ...complete, size } },
      ]),
      ['with size unknown', { props: { ...complete, size: 'xxl' } }],
      // Icon
      ['with icon', { props: { defaultValue, icon: 'search' } }],
      ['with icon empty', { props: { defaultValue, icon: '' } }],
      // TrailingIcon
      ['with trailingIcon', { props: { defaultValue, trailingIcon: 'chevronDown' } }],
      ['with trailingIcon empty', { props: { defaultValue, trailingIcon: '' } }],
      // Clearable
      ['with clearable', { props: { defaultValue, clearable: true } }],
      [
        'with clearable and trailingIcon',
        { props: { defaultValue, clearable: true, trailingIcon: 'chevronDown' } },
      ],
      ['with clearable empty', { props: { clearable: true } }],
      [
        'with clearable empty and trailingIcon',
        { props: { clearable: true, trailingIcon: 'chevronDown' } },
      ],
      ['with clearable and disabled', { props: { defaultValue, clearable: true, disabled: true } }],
      ['with clearable and readOnly', { props: { defaultValue, clearable: true, readOnly: true } }],
      // Highlight
      ['with highlight', { props: { defaultValue, highlight: true } }],
      [
        'with highlight and color error',
        { props: { defaultValue, highlight: true, color: 'error' } },
      ],
      [
        'with highlight and variant plain',
        { props: { defaultValue, highlight: true, variant: 'plain' } },
      ],
      // Disabled
      ['with disabled', { props: { defaultValue, disabled: true } }],
      // ReadOnly
      ['with readOnly', { props: { defaultValue, readOnly: true } }],
      // Required
      ['with required', { props: { required: true } }],
      // Slots
      ['with leading slot', { props: { defaultValue }, slots: { leading: slotDot('leading') } }],
      ['with trailing slot', { props: { defaultValue }, slots: { trailing: slotDot('trailing') } }],
      [
        'with clearIcon slot',
        { props: { defaultValue, clearable: true }, slots: { clearIcon: slotDot('clearIcon') } },
      ],
      // FormField
      ['in formField', { wrap: formField(), props: { defaultValue: 'nono.dev' } }],
      [
        'in formField invalid',
        { wrap: formField({ error: 'Enter a valid URL.' }), props: { defaultValue: 'nono' } },
      ],
      ['in formField required', { wrap: formField({ required: true }) }],
      [
        'in formField required with own required',
        { wrap: formField({ required: true }), props: { required: false } },
      ],
      ['in formField size', { wrap: formField({ size: 'xl' }) }],
      [
        'in formField size with own size',
        { wrap: formField({ size: 'lg' }), props: { size: 'sm' } },
      ],
      [
        'in formField disabled',
        { wrap: formField({ disabled: true }), props: { defaultValue: 'nono.dev' } },
      ],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'input',
      nodes: ['root', 'input', 'leading', 'icon', 'trailing', 'trailingIcon', 'clear', 'clearIcon'],
      render: viewInput,
      kept: {
        icon: iconAttrsExclude,
        trailingIcon: iconAttrsExclude,
        clearIcon: iconAttrsExclude,
      },
      act: showClear,
    })

    attrsTests({ name: 'input', node: 'input', render: viewInput })

    it('emits update:modelValue as the text changes', async () => {
      const onUpdate = vi.fn()
      const screen = await render(() => <Input onUpdate:modelValue={onUpdate} />)

      await userEvent.type(screen.container.querySelector<HTMLElement>(INPUT)!, 'ab')

      expect(onUpdate.mock.calls).toEqual([['a'], ['ab']])
    })

    it('names the clear button with the clear message', async () => {
      const Root = defineComponent(() => {
        provideLocale('en', { messages: { clear: 'clear-message' } })
        return () => h(Input, complete)
      })
      const screen = await render(Root)

      await expect
        .poll(() => screen.container.querySelector(CLEAR)?.getAttribute('aria-label'))
        .toBe('clear-message')
    })
  })
})
