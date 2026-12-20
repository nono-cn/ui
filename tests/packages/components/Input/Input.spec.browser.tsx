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
const LEADING = '[data-ui="input-leading"]'
const TRAILING = '[data-ui="input-trailing"]'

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
    <FormField label="Website" description="Shown on your public profile." {...props}>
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
      // Base
      ['every input', {}],
      ['with placeholder', { props: { placeholder: 'Search docs' } }],
      // Prop defaultValue
      ['with defaultValue', { props: { defaultValue } }],
      // Prop modelValue
      ['with modelValue', { props: { modelValue: defaultValue } }],
      [
        'with modelValue and defaultValue',
        { props: { modelValue: defaultValue, defaultValue: 'Ignored' } },
      ],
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
        { props: { ...complete, size } },
      ]),
      ['with size unknown', { props: { ...complete, size: 'xxl' } }],
      // Prop icon
      ['with icon', { props: { defaultValue, icon: 'search' } }],
      ['with icon empty', { props: { defaultValue, icon: '' } }],
      // Prop trailingIcon
      ['with trailingIcon', { props: { defaultValue, trailingIcon: 'chevronDown' } }],
      ['with trailingIcon empty', { props: { defaultValue, trailingIcon: '' } }],
      // Prop clearable
      ['with clearable', { props: { defaultValue, clearable: true } }],
      ['with clearable empty', { props: { clearable: true } }],
      ['with clearable and disabled', { props: { defaultValue, clearable: true, disabled: true } }],
      ['with clearable and readOnly', { props: { defaultValue, clearable: true, readOnly: true } }],
      // Prop clearable and trailingIcon
      [
        'with clearable and trailingIcon',
        { props: { defaultValue, clearable: true, trailingIcon: 'chevronDown' } },
      ],
      [
        'with clearable empty and trailingIcon',
        { props: { clearable: true, trailingIcon: 'chevronDown' } },
      ],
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
        { props: { defaultValue, icon: 'search' }, slots: { leading: slotDot('leading') } },
      ],
      // Slot trailing
      [
        'with trailing slot',
        {
          props: { defaultValue, trailingIcon: 'chevronDown' },
          slots: { trailing: slotDot('trailing') },
        },
      ],
      // Slot clearIcon
      [
        'with clearIcon slot',
        { props: { defaultValue, clearable: true }, slots: { clearIcon: slotDot('clearIcon') } },
      ],
      // Context FormField
      ['in formField', { wrap: formField(), props: { defaultValue: 'nono.dev' } }],
      [
        'in formField invalid',
        { wrap: formField({ error: 'Enter a valid URL.' }), props: { defaultValue: 'nono' } },
      ],
      [
        'in formField invalid with highlight',
        {
          wrap: formField({ error: 'Enter a valid URL.' }),
          props: { defaultValue: 'nono', highlight: true },
        },
      ],
      ['with aria-invalid', { props: { defaultValue: 'nono', 'aria-invalid': 'true' } }],
      ['in formField size', { wrap: formField({ size: 'xl' }) }],
      [
        'in formField size with own size',
        { wrap: formField({ size: 'lg' }), props: { size: 'sm' } },
      ],
    ])
  })

  describe('behaviors', () => {
    // Ui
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

    // Attrs
    attrsTests({ name: 'input', node: 'input', render: viewInput })

    // Prop modelValue
    it('emits update:modelValue as the text changes', async () => {
      const onUpdate = vi.fn()
      const screen = await render(() => <Input onUpdate:modelValue={onUpdate} />)

      await userEvent.type(screen.container.querySelector<HTMLElement>(INPUT)!, 'ab')

      expect(onUpdate.mock.calls).toEqual([['a'], ['ab']])
    })

    it('emits update:modelValue with an empty text when cleared', async () => {
      const onUpdate = vi.fn()
      const screen = await render(() => <Input {...complete} onUpdate:modelValue={onUpdate} />)
      await showClear(screen.container)

      await userEvent.click(screen.container.querySelector<HTMLElement>(CLEAR)!)

      expect(screen.container.querySelector<HTMLInputElement>(INPUT)!.value).toBe('')
      expect(onUpdate.mock.calls).toEqual([['']])
    })

    // Prop icon
    it('focuses the field when the leading icon is pressed', async () => {
      const screen = await render(() => <Input icon="search" />)

      await userEvent.click(screen.container.querySelector<HTMLElement>(LEADING)!)

      await expect.poll(() => document.activeElement).toBe(screen.container.querySelector(INPUT))
    })

    // Prop trailingIcon
    it('focuses the field when the trailing icon is pressed', async () => {
      const screen = await render(() => <Input trailingIcon="chevronDown" />)

      await userEvent.click(screen.container.querySelector<HTMLElement>(TRAILING)!)

      await expect.poll(() => document.activeElement).toBe(screen.container.querySelector(INPUT))
    })

    // Prop clearable
    it('returns focus to the field when cleared', async () => {
      const screen = await render(() => viewInput())
      await showClear(screen.container)

      await userEvent.click(screen.container.querySelector<HTMLElement>(CLEAR)!)

      await expect.poll(() => document.activeElement).toBe(screen.container.querySelector(INPUT))
    })

    // Behavior localization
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
