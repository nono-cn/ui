import { describe, expect, it, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import { ref, type VNodeChild } from 'vue'
import {
  FormField,
  iconAttrsExclude,
  RadioGroup,
  radioGroupIndicators,
  type RadioGroupItemState,
  radioGroupOrientations,
  radioGroupRadioAttrsExclude,
  radioGroupRootAttrsExclude,
  radioGroupSizes,
  radioGroupVariantNames,
  themeColors,
} from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const CHECKED = '[data-ui="radio-group-radio"][data-checked]'

const items = [
  { value: 'personal', label: 'Personal' },
  { value: 'team', label: 'Team' },
]

const completeItems = [
  { ...items[0]!, description: 'Only for you.', icon: 'user' },
  { ...items[1]!, description: 'For you and your teammates.', icon: 'folder' },
] as const

const withoutText = (key: 'label' | 'description') =>
  completeItems.map((item) => ({ ...item, [key]: undefined }))

const defaultValue = 'personal'
const basic = { items, defaultValue }
const complete = { items: completeItems, defaultValue }

const formField =
  (props: Record<string, unknown> = {}) =>
  (radioGroup: VNodeChild) => (
    <FormField label="Workspace" description="You can change it later." {...props}>
      {radioGroup}
    </FormField>
  )

const viewRadioGroup = (props: Record<string, unknown> = {}) => (
  <RadioGroup items={[completeItems[0]]} defaultValue={defaultValue} {...props} />
)

const checkedName = (container: Element) =>
  container.querySelector(CHECKED)?.closest('label')?.textContent

describe('RadioGroup', () => {
  describe('showcases', () => {
    snapshotShowcases(RadioGroup, [
      // Default
      ['every radio group', { props: { items } }],
      // Items
      ['with items label', { props: basic }],
      [
        'with items without label',
        {
          props: {
            ...basic,
            items: withoutText('label').map((item) => ({ ...item, description: undefined })),
            ui: {
              radio: ({ item }: RadioGroupItemState) => ({ 'aria-label': item.value }),
            },
          },
        },
      ],
      [
        'with items description',
        { props: { ...basic, items: completeItems.map((item) => ({ ...item, icon: undefined })) } },
      ],
      [
        'with items icon',
        {
          props: {
            ...basic,
            items: withoutText('description'),
          },
        },
      ],
      [
        'with items disabled',
        { props: { ...basic, items: [items[0], { ...items[1], disabled: true }] } },
      ],
      ['with items empty', { props: { items: [] } }],
      // Orientation
      ...radioGroupOrientations.map((orientation): Showcase => [
        `with orientation ${orientation}`,
        { props: { ...basic, orientation } },
      ]),
      ['with orientation unknown', { props: { ...basic, orientation: 'diagonal' } }],
      // Variant
      ...radioGroupVariantNames.map((variant): Showcase => [
        `with variant ${variant}`,
        { props: { ...complete, variant } },
      ]),
      ['with variant unknown', { props: { ...complete, variant: 'ghost' } }],
      // Variant and orientation
      [
        'with variant card and orientation horizontal',
        { props: { ...basic, variant: 'card', orientation: 'horizontal' } },
      ],
      [
        'with variant table and orientation horizontal',
        { props: { ...basic, variant: 'table', orientation: 'horizontal' } },
      ],
      // Indicator
      ...radioGroupIndicators.map((indicator): Showcase => [
        `with indicator ${indicator}`,
        { props: { ...complete, indicator } },
      ]),
      ['with indicator unknown', { props: { ...complete, indicator: 'middle' } }],
      // Indicator and variant
      [
        'with indicator hidden and variant card',
        { props: { ...complete, indicator: 'hidden', variant: 'card' } },
      ],
      [
        'with indicator hidden and variant table',
        { props: { ...complete, indicator: 'hidden', variant: 'table' } },
      ],
      // Color
      ...themeColors.map((color): Showcase => [
        `with color ${color}`,
        { props: { ...basic, color } },
      ]),
      ['with color custom token', { props: { ...basic, color: 'custom' } }],
      ['with color not a token', { props: { ...basic, color: '#db2777' } }],
      // Size
      ...radioGroupSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { ...complete, size } },
      ]),
      ['with size unknown', { props: { ...complete, size: 'xxl' } }],
      // Size and variant card
      ...radioGroupSizes.map((size): Showcase => [
        `with size ${size} and variant card`,
        { props: { ...complete, size, variant: 'card' } },
      ]),
      // Size and variant table
      ...radioGroupSizes.map((size): Showcase => [
        `with size ${size} and variant table`,
        { props: { ...complete, size, variant: 'table' } },
      ]),
      // Disabled
      ['with disabled', { props: { ...basic, disabled: true } }],
      // ReadOnly
      ['with readOnly', { props: { ...basic, readOnly: true } }],
      // Required
      ['with required', { props: { items, required: true } }],
      // Slots
      ['with item slot', { props: complete, slots: { item: slot('item') } }],
      [
        'with label slot',
        { props: { ...complete, items: withoutText('label') }, slots: { label: slot('label') } },
      ],
      [
        'with description slot',
        {
          props: { ...complete, items: withoutText('description') },
          slots: { description: slot('description') },
        },
      ],
      // FormField
      ['in formField', { wrap: formField(), props: basic }],
      [
        'in formField invalid',
        { wrap: formField({ error: 'Choose a workspace.' }), props: { items } },
      ],
      ['in formField required', { wrap: formField({ required: true }), props: { items } }],
      [
        'in formField required with own required',
        { wrap: formField({ required: true }), props: { items, required: false } },
      ],
      ['in formField size', { wrap: formField({ size: 'xl' }), props: basic }],
      [
        'in formField size with own size',
        { wrap: formField({ size: 'lg' }), props: { ...basic, size: 'xs' } },
      ],
      ['in formField disabled', { wrap: formField({ disabled: true }), props: basic }],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'radio-group',
      nodes: [
        'root',
        'item',
        'container',
        'radio',
        'indicator',
        'icon',
        'content',
        'label',
        'description',
      ],
      render: viewRadioGroup,
      kept: {
        root: radioGroupRootAttrsExclude,
        radio: radioGroupRadioAttrsExclude,
        icon: iconAttrsExclude,
      },
    })

    attrsTests({
      name: 'radio-group',
      render: viewRadioGroup,
      kept: radioGroupRootAttrsExclude,
    })

    // Model
    it('emits update:modelValue with the value of the pressed option', async () => {
      const onUpdate = vi.fn()
      const screen = await render(() => <RadioGroup {...basic} onUpdate:modelValue={onUpdate} />)

      await screen.getByRole('radio', { name: 'Team' }).click()

      expect(onUpdate.mock.calls).toEqual([['team']])
    })

    it('follows modelValue, and only modelValue', async () => {
      const model = ref<string | null>('personal')
      const screen = await render(() => <RadioGroup items={items} modelValue={model.value} />)

      await screen.getByRole('radio', { name: 'Team' }).click()
      expect(checkedName(screen.container)).toBe('Personal')

      model.value = 'team'
      await expect.poll(() => checkedName(screen.container)).toBe('Team')

      model.value = null
      await expect.poll(() => checkedName(screen.container)).toBeUndefined()
    })

    it('submits the checked value under name, in the form that form names', async () => {
      const screen = await render(() => (
        <div>
          <form id="checkout" />
          <RadioGroup {...basic} name="workspace" form="checkout" />
        </div>
      ))

      expect([...new FormData(screen.container.querySelector('form')!)]).toEqual([
        ['workspace', 'personal'],
      ])
    })

    // Events
    it('emits valueChange with the value and its details', async () => {
      const onValueChange = vi.fn()
      const screen = await render(() => <RadioGroup {...basic} onValueChange={onValueChange} />)

      await screen.getByRole('radio', { name: 'Team' }).click()

      expect(onValueChange.mock.calls).toEqual([
        ['team', expect.objectContaining({ reason: 'item-press' })],
      ])
    })

    // Slot props
    it.each(['item', 'label', 'description'])(
      'gives the state of each option to the %s slot',
      async (name) => {
        const options = [items[0]!, { ...items[1]!, disabled: true }]
        const content = vi.fn<(state: RadioGroupItemState) => string>(() => 'Content')
        await render(() => (
          <RadioGroup items={options} defaultValue={defaultValue}>
            {{ [name]: content }}
          </RadioGroup>
        ))

        expect(content.mock.calls.slice(-2).map(([state]) => state)).toMatchObject([
          { item: options[0], index: 0, checked: true, disabled: false },
          { item: options[1], index: 1, checked: false, disabled: true },
        ])
      },
    )

    it('gives every option as disabled to its slots in a disabled group', async () => {
      const label = vi.fn<(state: RadioGroupItemState) => string>(() => 'Label')
      await render(() => (
        <RadioGroup {...basic} disabled>
          {{ label }}
        </RadioGroup>
      ))

      expect(label.mock.calls.slice(-2).map(([state]) => state.disabled)).toEqual([true, true])
    })

    // Expose
    it('exposes getValue and setValue, which takes a reason', async () => {
      const expose = ref<InstanceType<typeof RadioGroup>>()
      const onValueChange = vi.fn()
      const screen = await render(() => (
        <RadioGroup ref={expose} {...basic} onValueChange={onValueChange} />
      ))

      expect(expose.value!.getValue()).toBe('personal')
      expect(expose.value!.setValue('team', { reason: 'item-press' })).toBe(true)

      expect(expose.value!.getValue()).toBe('team')
      expect(onValueChange.mock.calls).toEqual([
        ['team', expect.objectContaining({ reason: 'item-press' })],
      ])
      await expect.poll(() => checkedName(screen.container)).toBe('Team')
    })

    it('exposes focus, which focuses the checked radio', async () => {
      const expose = ref<InstanceType<typeof RadioGroup>>()
      const screen = await render(() => (
        <RadioGroup ref={expose} items={items} defaultValue="team" />
      ))

      expose.value!.focus()

      await expect.element(screen.getByRole('radio', { name: 'Team' })).toHaveFocus()
    })

    // Keyboard
    it.each([
      ['wrap by default', undefined, 'Personal'],
      ['stop at the ends when loop is false', false, 'Team'],
    ])('arrow keys %s', async (_, loop, checked) => {
      const screen = await render(() => (
        <RadioGroup items={items} defaultValue="team" loop={loop} />
      ))

      await userEvent.tab()
      await expect.element(screen.getByRole('radio', { name: 'Team' })).toHaveFocus()
      await userEvent.keyboard('{ArrowDown}')

      await expect.poll(() => checkedName(screen.container)).toBe(checked)
    })
  })
})
