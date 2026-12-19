import { describe, expect, it, vi } from 'vitest'
import { userEvent } from 'vitest/browser'
import { render } from 'vitest-browser-vue'
import { ref } from 'vue'
import {
  iconAttrsExclude,
  themeColors,
  Timeline,
  type TimelineDateSlotProps,
  type TimelineItemContext,
  timelineAligns,
  timelineConnectorAttrsExclude,
  timelineItemAttrsExclude,
  timelineMarkerAttrsExclude,
  timelineOrientations,
  timelineRootAttrsExclude,
  timelineSizes,
} from '@nono/ui'
import type { Showcase } from '@test/shared/showcases'
import { snapshotShowcases } from '@test/shared/snapshots'
import { slot, slotDot } from '@test/shared/slots'
import { attrsTests, uiTests } from '@test/shared/ui'

const values = [{ value: 'ordered' }, { value: 'packed' }, { value: 'shipped' }]

const items = [
  { value: 'ordered', label: 'Order placed' },
  { value: 'packed', label: 'Packed' },
  { value: 'shipped', label: 'Shipped' },
]

const completeItems = [
  {
    ...items[0]!,
    date: '2026-03-02T09:00:00Z',
    description: 'Paid by card.',
    icon: 'fileText',
  },
  { ...items[1]!, date: '2026-03-03T14:30:00Z', description: 'Ready to ship.', icon: 'folder' },
  { ...items[2]!, date: '2026-03-04T08:15:00Z', description: 'Handed over.', icon: 'upload' },
] as const

const withOnly = (...keys: string[]) =>
  completeItems.map((item) =>
    Object.fromEntries(Object.entries(item).filter(([key]) => ['value', ...keys].includes(key))),
  )

const value = 'packed'
const basic = { items, value }
const complete = { items: withOnly('label', 'date', 'description'), value }

const viewTimeline = (props: Record<string, unknown> = {}) => (
  <Timeline items={[completeItems[0]]} value="ordered" align="alternate" {...props} />
)

const viewTimelineConnector = (props: Record<string, unknown> = {}) => (
  <Timeline items={values.slice(0, 2)} {...props} />
)

const lastContexts = <T extends TimelineItemContext>(calls: [T][]) =>
  Object.values(Object.fromEntries(calls.map(([context]) => [context.index, context])))

const focusedLabel = () =>
  document.activeElement?.querySelector('[data-ui="timeline-label"]')?.textContent

