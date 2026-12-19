import { describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { ref, type VNodeChild } from 'vue'
import {
  Checkbox,
  type CheckboxIndicatorState,
  checkboxRootAttrsExclude,
  checkboxSizes,
  type CheckedState,
  FormField,
  iconAttrsExclude,
  themeColors,
} from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slotDot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="checkbox-root"]'

const name = 'Accept terms'
const checked = { 'aria-label': name, defaultValue: true }
const indeterminate = { 'aria-label': name, defaultValue: 'indeterminate' as const }

const formField =
  (props: Record<string, unknown> = {}) =>
  (checkbox: VNodeChild) => (
    <FormField label={name} description="You can read them first." {...props}>
      {checkbox}
    </FormField>
  )

const viewCheckbox = (props: Record<string, unknown> = {}) => <Checkbox {...checked} {...props} />

const checkedState = (container: Element) =>
  container.querySelector(ROOT)?.getAttribute('aria-checked')

describe('Checkbox', () => {
  describe('showcases', () => {
    snapshotShowcases(Checkbox, [
      // Default
      ['every checkbox', {}],
      // Color
      ...themeColors.map((color): Showcase => [
        `with color ${color}`,
        { props: { ...checked, color } },
      ]),
      ['with color custom token', { props: { ...checked, color: 'custom' } }],
      ['with color not a token', { props: { ...checked, color: '#db2777' } }],
      // Size
      ...checkboxSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { ...checked, size } },
      ]),
      ['with size unknown', { props: { ...checked, size: 'xxl' } }],
      // Icon
      ['with icon check', { props: checked }],
      ['with icon heart', { props: { ...checked, icon: 'heart' } }],
      // IndeterminateIcon
      ['with indeterminateIcon minus', { props: indeterminate }],
      ['with indeterminateIcon x', { props: { ...indeterminate, indeterminateIcon: 'x' } }],
      // Disabled
      ['with disabled', { props: { ...checked, disabled: true } }],
      // ReadOnly
      ['with readOnly', { props: { ...checked, readOnly: true } }],
      // Required
      ['with required', { props: { 'aria-label': name, required: true } }],
      // Slots
      ['with indicator slot', { props: checked, slots: { indicator: slotDot('indicator') } }],
      // FormField
      ['in formField', { wrap: formField() }],
      ['in formField invalid', { wrap: formField({ error: 'Accept the terms to go on.' }) }],
      ['in formField size', { wrap: formField({ size: 'xl' }), props: { defaultValue: true } }],
      [
        'in formField size with own size',
        { wrap: formField({ size: 'lg' }), props: { defaultValue: true, size: 'xs' } },
      ],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'checkbox',
      nodes: ['root', 'indicator', 'icon'],
      render: viewCheckbox,
      kept: { root: checkboxRootAttrsExclude, icon: iconAttrsExclude },
    })

    attrsTests({ name: 'checkbox', render: viewCheckbox, kept: checkboxRootAttrsExclude })

    // Model
    it('emits update:modelValue as it is pressed', async () => {
      const onUpdate = vi.fn()
      const screen = await render(() => (
        <Checkbox aria-label={name} onUpdate:modelValue={onUpdate} />
      ))

      await screen.getByRole('checkbox').click()
      await screen.getByRole('checkbox').click()

      expect(onUpdate.mock.calls).toEqual([[true], [false]])
    })

    it('follows modelValue, and only modelValue', async () => {
      const model = ref<CheckedState>(false)
      const screen = await render(() => <Checkbox aria-label={name} modelValue={model.value} />)

      await screen.getByRole('checkbox').click()
      expect(checkedState(screen.container)).toBe('false')

      model.value = 'indeterminate'
      await expect.poll(() => checkedState(screen.container)).toBe('mixed')
    })

    it('submits value under name while checked, in the form that form names', async () => {
      const screen = await render(() => (
        <div>
          <form id="signup" />
          <Checkbox {...checked} name="terms" value="accepted" form="signup" />
        </div>
      ))

      expect([...new FormData(screen.container.querySelector('form')!)]).toEqual([
        ['terms', 'accepted'],
      ])
    })

    it('submits under the name of its FormField', async () => {
      const screen = await render(() => (
        <form>
          <FormField label={name} name="field-terms">
            <Checkbox defaultValue name="terms" />
          </FormField>
        </form>
      ))

      expect([...new FormData(screen.container.querySelector('form')!)]).toEqual([
        ['field-terms', 'on'],
      ])
    })

    // Events
    it('emits checkedChange with the new state and its details', async () => {
      const onCheckedChange = vi.fn()
      const screen = await render(() => (
        <Checkbox aria-label={name} onCheckedChange={onCheckedChange} />
      ))

      await screen.getByRole('checkbox').click()

      expect(onCheckedChange.mock.calls).toEqual([
        [true, expect.objectContaining({ reason: 'press' })],
      ])
    })

    // Slot props
    it('gives its state to the indicator slot', async () => {
      const indicator = vi.fn<(state: CheckboxIndicatorState) => string>(() => 'Indicator')
      await render(() => <Checkbox {...indeterminate}>{{ indicator }}</Checkbox>)

      expect(indicator.mock.lastCall?.[0]).toEqual({ checked: false, indeterminate: true })
    })

    // Expose
    it('exposes toggle, setChecked and getChecked', async () => {
      const expose = ref<InstanceType<typeof Checkbox>>()
      const onCheckedChange = vi.fn()
      const screen = await render(() => (
        <Checkbox ref={expose} aria-label={name} onCheckedChange={onCheckedChange} />
      ))

      expect(expose.value!.getChecked()).toBe(false)
      expect(expose.value!.toggle()).toBe(true)
      expect(expose.value!.getChecked()).toBe(true)
      expect(expose.value!.setChecked('indeterminate', { reason: 'press' })).toBe(true)

      expect(expose.value!.getChecked()).toBe('indeterminate')
      expect(onCheckedChange.mock.calls).toEqual([
        [true, expect.objectContaining({ reason: 'imperative' })],
        ['indeterminate', expect.objectContaining({ reason: 'press' })],
      ])
      await expect.poll(() => checkedState(screen.container)).toBe('mixed')
    })

    it('exposes focus, which focuses it', async () => {
      const expose = ref<InstanceType<typeof Checkbox>>()
      const screen = await render(() => <Checkbox ref={expose} aria-label={name} />)

      expose.value!.focus()

      await expect.element(screen.getByRole('checkbox')).toHaveFocus()
    })
  })
})
