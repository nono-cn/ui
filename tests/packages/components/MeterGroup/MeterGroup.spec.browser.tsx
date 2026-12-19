import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import {
  iconAttrsExclude,
  MeterGroup,
  type MeterGroupContext,
  type MeterGroupItem,
  type MeterGroupItemContext,
  meterGroupOrientations,
  meterGroupLegends,
  meterGroupSizes,
  provideLocale,
  themeColors,
} from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot, slotDot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const METER = '[data-ui="meter-group-meter"]'
const VALUE = '[data-ui="meter-group-value"]'
const ITEM_VALUE = '[data-ui="meter-group-item-value"]'

const items: MeterGroupItem[] = [
  { label: 'Photos', value: 40 },
  { label: 'Videos', value: 20 },
  { label: 'Music', value: 10 },
]

const label = 'Storage'
const vertical = { orientation: 'vertical' }
const withIcon: MeterGroupItem = { ...items[0]!, icon: 'image' }

const complete = {
  items: [withIcon, items[1]!, items[2]!],
  label,
  showValue: true,
}

const withoutLabel = items.map(({ value }) => ({ value }))

const viewMeterGroup = (props: Record<string, unknown> = {}) => (
  <MeterGroup items={[withIcon]} label={label} showValue {...props} />
)

const viewMeterGroupDot = (props: Record<string, unknown> = {}) => (
  <MeterGroup items={[items[0]!]} {...props} />
)

const LocaleProvider = defineComponent({
  props: { locale: { type: String, required: true } },
  setup(props, { slots }) {
    provideLocale(() => props.locale)
    return () => slots.default?.()
  },
})

