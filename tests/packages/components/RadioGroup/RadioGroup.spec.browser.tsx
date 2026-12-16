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
  type RadioGroupUi,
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

const radio = (container: Element, name: string) =>
  [...container.querySelectorAll<HTMLElement>('[data-ui="radio-group-item"]')]
    .find((item) => item.textContent?.includes(name))!
    .querySelector<HTMLElement>('[data-ui="radio-group-radio"]')!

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
      [
        'with variant table and orientation horizontal',
        { props: { ...complete, variant: 'table', orientation: 'horizontal' } },
      ],
      ['with variant unknown', { props: { ...complete, variant: 'ghost' } }],
      // Indicator
      ...radioGroupIndicators.map((indicator): Showcase => [
        `with indicator ${indicator}`,
        { props: { ...complete, indicator } },
      ]),
      [
        'with indicator hidden and variant card',
        { props: { ...complete, indicator: 'hidden', variant: 'card' } },
      ],
      ['with indicator unknown', { props: { ...complete, indicator: 'middle' } }],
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
        { props: { ...complete, variant: 'card', size } },
      ]),
      ['with size unknown', { props: { ...complete, variant: 'card', size: 'xxl' } }],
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

    // it('emits valueChange with its reason and update:modelValue as an option is pressed', async () => {
    //   const onUpdate = vi.fn()
    //   const onValueChange = vi.fn()
    //   const { container } = await render(() => (
    //     <RadioGroup {...basic} onUpdate:modelValue={onUpdate} onValueChange={onValueChange} />
    //   ))

    //   await userEvent.click(radio(container, 'Team'))

    //   expect(onUpdate.mock.calls).toEqual([['team']])
    //   expect(onValueChange.mock.calls).toEqual([
    //     ['team', expect.objectContaining({ reason: 'item-press' })],
    //   ])
    // })

    // it('follows modelValue', async () => {
    //   const model = ref('personal')
    //   const { container } = await render(() => (
    //     <RadioGroup items={items} modelValue={model.value} />
    //   ))

    //   expect(checkedName(container)).toBe('Personal')

    //   model.value = 'team'
    //   await expect.poll(() => checkedName(container)).toBe('Team')
    // })

    // it('submits the checked value under name, in the form that form names', async () => {
    //   const { container } = await render(() => (
    //     <div>
    //       <form id="checkout" />
    //       <RadioGroup {...basic} name="workspace" form="checkout" />
    //     </div>
    //   ))

    //   expect([...new FormData(container.querySelector('form')!)]).toEqual([
    //     ['workspace', 'personal'],
    //   ])
    // })

    // it('gives the state of each option to its slots and ui', async () => {
    //   const options = [items[0]!, { ...items[1]!, disabled: true }]
    //   const states = [
    //     { item: options[0], index: 0, checked: true, disabled: false },
    //     { item: options[1], index: 1, checked: false, disabled: true },
    //   ]
    //   const label = vi.fn<(state: RadioGroupItemState) => string>(() => 'Label')
    //   const description = vi.fn<(state: RadioGroupItemState) => string>(() => 'Description')
    //   const ui = vi.fn<NonNullable<RadioGroupUi['item']>>(() => ({}))
    //   await render(() => (
    //     <RadioGroup items={options} defaultValue="personal" ui={{ item: ui }}>
    //       {{ label, description }}
    //     </RadioGroup>
    //   ))

    //   for (const received of [label, description, ui]) {
    //     expect(received.mock.calls.slice(-2).map(([state]) => state)).toMatchObject(states)
    //   }
    // })

    // it('gives the state of each option to the item slot, all disabled in a disabled group', async () => {
    //   const item = vi.fn<(state: RadioGroupItemState) => string>(() => 'Option')
    //   await render(() => (
    //     <RadioGroup {...basic} disabled>
    //       {{ item }}
    //     </RadioGroup>
    //   ))

    //   expect(item.mock.calls.slice(-2).map(([state]) => state)).toMatchObject([
    //     { item: items[0], index: 0, checked: true, disabled: true },
    //     { item: items[1], index: 1, checked: false, disabled: true },
    //   ])
    // })

    // it('exposes getValue, setValue and focus', async () => {
    //   const expose = ref<InstanceType<typeof RadioGroup>>()
    //   const onValueChange = vi.fn()
    //   const { container } = await render(() => (
    //     <RadioGroup ref={expose} {...basic} onValueChange={onValueChange} />
    //   ))

    //   expect(expose.value!.getValue()).toBe('personal')

    //   expect(expose.value!.setValue('team', { reason: 'item-press' })).toBe(true)
    //   expect(expose.value!.getValue()).toBe('team')
    //   expect(onValueChange.mock.calls).toEqual([
    //     ['team', expect.objectContaining({ reason: 'item-press' })],
    //   ])

    //   await expect.poll(() => checkedName(container)).toBe('Team')
    //   expose.value!.focus()
    //   await expect.poll(() => document.activeElement).toBe(radio(container, 'Team'))
    // })

    // it('arrow keys wrap, unless loop is false', async () => {
    //   const loop = ref<boolean>()
    //   const { container } = await render(() => (
    //     <RadioGroup items={items} defaultValue="team" loop={loop.value} />
    //   ))

    //   radio(container, 'Team').focus()
    //   await userEvent.keyboard('{ArrowDown}')
    //   await expect.poll(() => checkedName(container)).toBe('Personal')

    //   loop.value = false
    //   await userEvent.keyboard('{ArrowDown}')
    //   await expect.poll(() => checkedName(container)).toBe('Team')
    //   await userEvent.keyboard('{ArrowDown}')
    //   expect(checkedName(container)).toBe('Team')
    // })
  })
})
