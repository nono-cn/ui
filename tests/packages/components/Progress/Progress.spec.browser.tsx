import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import {
  Progress,
  progressAnimations,
  progressSizes,
  provideLocale,
  themeColors,
  type ProgressState,
  type ProgressValueState,
} from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="progress-root"]'
const VALUE = '[data-ui="progress-value"]'
const LABEL_STATE = '[data-testid="label-state"]'
const VALUE_STATE = '[data-testid="value-state"]'

const label = 'Exporting video'
const complete = { value: 60, label, showValue: true } as const
const inside = { ...complete, valuePosition: 'inside' } as const
const vertical = { orientation: 'vertical', class: 'h-32' } as const

const viewProgress = (props: Record<string, unknown> = {}) => <Progress {...complete} {...props} />

const LocaleProvider = defineComponent({
  props: { locale: { type: String, required: true } },
  setup(props, { slots }) {
    provideLocale(() => props.locale)
    return () => slots.default?.()
  },
})

describe('Progress', () => {
  describe('showcases', () => {
    snapshotShowcases(Progress, [
      // Default
      ['every progress', {}],
      // Value
      ['with value 60', { props: { value: 60 } }],
      ['with value 100', { props: { value: 100 } }],
      ['with value null', { props: { value: null } }],
      // Min
      ['with min', { props: { value: 60, min: 20, showValue: true } }],
      // Max
      ['with max', { props: { value: 3, max: 5, showValue: true } }],
      // Format
      [
        'with format',
        {
          props: {
            value: 2.4,
            max: 8,
            format: { style: 'unit', unit: 'gigabyte', maximumFractionDigits: 1 },
            showValue: true,
          },
        },
      ],
      // Locale
      ['with locale', { props: { value: 60, locale: 'de-DE', showValue: true } }],
      // Label
      ['with label', { props: { value: 60, label } }],
      ['with label empty', { props: { value: 60, label: '' } }],
      // ShowValue
      ['with showValue', { props: { value: 60, showValue: true } }],
      ['without showValue', { props: { value: 60, showValue: false } }],
      // ValuePosition
      ['with valuePosition outside', { props: { ...complete, valuePosition: 'outside' } }],
      ['with valuePosition inside', { props: inside }],
      ['with valuePosition inside without showValue', { props: { ...inside, showValue: false } }],
      ['with valuePosition unknown', { props: { ...complete, valuePosition: 'below' } }],
      // ValuePosition inside and orientation vertical
      ['with valuePosition inside and orientation vertical', { props: { ...inside, ...vertical } }],
      // Color
      ...themeColors.map((color): Showcase => [
        `with color ${color}`,
        { props: { value: 60, color } },
      ]),
      ['with color custom token', { props: { value: 60, color: 'custom' } }],
      ['with color not a token', { props: { value: 60, color: '#db2777' } }],
      // Size
      ...progressSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { ...complete, size } },
      ]),
      ['with size unknown', { props: { ...complete, size: 'xxl' } }],
      // Size and valuePosition inside
      ...progressSizes.map((size): Showcase => [
        `with size ${size} and valuePosition inside`,
        { props: { ...inside, size } },
      ]),
      // Size and orientation vertical
      ...progressSizes.map((size): Showcase => [
        `with size ${size} and orientation vertical`,
        { props: { ...complete, ...vertical, size } },
      ]),
      // Orientation
      ['with orientation horizontal', { props: { ...complete, orientation: 'horizontal' } }],
      ['with orientation vertical', { props: { ...complete, ...vertical } }],
      ['with orientation unknown', { props: { ...complete, orientation: 'diagonal' } }],
      // Inverted
      ['with inverted', { props: { value: 60, inverted: true } }],
      ['without inverted', { props: { value: 60, inverted: false } }],
      // Inverted and orientation vertical
      [
        'with inverted and orientation vertical',
        { props: { value: 60, inverted: true, ...vertical } },
      ],
      // Inverted and valuePosition inside
      ['with inverted and valuePosition inside', { props: { ...inside, inverted: true } }],
      // Animation
      ...progressAnimations.map((animation): Showcase => [
        `with animation ${animation}`,
        { props: { animation } },
      ]),
      ['with animation unknown', { props: { animation: 'bounce' } }],
      // Animation and orientation vertical
      ...progressAnimations.map((animation): Showcase => [
        `with animation ${animation} and orientation vertical`,
        { props: { animation, ...vertical } },
      ]),
      // Animation and inverted
      ...progressAnimations.map((animation): Showcase => [
        `with animation ${animation} and inverted`,
        { props: { animation, inverted: true } },
      ]),
      // Slots
      [
        'with label slot',
        { props: { value: 60, showValue: true }, slots: { label: slot('label') } },
      ],
      ['with value slot', { props: { value: 60, label }, slots: { value: slot('value') } }],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'progress',
      nodes: ['root', 'label', 'value', 'track', 'indicator'],
      render: viewProgress,
      kept: { root: ['role'] },
    })
    attrsTests({ name: 'progress', render: viewProgress, kept: ['role'] })

    it('passes the state to the label and value slots', async () => {
      const { container } = await render(() => (
        <Progress value={30} min={10} max={50}>
          {{
            label: (state: ProgressState) => (
              <span data-testid="label-state">{JSON.stringify(state)}</span>
            ),
            value: (state: ProgressValueState) => (
              <span data-testid="value-state">{JSON.stringify(state)}</span>
            ),
          }}
        </Progress>
      ))
      const state = { value: 30, percent: 50, status: 'progressing', min: 10, max: 50 }

      expect(JSON.parse(container.querySelector(LABEL_STATE)!.textContent!)).toEqual(state)
      expect(JSON.parse(container.querySelector(VALUE_STATE)!.textContent!)).toEqual({
        ...state,
        text: '50%',
      })
    })

    it('reads getValueLabel to screen readers', async () => {
      const { container } = await render(() => (
        <Progress value={3} max={12} getValueLabel={(value) => `${value} of 12 files`} />
      ))

      expect(container.querySelector(ROOT)!.getAttribute('aria-valuetext')).toBe('3 of 12 files')
    })

    it('formats in the locale of the app', async () => {
      const { container } = await render(() => (
        <LocaleProvider locale="de-DE">
          <Progress value={60} showValue />
        </LocaleProvider>
      ))

      expect(container.querySelector(VALUE)!.textContent).toBe('60\u00a0%')
    })
  })
})
