import { describe, expect, it, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import { defineComponent, ref, type VNodeChild } from 'vue'
import {
  FormField,
  provideLocale,
  Slider,
  sliderOrientations,
  sliderSizes,
  type SliderExpose,
  type SliderThumbState,
  themeColors,
} from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const THUMB_INPUT = '[data-ui="slider-thumb"] input'

const name = { 'aria-label': 'Volume' }
const basic = { ...name, defaultValue: 40 }
const range = { 'aria-label': 'Price', defaultValue: [20, 70], thumbLabels: ['Minimum', 'Maximum'] }
const vertical = { orientation: 'vertical', class: 'h-32' }

const formField =
  (props: Record<string, unknown> = {}) =>
  (slider: VNodeChild) => (
    <FormField label="Volume" description="How loud it plays." {...props}>
      {slider}
    </FormField>
  )

const viewSlider = (props: Record<string, unknown> = {}) => <Slider {...basic} {...props} />

const LocaleProvider = defineComponent({
  props: { locale: { type: String, required: true } },
  setup(props, { slots }) {
    provideLocale(() => props.locale)
    return () => slots.default?.()
  },
})

const values = (container: Element) =>
  [...container.querySelectorAll<HTMLInputElement>(THUMB_INPUT)].map((input) => input.value)

describe('Slider', () => {
  describe('showcases', () => {
    snapshotShowcases(Slider, [
      // Default
      ['every slider', { props: name }],
      // DefaultValue
      ['with defaultValue number', { props: basic }],
      ['with defaultValue array', { props: { ...range, thumbLabels: undefined } }],
      // Min
      ['with min', { props: { ...name, min: 20 } }],
      // Max
      ['with max', { props: { ...name, defaultValue: 40, max: 200 } }],
      // Step
      ['with step', { props: { ...name, defaultValue: 40, step: 10 } }],
      // MinStepsBetweenThumbs
      ['with minStepsBetweenThumbs', { props: { ...range, minStepsBetweenThumbs: 10 } }],
      // Orientation
      ...sliderOrientations.map((orientation): Showcase => [
        `with orientation ${orientation}`,
        {
          props: { ...basic, orientation, class: orientation === 'vertical' ? 'h-32' : undefined },
        },
      ]),
      ['with orientation unknown', { props: { ...basic, orientation: 'diagonal' } }],
      // Orientation vertical and size
      ...sliderSizes.map((size): Showcase => [
        `with orientation vertical and size ${size}`,
        { props: { ...basic, ...vertical, size } },
      ]),
      // Inverted
      ['with inverted', { props: { ...basic, inverted: true } }],
      [
        'with inverted and orientation vertical',
        { props: { ...basic, ...vertical, inverted: true } },
      ],
      // Format
      [
        'with format',
        {
          props: {
            ...range,
            max: 1000,
            defaultValue: [200, 800],
            format: { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 },
          },
        },
      ],
      // Locale
      [
        'with locale',
        { props: { ...name, defaultValue: 1234.5, max: 2000, step: 0.5, locale: 'de-DE' } },
      ],
      // ThumbLabels
      ['with thumbLabels', { props: range }],
      // Color
      ...themeColors.map((color): Showcase => [
        `with color ${color}`,
        { props: { ...basic, color } },
      ]),
      ['with color custom token', { props: { ...basic, color: 'custom' } }],
      ['with color not a token', { props: { ...basic, color: '#db2777' } }],
      // Size
      ...sliderSizes.map((size): Showcase => [`with size ${size}`, { props: { ...basic, size } }]),
      ['with size unknown', { props: { ...basic, size: 'xxl' } }],
      // Disabled
      ['with disabled', { props: { ...basic, disabled: true } }],
      // ReadOnly
      ['with readOnly', { props: { ...basic, readOnly: true } }],
      // Required
      ['with required', { props: { ...basic, required: true } }],
      // Slots
      ['with thumb slot', { props: basic, slots: { thumb: slot('thumb') } }],
      // FormField
      ['in formField', { wrap: formField(), props: { defaultValue: 40 } }],
      [
        'in formField invalid',
        { wrap: formField({ error: 'Turn it down.' }), props: { defaultValue: 40 } },
      ],
      ['in formField size', { wrap: formField({ size: 'xl' }), props: { defaultValue: 40 } }],
      [
        'in formField size with own size',
        { wrap: formField({ size: 'lg' }), props: { defaultValue: 40, size: 'xs' } },
      ],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'slider',
      nodes: ['root', 'control', 'track', 'indicator', 'thumb'],
      render: viewSlider,
      kept: {
        root: ['role', 'data-orientation'],
        control: ['data-orientation'],
        track: ['data-orientation'],
        indicator: ['data-orientation'],
        thumb: ['data-index'],
      },
    })

    attrsTests({ name: 'slider', render: viewSlider, kept: ['role', 'data-orientation'] })

    // Model
    it('emits update:modelValue as the value changes', async () => {
      const onUpdate = vi.fn()
      await render(() => <Slider {...basic} onUpdate:modelValue={onUpdate} />)

      await userEvent.tab()
      await userEvent.keyboard('{ArrowRight}')

      expect(onUpdate.mock.calls).toEqual([[41]])
    })

    it('follows modelValue, and only modelValue', async () => {
      const model = ref(40)
      const screen = await render(() => <Slider {...name} modelValue={model.value} />)

      await userEvent.tab()
      await userEvent.keyboard('{ArrowRight}')
      expect(values(screen.container)).toEqual(['40'])

      model.value = 60
      await expect.poll(() => values(screen.container)).toEqual(['60'])
    })

    it('submits its value under name, in the form that form names', async () => {
      const screen = await render(() => (
        <div>
          <form id="checkout" />
          <Slider {...range} name="price" form="checkout" />
        </div>
      ))

      expect([...new FormData(screen.container.querySelector('form')!)]).toEqual([
        ['price', '20/70'],
      ])
    })

    it('submits under the name of its FormField over its own', async () => {
      const screen = await render(() => (
        <form>
          <FormField label="Volume" name="volume">
            <Slider defaultValue={40} name="own" />
          </FormField>
        </form>
      ))

      expect([...new FormData(screen.container.querySelector('form')!)]).toEqual([['volume', '40']])
    })

    // Events
    it('emits valueChange and valueCommit with the value and their details', async () => {
      const onValueChange = vi.fn()
      const onValueCommit = vi.fn()
      await render(() => (
        <Slider {...basic} onValueChange={onValueChange} onValueCommit={onValueCommit} />
      ))

      await userEvent.tab()
      await userEvent.keyboard('{ArrowRight}')

      expect(onValueChange.mock.calls).toEqual([
        [41, expect.objectContaining({ reason: 'step-key', thumb: 0 })],
      ])
      expect(onValueCommit.mock.calls).toEqual([
        [41, expect.objectContaining({ reason: 'step-key', thumb: 0 })],
      ])
    })

    // Slot props
    it('gives the state of each thumb to the thumb slot', async () => {
      const thumb = vi.fn<(state: SliderThumbState) => string>(() => '')
      await render(() => (
        <Slider {...range} readOnly>
          {{ thumb }}
        </Slider>
      ))

      expect(
        thumb.mock.calls
          .slice(-2)
          .map(([state]) =>
            Object.fromEntries(Object.entries(state).filter(([key]) => key !== 'ref_for')),
          ),
      ).toEqual([
        {
          disabled: false,
          readOnly: true,
          required: false,
          dragging: false,
          orientation: 'horizontal',
          index: 0,
          thumbValue: 20,
          percent: 20,
        },
        {
          disabled: false,
          readOnly: true,
          required: false,
          dragging: false,
          orientation: 'horizontal',
          index: 1,
          thumbValue: 70,
          percent: 70,
        },
      ])
    })

    // Expose
    it('exposes getValue and setValue, which takes a reason', async () => {
      const expose = ref<SliderExpose>()
      const onValueChange = vi.fn()
      const screen = await render(() => (
        <Slider ref={expose} {...basic} onValueChange={onValueChange} />
      ))

      expect(expose.value!.getValue()).toBe(40)
      expect(expose.value!.setValue(64, { reason: 'step-key' })).toBe(true)

      expect(expose.value!.getValue()).toBe(64)
      expect(onValueChange.mock.calls).toEqual([
        [64, expect.objectContaining({ reason: 'step-key' })],
      ])
      await expect.poll(() => values(screen.container)).toEqual(['64'])
    })

    it('exposes focus, which focuses a thumb', async () => {
      const expose = ref<SliderExpose>()
      const screen = await render(() => <Slider ref={expose} {...range} />)

      expose.value!.focus(1)

      await expect.element(screen.getByRole('slider', { name: 'Maximum' })).toHaveFocus()
    })

    // Keyboard
    it.each([
      ['increases it', false, '41'],
      ['decreases it when inverted', true, '39'],
    ])('the right arrow %s', async (_, inverted, value) => {
      const screen = await render(() => <Slider {...basic} inverted={inverted} />)

      await userEvent.tab()
      await userEvent.keyboard('{ArrowRight}')

      await expect.poll(() => values(screen.container)).toEqual([value])
    })

    it('moves by largeStep with Page Up', async () => {
      const screen = await render(() => <Slider {...basic} largeStep={25} />)

      await userEvent.tab()
      await userEvent.keyboard('{PageUp}')

      await expect.poll(() => values(screen.container)).toEqual(['65'])
    })

    // Localization
    it('formats in the locale of the app', async () => {
      const screen = await render(() => (
        <LocaleProvider locale="de-DE">
          <Slider {...name} defaultValue={1234.5} max={2000} step={0.5} />
        </LocaleProvider>
      ))

      await expect.element(screen.getByRole('slider')).toHaveAttribute('aria-valuetext', '1.234,5')
    })
  })
})