describe('Timeline', () => {
  describe('showcases', () => {
    snapshotShowcases(Timeline, [
      // Default
      ['every timeline', { props: { items: values } }],
      // Items
      ['with items label', { props: { items } }],
      ['with items description', { props: { items: withOnly('label', 'description') } }],
      ['with items date', { props: { items: withOnly('label', 'date') } }],
      [
        'with items date not a date',
        { props: { items: items.map((item) => ({ ...item, date: 'Soon' })) } },
      ],
      ['with items icon', { props: { items: withOnly('label', 'icon') } }],
      [
        'with items status',
        {
          props: {
            items: [
              { ...items[0], status: 'complete' },
              { ...items[1], status: 'current' },
              { ...items[2], status: 'upcoming' },
            ],
          },
        },
      ],
      ['with items empty', { props: { items: [] } }],
      // Value
      ['with value', { props: basic }],
      ['with value unknown', { props: { items, value: 'lost' } }],
      ['with value and items icon', { props: { items: withOnly('label', 'icon'), value } }],
      [
        'with value and items status',
        {
          props: {
            items: [items[0], items[1], { ...items[2], status: 'complete' }],
            value,
          },
        },
      ],
      // Reverse
      ['with reverse', { props: { ...basic, reverse: true } }],
      // DateOptions
      [
        'with dateOptions',
        { props: { items: withOnly('label', 'date'), dateOptions: { dateStyle: 'long' } } },
      ],
      // Orientation
      ...timelineOrientations.map((orientation): Showcase => [
        `with orientation ${orientation}`,
        { props: { ...complete, orientation } },
      ]),
      ['with orientation unknown', { props: { ...complete, orientation: 'diagonal' } }],
      // Align
      ...timelineAligns.map((align): Showcase => [
        `with align ${align}`,
        { props: { ...complete, align } },
      ]),
      ['with align unknown', { props: { ...complete, align: 'middle' } }],
      // Align and orientation horizontal
      [
        'with align end and orientation horizontal',
        { props: { ...complete, align: 'end', orientation: 'horizontal' } },
      ],
      [
        'with align alternate and orientation horizontal',
        { props: { ...complete, align: 'alternate', orientation: 'horizontal' } },
      ],
      // Feed
      ['with feed', { props: { items, feed: true } }],
      // Busy
      ['with busy', { props: { items, feed: true, busy: true } }],
      // Color
      ...themeColors.map((color): Showcase => [
        `with color ${color}`,
        { props: { ...basic, color } },
      ]),
      ['with color custom token', { props: { ...basic, color: 'custom' } }],
      ['with color not a token', { props: { ...basic, color: '#db2777' } }],
      // Size
      ...timelineSizes.map((size): Showcase => [
        `with size ${size}`,
        { props: { ...complete, size } },
      ]),
      ['with size unknown', { props: { ...complete, size: 'xxl' } }],
      // Slots
      ['with marker slot', { props: complete, slots: { marker: slotDot('marker') } }],
      [
        'with label slot',
        {
          props: { ...complete, items: withOnly('date', 'description') },
          slots: { label: slot('label') },
        },
      ],
      ['with date slot', { props: complete, slots: { date: slot('date') } }],
      [
        'with description slot',
        {
          props: { ...complete, items: withOnly('label', 'date') },
          slots: { description: slot('description') },
        },
      ],
      ['with content slot', { props: complete, slots: { content: slot('content') } }],
      ['with opposite slot', { props: complete, slots: { opposite: slot('opposite') } }],
    ])
  })

  describe('behaviors', () => {
    uiTests({
      name: 'timeline',
      nodes: [
        'root',
        'item',
        'opposite',
        'rail',
        'marker',
        'icon',
        'content',
        'label',
        'date',
        'description',
      ],
      render: viewTimeline,
      kept: {
        root: timelineRootAttrsExclude,
        item: timelineItemAttrsExclude,
        marker: timelineMarkerAttrsExclude,
        icon: iconAttrsExclude,
      },
    })

    uiTests({
      name: 'timeline',
      nodes: ['connector'],
      render: viewTimelineConnector,
      kept: { connector: timelineConnectorAttrsExclude },
    })

    attrsTests({ name: 'timeline', render: viewTimeline, kept: timelineRootAttrsExclude })

    // Slot props
    it.each(['marker', 'label', 'description', 'content', 'opposite'])(
      'gives the context of each event to the %s slot',
      async (name) => {
        const content = vi.fn<(context: TimelineItemContext) => string>(() => 'Content')
        await render(() => <Timeline {...basic}>{{ [name]: content }}</Timeline>)

        expect(lastContexts(content.mock.calls)).toMatchObject([
          { item: items[0], index: 0, status: 'complete', last: false },
          { item: items[1], index: 1, status: 'current', last: false },
          { item: items[2], index: 2, status: 'upcoming', last: true },
        ])
      },
    )

    it('gives the formatted date to the date slot', async () => {
      const date = vi.fn<(props: TimelineDateSlotProps) => string>(() => 'Date')
      const dated = withOnly('label', 'date')
      await render(() => (
        <Timeline items={dated} dateOptions={{ dateStyle: 'long' }}>
          {{ date }}
        </Timeline>
      ))

      expect(lastContexts(date.mock.calls).at(-1)).toMatchObject({
        item: dated[2],
        index: 2,
        status: undefined,
        last: true,
        formatted: 'March 4, 2026',
      })
    })

    // Expose
    it('exposes focus, which focuses the event of a value', async () => {
      const expose = ref<InstanceType<typeof Timeline>>()
      await render(() => <Timeline ref={expose} items={items} />)

      expose.value!.focus('shipped')

      await expect.poll(focusedLabel).toBe('Shipped')
    })

    // Keyboard
    it.each([
      ['wrap by default', undefined, 'Order placed'],
      ['stop at the ends when loop is false', false, 'Shipped'],
    ])('arrow keys %s', async (_, loop, focused) => {
      await render(() => <Timeline items={items} value="shipped" loop={loop} />)

      await userEvent.tab()
      await expect.poll(focusedLabel).toBe('Shipped')
      await userEvent.keyboard('{ArrowDown}')

      await expect.poll(focusedLabel).toBe(focused)
    })
  })
})
