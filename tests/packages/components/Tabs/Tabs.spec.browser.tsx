import { beforeAll, describe, expect, it, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import { ref } from 'vue'
import {
  iconAttrsExclude,
  Tabs,
  type TabsActivation,
  type TabsItemContext,
  tabsOrientations,
  tabsSizes,
  tabsVariantNames,
  themeColors,
} from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const MEASURED = /(--active-tab-[a-z]+): -?[\d.]+px/g

const SELECTED = '[data-ui="tabs-tab"][aria-selected="true"]'

const items = [
  { value: 'account', label: 'Account', content: 'Update your name and email.' },
  { value: 'password', label: 'Password', content: 'Choose a new password.' },
  { value: 'billing', label: 'Billing', content: 'Change your plan.' },
]

const completeItems = [
  { ...items[0]!, icon: 'user', trailingIcon: 'chevronRight' },
  { ...items[1]!, icon: 'lock', trailingIcon: 'chevronRight' },
  { ...items[2]!, icon: 'folder', trailingIcon: 'chevronRight' },
] as const

const withoutKey = (key: 'label' | 'icon' | 'trailingIcon') =>
  completeItems.map((item) => ({ ...item, [key]: undefined }))

const iconOnly = completeItems.map((item) => ({
  ...item,
  label: undefined,
  trailingIcon: undefined,
}))

const labelFromValue = ({ item }: TabsItemContext) => ({ 'aria-label': item.value })

const viewTabs = (props: Record<string, unknown> = {}) => (
  <Tabs items={[completeItems[0]]} {...props} />
)

const selectedName = (container: Element) => container.querySelector(SELECTED)?.textContent

describe('Tabs', () => {
  describe('showcases', () => {
    // The indicator's position is measured from the fonts and the timing of layout, so it varies.
    beforeAll(() => {
      expect.addSnapshotSerializer({
        test: (value) => typeof value === 'string' && value.search(MEASURED) >= 0,
        serialize: (value: string, config, indentation, depth, refs, printer) =>
          printer(value.replace(MEASURED, '$1: measured'), config, indentation, depth, refs),
      })
    })

    snapshotShowcases(Tabs, [
      // Default
      ['every tabs', { props: { items } }],
      // Items
      ['with items without label', { props: { items: iconOnly, ui: { tab: labelFromValue } } }],
      ['with items icon', { props: { items: withoutKey('trailingIcon') } }],
      ['with items trailingIcon', { props: { items: withoutKey('icon') } }],
      [
        'with items disabled',
        { props: { items: [items[0], { ...items[1], disabled: true }, items[2]] } },
      ],
      ['with items empty', { props: { items: [] } }],
      // Orientation
      ...tabsOrientations.map((orientation): Showcase => [
        `with orientation ${orientation}`,
        { props: { items, orientation } },
      ]),
      ['with orientation unknown', { props: { items, orientation: 'diagonal' } }],
      // Content
      ['without content', { props: { items, content: false } }],
      // KeepMounted
      ['with keepMounted', { props: { items, keepMounted: true } }],
      // HiddenUntilFound
      ['with hiddenUntilFound', { props: { items, hiddenUntilFound: true } }],
      // Variant
      ...tabsVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { items, variant } },
      ]),
      ['with variant unknown', { props: { items, variant: 'ghost' } }],
      // Variant and orientation
      [
        'with variant link and orientation vertical',
        { props: { items, variant: 'link', orientation: 'vertical' } },
      ],
      // Color
      ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { items, color } }]),
      ['with color custom token', { props: { items, color: 'custom' } }],
      ['with color not a token', { props: { items, color: '#db2777' } }],
      // Size
      ...tabsSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { items: completeItems, size } },
      ]),
      ['with size unknown', { props: { items: completeItems, size: 'xxl' } }],
      // Size and variant link
      ...tabsSizes.map((size): Showcase => [
        `with size ${size} and variant link`,
        { props: { items: completeItems, size, variant: 'link' } },
      ]),
      // Slots
      [
        'with leading slot',
        { props: { items: withoutKey('icon') }, slots: { leading: slot('leading') } },
      ],
      [
        'with label slot',
        { props: { items: withoutKey('label') }, slots: { label: slot('label') } },
      ],
      [
        'with trailing slot',
        { props: { items: withoutKey('trailingIcon') }, slots: { trailing: slot('trailing') } },
      ],
      ['with content slot', { props: { items }, slots: { content: slot('content') } }],
      [
        'with item slot content slot',
        {
          props: { items: [{ ...items[0]!, slot: 'account' }, ...items.slice(1)] },
          slots: { content: slot('content'), 'account-content': slot('account-content') },
        },
      ],
      [
        'with item slot without its slot',
        {
          props: { items: [{ ...items[0]!, slot: 'account' }, ...items.slice(1)] },
          slots: { content: slot('content') },
        },
      ],
      // Model
      ['with defaultValue', { props: { items, defaultValue: 'password' } }],
      ['with modelValue null', { props: { items, modelValue: null } }],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'tabs',
      nodes: [
        'root',
        'list',
        'indicator',
        'tab',
        'leading',
        'icon',
        'label',
        'trailing',
        'trailingIcon',
        'panel',
      ],
      render: viewTabs,
      kept: {
        list: ['role'],
        indicator: ['role'],
        tab: ['role', 'tabindex', 'aria-selected', 'aria-controls'],
        icon: iconAttrsExclude,
        trailingIcon: iconAttrsExclude,
        panel: ['role'],
      },
    })

    attrsTests({ name: 'tabs', render: viewTabs })

    // Model
    it('emits update:modelValue with the value of the pressed tab', async () => {
      const onUpdate = vi.fn()
      const screen = await render(() => <Tabs items={items} onUpdate:modelValue={onUpdate} />)

      await screen.getByRole('tab', { name: 'Password' }).click()

      expect(onUpdate.mock.calls).toEqual([['password']])
    })

    it('follows modelValue, and only modelValue', async () => {
      const model = ref<string | null>('account')
      const screen = await render(() => <Tabs items={items} modelValue={model.value} />)

      await screen.getByRole('tab', { name: 'Password' }).click()
      expect(selectedName(screen.container)).toBe('Account')

      model.value = 'billing'
      await expect.poll(() => selectedName(screen.container)).toBe('Billing')

      model.value = null
      await expect.poll(() => selectedName(screen.container)).toBeUndefined()
    })

    // Events
    it('emits valueChange with the value and its details', async () => {
      const onValueChange = vi.fn()
      const screen = await render(() => <Tabs items={items} onValueChange={onValueChange} />)

      await screen.getByRole('tab', { name: 'Password' }).click()

      expect(onValueChange.mock.calls).toEqual([
        ['password', expect.objectContaining({ reason: 'item-press' })],
      ])
    })

    // Slot props
    it.each(['leading', 'label', 'trailing', 'content'])(
      'gives the state of each tab to the %s slot',
      async (name) => {
        const tabs = [items[0]!, { ...items[1]!, disabled: true }]
        const content = vi.fn<(state: TabsItemContext) => string>(() => 'Content')
        await render(() => (
          <Tabs items={tabs} keepMounted>
            {{ [name]: content }}
          </Tabs>
        ))

        expect(content.mock.calls.slice(-2).map(([state]) => state)).toMatchObject([
          { item: tabs[0], index: 0, selected: true, disabled: false },
          { item: tabs[1], index: 1, selected: false, disabled: true },
        ])
      },
    )

    // Expose
    it('exposes getValue, setValue and select, which take a reason', async () => {
      const expose = ref<InstanceType<typeof Tabs>>()
      const onValueChange = vi.fn()
      const screen = await render(() => (
        <Tabs ref={expose} items={items} onValueChange={onValueChange} />
      ))

      expect(expose.value!.getValue()).toBe('account')
      expect(expose.value!.setValue('password', { reason: 'item-press' })).toBe(true)
      expect(expose.value!.getValue()).toBe('password')
      expect(expose.value!.select('billing')).toBe(true)

      expect(expose.value!.getValue()).toBe('billing')
      expect(onValueChange.mock.calls).toEqual([
        ['password', expect.objectContaining({ reason: 'item-press' })],
        ['billing', expect.objectContaining({ reason: 'imperative' })],
      ])
      await expect.poll(() => selectedName(screen.container)).toBe('Billing')
    })

    it('exposes focus, which focuses the selected tab', async () => {
      const expose = ref<InstanceType<typeof Tabs>>()
      const screen = await render(() => <Tabs ref={expose} items={items} defaultValue="password" />)

      expose.value!.focus()

      await expect.element(screen.getByRole('tab', { name: 'Password' })).toHaveFocus()
    })

    // Keyboard
    it.each([
      ['select the focused tab by default', undefined, 'Password'],
      ['select the focused tab with an unknown activation', 'hover', 'Password'],
      ['only move focus with manual activation', 'manual', 'Account'],
    ])('arrow keys %s', async (_, activation, selected) => {
      const screen = await render(() => (
        <Tabs items={items} activation={activation as TabsActivation} />
      ))

      await userEvent.tab()
      await userEvent.keyboard('{ArrowRight}')

      await expect.element(screen.getByRole('tab', { name: 'Password' })).toHaveFocus()
      await expect.poll(() => selectedName(screen.container)).toBe(selected)
    })

    it('selects the focused tab with Enter with manual activation', async () => {
      const screen = await render(() => <Tabs items={items} activation="manual" />)

      await userEvent.tab()
      await userEvent.keyboard('{ArrowRight}{Enter}')

      await expect.poll(() => selectedName(screen.container)).toBe('Password')
    })

    it.each([
      ['wrap by default', undefined, 'Account'],
      ['stop at the ends when loop is false', false, 'Billing'],
    ])('arrow keys %s', async (_, loop, focused) => {
      const screen = await render(() => <Tabs items={items} defaultValue="billing" loop={loop} />)

      await userEvent.tab()
      await userEvent.keyboard('{ArrowRight}')

      await expect.element(screen.getByRole('tab', { name: focused })).toHaveFocus()
    })
  })
})