describe('MeterGroup', () => {
  describe('showcases', () => {
    snapshotShowcases(MeterGroup, [
      // Default
      ['every meter group', {}],
      // Items
      ['with items', { props: { items } }],
      ['with items without label', { props: { items: withoutLabel } }],
      ['with items icon', { props: { items: [withIcon, items[1]!] } }],
      ['with items color', { props: { items: [{ ...items[0]!, color: 'warning' }, items[1]!] } }],
      ['with items value zero', { props: { items: [items[0]!, { label: 'Videos', value: 0 }] } }],
      [
        'with items value invalid',
        {
          props: {
            items: [items[0]!, { label: 'Videos', value: -20 }, { label: 'Music', value: NaN }],
          },
        },
      ],
      [
        'with items over max',
        {
          props: {
            items: [
              { label: 'Planned', value: 70 },
              { label: 'Unplanned', value: 50 },
            ],
            showValue: true,
          },
        },
      ],
      ['with items empty', { props: { items: [], showValue: true } }],
      // Max
      ['with max', { props: { items, max: 200, showValue: true } }],
      ['with max zero', { props: { items, max: 0, showValue: true } }],
      // Locale
      ['with locale', { props: { items, locale: 'de-DE', showValue: true } }],
      // Label
      ['with label', { props: { items, label } }],
      ['with label empty', { props: { items, label: '' } }],
      // ShowValue
      ['with showValue', { props: { items, showValue: true } }],
      // Legend
      ...meterGroupLegends.map((legend): Showcase => [
        `with legend ${legend}`,
        { props: { items, legend } },
      ]),
      ['with legend unknown', { props: { items, legend: 'table' } }],
      // Legend inline and orientation vertical
      [
        'with legend inline and orientation vertical',
        { props: { items, legend: 'inline', ...vertical } },
      ],
      // Separated
      ['with separated', { props: { items, separated: true } }],
      // Separated and orientation vertical
      [
        'with separated and orientation vertical',
        { props: { items, separated: true, ...vertical } },
      ],
      // Color
      ...themeColors.map((color): Showcase => [`with color ${color}`, { props: { items, color } }]),
      ['with color custom token', { props: { items, color: 'custom' } }],
      ['with color not a token', { props: { items, color: '#db2777' } }],
      [
        'with color and items color',
        { props: { items: [{ ...items[0]!, color: 'warning' }, items[1]!], color: 'success' } },
      ],
      // Size
      ...meterGroupSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { ...complete, size } },
      ]),
      ['with size unknown', { props: { ...complete, size: 'xxl' } }],
      // Size and orientation vertical
      ...meterGroupSizes.map((size): Showcase => [
        `with size ${size} and orientation vertical`,
        { props: { items, size, ...vertical } },
      ]),
      // Orientation
      ...meterGroupOrientations.map((orientation): Showcase => [
        `with orientation ${orientation}`,
        { props: { ...complete, orientation } },
      ]),
      ['with orientation unknown', { props: { ...complete, orientation: 'diagonal' } }],
      // Slots
      ['with label slot', { props: { items }, slots: { label: slot('label') } }],
      ['with value slot', { props: { items, label }, slots: { value: slot('value') } }],
      ['with item slot', { props: complete, slots: { item: slot('item') } }],
      [
        'with item-leading slot',
        { props: complete, slots: { 'item-leading': slotDot('leading') } },
      ],
      [
        'with item-label slot',
        { props: { ...complete, items: withoutLabel }, slots: { 'item-label': slot('label') } },
      ],
      [
        'with item-trailing slot',
        { props: complete, slots: { 'item-trailing': slot('trailing') } },
      ],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'meter-group',
      nodes: [
        'root',
        'meter',
        'label',
        'value',
        'track',
        'segment',
        'legend',
        'item',
        'itemIcon',
        'itemLabel',
        'itemValue',
      ],
      render: viewMeterGroup,
      kept: {
        meter: ['role', 'aria-valuenow', 'aria-valuemin', 'aria-valuemax'],
        itemIcon: iconAttrsExclude,
      },
    })

    uiTests({ name: 'meter-group', nodes: ['itemDot'], render: viewMeterGroupDot })

    attrsTests({ name: 'meter-group', render: viewMeterGroup })

    // Slot props
    it('passes the total to the label and value slots', async () => {
      const received: MeterGroupContext[] = []
      await render(() => (
        <MeterGroup items={items} max={200}>
          {{
            label: (context: MeterGroupContext) => {
              received.push(context)
              return 'label'
            },
            value: (context: MeterGroupContext) => {
              received.push(context)
              return 'value'
            },
          }}
        </MeterGroup>
      ))

      const total = { value: 70, percent: 35, max: 200, text: '35%' }
      expect(received.at(-2)).toEqual(total)
      expect(received.at(-1)).toEqual(total)
    })

    it('passes each item its share to the item slots', async () => {
      const received: MeterGroupItemContext[] = []
      await render(() => (
        <MeterGroup items={items} max={200}>
          {{
            item: (context: MeterGroupItemContext) => {
              received.push(context)
              return 'item'
            },
          }}
        </MeterGroup>
      ))

      expect(received.slice(-3)).toEqual([
        expect.objectContaining({ item: items[0], index: 0, percent: 20, text: '20%' }),
        expect.objectContaining({ item: items[1], index: 1, percent: 10, text: '10%' }),
        expect.objectContaining({ item: items[2], index: 2, percent: 5, text: '5%' }),
      ])
    })

    // Announcements
    it('announces getValueLabel for the total', async () => {
      const { container } = await render(() => (
        <MeterGroup
          items={items}
          max={200}
          getValueLabel={(value, { max }) => `${value} of ${max}`}
        />
      ))

      expect(container.querySelector(METER)!.getAttribute('aria-valuetext')).toBe('70 of 200')
    })

    // Localization
    it('formats the percentages in the locale of the app', async () => {
      const { container } = await render(() => (
        <LocaleProvider locale="de-DE">
          <MeterGroup items={items} showValue />
        </LocaleProvider>
      ))

      expect(container.querySelector(VALUE)!.textContent).toBe('70\u00a0%')
      expect(container.querySelector(ITEM_VALUE)!.textContent!.trim()).toBe('40\u00a0%')
    })
  })
})
