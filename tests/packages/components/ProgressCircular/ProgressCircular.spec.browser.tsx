import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import {
  ProgressCircular,
  progressCircularSizes,
  provideLocale,
  themeColors,
  type ProgressState,
  type ProgressValueState,
} from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="progress-circular-root"]'
const VALUE = '[data-ui="progress-circular-value"]'
const STATE = '[data-testid="state"]'

const value = 60
const label = 'Exporting'
const complete = { value, label, showValue: true }

const viewProgressCircular = (props: Record<string, unknown> = {}) => (
  <ProgressCircular {...complete} {...props} />
)

const LocaleProvider = defineComponent({
  props: { locale: { type: String, required: true } },
  setup(props, { slots }) {
    provideLocale(() => props.locale)
    return () => slots.default?.()
  },
})

describe('ProgressCircular', () => {
  describe('showcases', () => {
    snapshotShowcases(ProgressCircular, [
      // Default
      ['every progress circular', {}],
      // Value
      ['with value 60', { props: { value } }],
      ['with value 0', { props: { value: 0 } }],
      ['with value 100', { props: { value: 100 } }],
      ['with value null', { props: { value: null } }],
      // Min
      ['with min 20', { props: { value, min: 20 } }],
      // Max
      ['with max 5', { props: { value: 3, max: 5 } }],
      // Format
      [
        'with format style decimal',
        { props: { value, showValue: true, format: { style: 'decimal' } } },
      ],
      [
        'with format function',
        { props: { value, showValue: true, format: (current: number) => `${current} files` } },
      ],
      // Locale
      ['with locale de-DE', { props: { value, showValue: true, locale: 'de-DE' } }],
      // Label
      ['with label', { props: { value, label } }],
      ['with label empty', { props: { value, label: '' } }],
      // ShowValue
      ['with showValue', { props: { value, showValue: true } }],
      ['without showValue', { props: { value, showValue: false } }],
      // Color
      ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { value, color } }]),
      ['with color custom token', { props: { value, color: 'custom' } }],
      ['with color not a token', { props: { value, color: '#db2777' } }],
      // Size
      ...progressCircularSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { ...complete, size } },
      ]),
      ['with size unknown', { props: { ...complete, size: 'xxl' } }],
      // Thickness
      ['with thickness 4', { props: { value, thickness: 4 } }],
      ['with thickness above 25', { props: { value, thickness: 40 } }],
      ['with thickness below 1', { props: { value, thickness: 0 } }],
      ['with thickness not a number', { props: { value, size: 'xl', thickness: Number.NaN } }],
      // Inverted
      ['with inverted', { props: { value, inverted: true } }],
      ['without inverted', { props: { value, inverted: false } }],
      // Slots
      ['with label slot', { props: { value, showValue: true }, slots: { label: slot('label') } }],
      ['with value slot', { props: { value, label }, slots: { value: slot('value') } }],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'progress-circular',
      nodes: ['root', 'label', 'value', 'indicator'],
      render: viewProgressCircular,
      kept: { root: ['role'] },
    })
    attrsTests({ name: 'progress-circular', render: viewProgressCircular, kept: ['role'] })

    it('passes the state to the label slot', async () => {
      const { container } = await render(() => (
        <ProgressCircular value={3} max={5}>
          {{
            label: (state: ProgressState) => (
              <span data-testid="state">{JSON.stringify(state)}</span>
            ),
          }}
        </ProgressCircular>
      ))

      expect(JSON.parse(container.querySelector(STATE)!.textContent!)).toEqual({
        value: 3,
        percent: 60,
        status: 'progressing',
        min: 0,
        max: 5,
      })
    })

    it('passes the state and the formatted text to the value slot', async () => {
      const { container } = await render(() => (
        <ProgressCircular value={3} max={5}>
          {{
            value: (state: ProgressValueState) => (
              <span data-testid="state">{JSON.stringify(state)}</span>
            ),
          }}
        </ProgressCircular>
      ))

      expect(JSON.parse(container.querySelector(STATE)!.textContent!)).toEqual({
        value: 3,
        percent: 60,
        status: 'progressing',
        min: 0,
        max: 5,
        text: '60%',
      })
    })

    it('reads getValueLabel to screen readers, not on screen', async () => {
      const { container } = await render(() => (
        <ProgressCircular
          value={value}
          showValue
          getValueLabel={(current) => `${current} of 100 files`}
        />
      ))

      expect(container.querySelector(ROOT)!.getAttribute('aria-valuetext')).toBe('60 of 100 files')
      expect(container.querySelector(VALUE)!.textContent).toBe('60%')
    })

    it('formats in the locale of the app', async () => {
      const { container } = await render(() => (
        <LocaleProvider locale="de-DE">
          <ProgressCircular value={value} />
        </LocaleProvider>
      ))

      expect(container.querySelector(ROOT)!.getAttribute('aria-valuetext')).toBe('60\u00a0%')
    })

    it('formats in its own locale over the one of the app', async () => {
      const { container } = await render(() => (
        <LocaleProvider locale="de-DE">
          <ProgressCircular value={value} locale="en" />
        </LocaleProvider>
      ))

      expect(container.querySelector(ROOT)!.getAttribute('aria-valuetext')).toBe('60%')
    })
  })
})
