import { describe, expect, it, vi } from 'vitest'
import { render } from 'vitest-browser-vue'
import { ref, type VNodeChild } from 'vue'
import {
  FormField,
  iconAttrsExclude,
  Switch,
  type SwitchThumbState,
  switchSizes,
  themeColors,
} from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slotDot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="switch-root"]'

const name = { 'aria-label': 'Email notifications' }
const on = { ...name, defaultValue: true }
const icons = { checkedIcon: 'check', uncheckedIcon: 'x' } as const

const rootKept = ['role', 'aria-checked', 'aria-busy']

const formField =
  (props: Record<string, unknown> = {}) =>
  (control: VNodeChild) => (
    <FormField label="Email notifications" description="Sent once a day." {...props}>
      {control}
    </FormField>
  )

const viewSwitch = (props: Record<string, unknown> = {}) => (
  <Switch {...on} checkedIcon="check" {...props} />
)

const isChecked = (container: Element) =>
  container.querySelector(ROOT)?.getAttribute('aria-checked')

describe('Switch', () => {
  describe('showcases', () => {
    snapshotShowcases(Switch, [
      // Default
      ['every switch', { props: name }],
      // Color
      ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { ...on, color } }]),
      ['with color custom token', { props: { ...on, color: 'custom' } }],
      ['with color not a token', { props: { ...on, color: '#db2777' } }],
      // Size
      ...switchSizes.map((size): Showcase => [`with size ${size}`, { props: { ...on, size } }]),
      ['with size unknown', { props: { ...on, size: 'xxl' } }],
      // CheckedIcon
      ['with checkedIcon', { props: { ...on, ...icons } }],
      // UncheckedIcon
      ['with uncheckedIcon', { props: { ...name, ...icons } }],
      // Loading
      ['with loading', { props: { ...name, loading: true } }],
      ['with loading and checkedIcon', { props: { ...on, ...icons, loading: true } }],
      [
        'with loading and loadingIcon',
        { props: { ...name, loading: true, loadingIcon: 'refresh' } },
      ],
      // Disabled
      ['with disabled', { props: { ...on, disabled: true } }],
      // ReadOnly
      ['with readOnly', { props: { ...on, readOnly: true } }],
      // Required
      ['with required', { props: { ...name, required: true } }],
      // Slots
      ['with thumb slot', { props: { ...on, ...icons }, slots: { thumb: slotDot('thumb') } }],
      // FormField
      ['in formField', { wrap: formField() }],
      ['in formField invalid', { wrap: formField({ error: 'Turn it on to continue.' }) }],
      ['in formField size', { wrap: formField({ size: 'xl' }) }],
      [
        'in formField size with own size',
        { wrap: formField({ size: 'lg' }), props: { size: 'xs' } },
      ],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'switch',
      nodes: ['root', 'thumb', 'icon'],
      render: viewSwitch,
      kept: { root: rootKept, icon: iconAttrsExclude },
    })

    attrsTests({ name: 'switch', render: viewSwitch, kept: rootKept })

    // Model
    it('emits update:modelValue as it turns on and off', async () => {
      const onUpdate = vi.fn()
      const screen = await render(() => <Switch {...name} onUpdate:modelValue={onUpdate} />)

      await screen.getByRole('switch').click()
      await screen.getByRole('switch').click()

      expect(onUpdate.mock.calls).toEqual([[true], [false]])
    })

    it('follows modelValue, and only modelValue', async () => {
      const model = ref(false)
      const screen = await render(() => <Switch {...name} modelValue={model.value} />)

      await screen.getByRole('switch').click()
      expect(isChecked(screen.container)).toBe('false')

      model.value = true
      await expect.poll(() => isChecked(screen.container)).toBe('true')
    })

    it('submits value under name, in the form that form names', async () => {
      const screen = await render(() => (
        <div>
          <form id="settings" />
          <Switch {...on} name="notifications" value="daily" form="settings" />
        </div>
      ))

      expect([...new FormData(screen.container.querySelector('form')!)]).toEqual([
        ['notifications', 'daily'],
      ])
    })

    it('submits under the name of its FormField over its own', async () => {
      const screen = await render(() => (
        <form>
          <FormField label="Email notifications" name="field-name">
            <Switch defaultValue name="own-name" />
          </FormField>
        </form>
      ))

      expect([...new FormData(screen.container.querySelector('form')!)]).toEqual([
        ['field-name', 'on'],
      ])
    })

    // Events
    it('emits checkedChange with the new state and its details', async () => {
      const onCheckedChange = vi.fn()
      const screen = await render(() => <Switch {...name} onCheckedChange={onCheckedChange} />)

      await screen.getByRole('switch').click()

      expect(onCheckedChange.mock.calls).toEqual([
        [true, expect.objectContaining({ reason: 'press' })],
      ])
    })

    it('ignores presses while loading, without emitting', async () => {
      const onCheckedChange = vi.fn()
      const onUpdate = vi.fn()
      const screen = await render(() => (
        <Switch
          {...name}
          loading
          onCheckedChange={onCheckedChange}
          onUpdate:modelValue={onUpdate}
        />
      ))

      await screen.getByRole('switch').click()

      expect(isChecked(screen.container)).toBe('false')
      expect(onCheckedChange).not.toHaveBeenCalled()
      expect(onUpdate).not.toHaveBeenCalled()
    })

    it('lets imperative changes through while loading', async () => {
      const expose = ref<InstanceType<typeof Switch>>()
      const onCheckedChange = vi.fn()
      const screen = await render(() => (
        <Switch ref={expose} {...name} loading onCheckedChange={onCheckedChange} />
      ))

      expect(expose.value!.setChecked(true)).toBe(true)

      expect(onCheckedChange.mock.calls).toEqual([
        [true, expect.objectContaining({ reason: 'imperative' })],
      ])
      await expect.poll(() => isChecked(screen.container)).toBe('true')
    })

    // Slot props
    it('gives its state to the thumb slot', async () => {
      const thumb = vi.fn<(state: SwitchThumbState) => string>(() => 'Thumb')
      await render(() => (
        <Switch {...on} loading>
          {{ thumb }}
        </Switch>
      ))

      expect(thumb.mock.calls.at(-1)![0]).toEqual({ checked: true, loading: true })
    })

    // Expose
    it('exposes toggle, setChecked and getChecked', async () => {
      const expose = ref<InstanceType<typeof Switch>>()
      const onCheckedChange = vi.fn()
      const screen = await render(() => (
        <Switch ref={expose} {...name} onCheckedChange={onCheckedChange} />
      ))

      expect(expose.value!.toggle()).toBe(true)
      expect(expose.value!.getChecked()).toBe(true)
      expect(expose.value!.setChecked(false, { reason: 'press' })).toBe(true)

      expect(expose.value!.getChecked()).toBe(false)
      expect(onCheckedChange.mock.calls).toEqual([
        [true, expect.objectContaining({ reason: 'imperative' })],
        [false, expect.objectContaining({ reason: 'press' })],
      ])
      await expect.poll(() => isChecked(screen.container)).toBe('false')
    })

    it('exposes focus, which focuses it', async () => {
      const expose = ref<InstanceType<typeof Switch>>()
      const screen = await render(() => <Switch ref={expose} {...name} />)

      expose.value!.focus()

      await expect.element(screen.getByRole('switch')).toHaveFocus()
    })
  })
})
