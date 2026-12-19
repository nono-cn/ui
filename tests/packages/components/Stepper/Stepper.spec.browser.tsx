import { describe, expect, it, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import { defineComponent, ref } from 'vue'
import {
  iconAttrsExclude,
  provideLocale,
  Stepper,
  type StepperExpose,
  type StepperItemContext,
  type UiResolver,
  stepperOrientations,
  stepperSizes,
  themeColors,
} from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot, slotDot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const CURRENT = '[data-ui="stepper-trigger"][aria-current="step"]'

const items = [
  { value: 'cart', label: 'Cart' },
  { value: 'shipping', label: 'Shipping' },
  { value: 'payment', label: 'Payment' },
  { value: 'review', label: 'Review' },
]

const completeItems = [
  { ...items[0]!, description: 'Review items', icon: 'user' },
  { ...items[1]!, description: 'Where it goes' },
  { ...items[2]!, description: 'How you pay' },
  { ...items[3]!, description: 'Place the order' },
]

const withoutText = (key: 'label' | 'description') =>
  completeItems.map((item) => ({ ...item, icon: undefined, [key]: undefined }))

const defaultValue = 'shipping'
const basic = { items, defaultValue }
const complete = { items: completeItems, defaultValue }
const panel = { panel: slot('panel') }
const layout = { ...complete, previousButton: true, nextButton: true }

const firstStepOnly = (ui: Record<string, UiResolver<StepperItemContext | void>> = {}) =>
  Object.fromEntries(
    Object.entries(ui).map(([node, resolve]) => [
      node,
      (context: StepperItemContext | void) => (context?.index ? {} : resolve(context)),
    ]),
  )

const viewStepper = ({ ui, ...props }: Record<string, unknown> = {}) => (
  <Stepper
    items={[completeItems[0], completeItems[1]]}
    defaultValue="cart"
    previousButton
    nextButton
    ui={firstStepOnly(ui as Record<string, UiResolver<StepperItemContext | void>>)}
    {...props}
  >
    {{ panel: () => 'Panel' }}
  </Stepper>
)

const currentName = (container: Element) => container.querySelector(CURRENT)?.textContent

const LocaleProvider = defineComponent({
  setup(_, { slots }) {
    provideLocale('en', {
      messages: { next: 'next-message', previous: 'previous-message' },
    })
    return () => slots.default?.()
  },
})

describe('Stepper', () => {
  describe('showcases', () => {
    snapshotShowcases(Stepper, [
      // Default
      ['every stepper', { props: { items } }],
      // Items
      ['with items label', { props: basic }],
      ['with items without label', { props: { ...basic, items: withoutText('label') } }],
      [
        'with items description',
        {
          props: {
            ...basic,
            items: withoutText('label').map((item, index) => ({
              ...item,
              label: items[index]!.label,
            })),
          },
        },
      ],
      [
        'with items icon',
        {
          props: {
            ...basic,
            items: completeItems.map((item) => ({ ...item, description: undefined })),
          },
        },
      ],
      [
        'with items disabled',
        {
          props: {
            ...basic,
            items: items.map((item, index) => ({ ...item, disabled: index === 2 })),
          },
        },
      ],
      [
        'with items completed',
        {
          props: {
            ...basic,
            items: items.map((item, index) => ({ ...item, completed: index === 2 })),
          },
        },
      ],
      ['with items empty', { props: { items: [] } }],
      // Orientation
      ...stepperOrientations.map((orientation): Showcase => [
        `with orientation ${orientation}`,
        { props: { ...layout, orientation }, slots: panel },
      ]),
      ['with orientation unknown', { props: { ...layout, orientation: 'diagonal' }, slots: panel }],
      // Linear
      ['with linear', { props: basic }],
      ['without linear', { props: { ...basic, linear: false } }],
      // KeepMounted
      ['with keepMounted', { props: { ...basic, keepMounted: true }, slots: panel }],
      ['without keepMounted', { props: basic, slots: panel }],
      // PreviousButton
      ['with previousButton', { props: { ...basic, previousButton: true } }],
      [
        'with previousButton at the first step',
        { props: { ...basic, defaultValue: 'cart', previousButton: true } },
      ],
      [
        'with previousButton props',
        { props: { ...basic, previousButton: { label: 'Go back', variant: 'plain' } } },
      ],
      // NextButton
      ['with nextButton', { props: { ...basic, nextButton: true } }],
      [
        'with nextButton at the last step',
        { props: { ...basic, defaultValue: 'review', nextButton: true } },
      ],
      [
        'with nextButton props',
        { props: { ...basic, nextButton: { label: 'Continue', trailingIcon: 'chevronRight' } } },
      ],
      // Color
      ...themeColors.map((color): Showcase => [
        `with color ${color}`,
        { props: { ...basic, nextButton: true, color } },
      ]),
      ['with color custom token', { props: { ...basic, nextButton: true, color: 'custom' } }],
      ['with color not a token', { props: { ...basic, nextButton: true, color: '#db2777' } }],
      // Size
      ...stepperSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { ...complete, size } },
      ]),
      ['with size unknown', { props: { ...complete, size: 'xxl' } }],
      // Slots
      ['with indicator slot', { props: complete, slots: { indicator: slotDot('indicator') } }],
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
      ['with panel slot', { props: complete, slots: panel }],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'stepper',
      nodes: [
        'root',
        'list',
        'item',
        'trigger',
        'indicator',
        'icon',
        'label',
        'description',
        'separator',
        'panel',
        'footer',
      ],
      render: viewStepper,
      kept: {
        root: ['role'],
        list: ['role'],
        item: ['role'],
        icon: iconAttrsExclude,
        label: ['id'],
        description: ['id'],
        panel: ['role'],
      },
    })

    attrsTests({ name: 'stepper', render: viewStepper, kept: ['role'] })

    // Model
    it('emits update:modelValue with the value of the pressed step', async () => {
      const onUpdate = vi.fn()
      const screen = await render(() => <Stepper {...basic} onUpdate:modelValue={onUpdate} />)

      await screen.getByRole('button', { name: 'Payment' }).click()

      expect(onUpdate.mock.calls).toEqual([['payment']])
    })

    it('follows modelValue, and only modelValue', async () => {
      const model = ref('shipping')
      const screen = await render(() => <Stepper items={items} modelValue={model.value} />)

      await screen.getByRole('button', { name: 'Payment' }).click()
      expect(currentName(screen.container)).toBe('2Shipping')

      model.value = 'cart'
      await expect.poll(() => currentName(screen.container)).toBe('1Cart')
    })

    it('starts at the first enabled step without a value', async () => {
      const onUpdate = vi.fn()
      const screen = await render(() => (
        <Stepper
          items={[{ ...items[0]!, disabled: true }, ...items.slice(1)]}
          onUpdate:modelValue={onUpdate}
        />
      ))

      expect(currentName(screen.container)).toBe('2Shipping')
      expect(onUpdate).not.toHaveBeenCalled()
    })

    // Events
    it.each([
      ['a step is pressed', 'Payment', 'payment', 'item-press'],
      ['the next button is pressed', 'Next', 'payment', 'next-press'],
      ['the previous button is pressed', 'Back', 'cart', 'previous-press'],
    ])('emits valueChange when %s', async (_, name, value, reason) => {
      const onValueChange = vi.fn()
      const screen = await render(() => (
        <Stepper {...basic} previousButton nextButton onValueChange={onValueChange} />
      ))

      await screen.getByRole('button', { name, exact: true }).click()

      expect(onValueChange.mock.calls).toEqual([[value, expect.objectContaining({ reason })]])
    })

    it('stays on the step when valueChange is canceled', async () => {
      const onUpdate = vi.fn()
      const screen = await render(() => (
        <Stepper
          {...basic}
          nextButton
          onValueChange={(_, details) => details.cancel()}
          onUpdate:modelValue={onUpdate}
        />
      ))

      await screen.getByRole('button', { name: 'Next' }).click()

      expect(currentName(screen.container)).toBe('2Shipping')
      expect(onUpdate).not.toHaveBeenCalled()
    })

    // Slot props
    it.each(['indicator', 'label', 'description', 'panel'])(
      'gives the context of each step to the %s slot',
      async (name) => {
        const steps = [
          items[0]!,
          items[1]!,
          { ...items[2]!, disabled: true },
          { ...items[3]!, completed: true },
        ]
        const content = vi.fn<(context: StepperItemContext) => string>(() => 'Content')
        await render(() => (
          <Stepper items={steps} defaultValue="shipping" keepMounted>
            {{ [name]: content }}
          </Stepper>
        ))

        expect(content.mock.calls.slice(-4).map(([context]) => context)).toMatchObject([
          { item: steps[0], index: 0, status: 'complete', disabled: false },
          { item: steps[1], index: 1, status: 'current', disabled: false },
          { item: steps[2], index: 2, status: 'upcoming', disabled: true },
          { item: steps[3], index: 3, status: 'complete', disabled: false },
        ])
        expect(content.mock.calls.at(-1)![0]).toMatchObject({ hasNext: true, hasPrevious: true })
      },
    )

    it('gives next and previous to the slots, which move the current step', async () => {
      const onValueChange = vi.fn()
      const screen = await render(() => (
        <Stepper {...basic} onValueChange={onValueChange}>
          {{
            panel: ({ next, previous }: StepperItemContext) => (
              <>
                <button onClick={previous}>Panel back</button>
                <button onClick={next}>Panel next</button>
              </>
            ),
          }}
        </Stepper>
      ))

      await screen.getByRole('button', { name: 'Panel next' }).click()
      await expect.poll(() => currentName(screen.container)).toBe('3Payment')
      await screen.getByRole('button', { name: 'Panel back' }).click()
      await expect.poll(() => currentName(screen.container)).toBe('2Shipping')

      expect(onValueChange.mock.calls).toEqual([
        ['payment', expect.objectContaining({ reason: 'imperative' })],
        ['shipping', expect.objectContaining({ reason: 'imperative' })],
      ])
    })

    // Expose
    it('exposes getValue and setValue, which takes a reason', async () => {
      const expose = ref<StepperExpose>()
      const onValueChange = vi.fn()
      const screen = await render(() => (
        <Stepper ref={expose} {...basic} onValueChange={onValueChange} />
      ))

      expect(expose.value!.getValue()).toBe('shipping')
      expect(expose.value!.setValue('review')).toBe(false)
      expect(expose.value!.setValue('cart', { reason: 'item-press' })).toBe(true)

      expect(expose.value!.getValue()).toBe('cart')
      expect(onValueChange.mock.calls).toEqual([
        ['cart', expect.objectContaining({ reason: 'item-press' })],
      ])
      await expect.poll(() => currentName(screen.container)).toBe('1Cart')
    })

    it('exposes next, previous, hasNext and hasPrevious, which skip disabled steps', async () => {
      const expose = ref<StepperExpose>()
      await render(() => (
        <Stepper
          ref={expose}
          items={[items[0]!, { ...items[1]!, disabled: true }, items[2]!]}
          defaultValue="cart"
        />
      ))

      expect([expose.value!.hasPrevious(), expose.value!.hasNext()]).toEqual([false, true])
      expect(expose.value!.previous()).toBe(false)
      expect(expose.value!.next()).toBe(true)
      expect(expose.value!.getValue()).toBe('payment')
      expect([expose.value!.hasPrevious(), expose.value!.hasNext()]).toEqual([true, false])
      expect(expose.value!.next()).toBe(false)
      expect(expose.value!.previous()).toBe(true)
      expect(expose.value!.getValue()).toBe('cart')
    })

    it('exposes focus, which focuses the current step', async () => {
      const expose = ref<StepperExpose>()
      const screen = await render(() => <Stepper ref={expose} {...basic} />)

      expose.value!.focus()

      await expect.element(screen.getByRole('button', { name: 'Shipping' })).toHaveFocus()
    })

    // Keyboard
    it.each([
      ['wrap by default', undefined, 'Cart'],
      ['stop at the ends when loop is false', false, 'Review'],
    ])('arrow keys %s', async (_, loop, focused) => {
      const screen = await render(() => <Stepper items={items} defaultValue="review" loop={loop} />)

      await userEvent.tab()
      await expect.element(screen.getByRole('button', { name: 'Review' })).toHaveFocus()
      await userEvent.keyboard('{ArrowRight}')

      await expect.element(screen.getByRole('button', { name: focused })).toHaveFocus()
    })

    // Localization
    it('takes the labels of its buttons from the locale', async () => {
      const screen = await render(() => (
        <LocaleProvider>
          <Stepper {...basic} previousButton nextButton />
        </LocaleProvider>
      ))

      await expect.element(screen.getByRole('button', { name: 'previous-message' })).toBeVisible()
      await expect.element(screen.getByRole('button', { name: 'next-message' })).toBeVisible()
    })
  })
})
