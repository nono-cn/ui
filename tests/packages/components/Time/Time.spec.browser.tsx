import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import {
  Time,
  timeAttrsExclude,
  useDates,
  type DateFormatOptions,
  type DateInput,
  type DatesContext,
} from '@nono/ui'
import { TimeRoot } from '@/components/Time/anatomy'
import { one } from '@test/shared/dom'
import { reactivityTests } from '@test/shared/reactivity'
import { received } from '@test/shared/received'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="time-root"]'

const DATETIME = '2026-04-22T08:30:00Z'
const ISO = '2026-04-22T08:30:00.000Z'

const viewTime = (props: Record<string, unknown> = {}) => <Time datetime={DATETIME} {...props} />

const formattedText = async (options?: DateFormatOptions) => {
  let dates!: DatesContext
  await render(
    defineComponent(() => {
      dates = useDates()
      return () => null
    }),
  )
  return dates.format(DATETIME, options)
}

describe('Time', () => {
  describe('Ui', () => {
    uiTests({ name: 'time', nodes: ['root'], render: viewTime, kept: { root: timeAttrsExclude } })
  })

  describe('Attrs', () => {
    attrsTests({ name: 'time', render: viewTime })
  })

  describe('Reactivity', () => {
    reactivityTests({
      render: viewTime,
      changes: {
        datetime: [DATETIME, '2027-01-15T10:00:00Z'],
        options: [{ dateStyle: 'short' }, { dateStyle: 'long' }],
      },
    })
  })

  describe('Base', () => {
    describe('every time', () => {
      beforeEach(async () => {
        await render(viewTime())
      })

      it('it is a time', () => {
        expect(one(ROOT)!.tagName).toBe('TIME')
      })

      it('it has no classes of its own', () => {
        expect(one(ROOT)!.classList).toHaveLength(0)
      })
    })
  })

  describe('Prop datetime', () => {
    describe('with datetime', () => {
      const values: [name: string, datetime: DateInput][] = [
        ['a string', DATETIME],
        ['a Date', new Date(DATETIME)],
        ['its timestamp', Date.parse(DATETIME)],
      ]

      it.each(values)(
        'it shows the text that useDates().format gives for it, with %s',
        async (_, datetime) => {
          const expected = await formattedText()
          await render(viewTime({ datetime }))
          expect(expected).not.toBe('')
          expect(one(ROOT)!.textContent).toBe(expected)
        },
      )

      it.each(values)('TimeRoot receives that text as formatted, with %s', async (_, datetime) => {
        const expected = await formattedText()
        await render(viewTime({ datetime }))
        expect(received(ROOT, TimeRoot)).toMatchObject({ props: { formatted: expected } })
      })

      it.each(values)('TimeRoot receives the moment as iso, with %s', async (_, datetime) => {
        await render(viewTime({ datetime }))
        expect(received(ROOT, TimeRoot)).toMatchObject({ props: { iso: ISO } })
      })
    })

    describe('with datetime invalid', () => {
      it.each(['', null, 'not a date'])('it has no text with %j', async (datetime) => {
        await render(viewTime({ datetime }))
        expect(one(ROOT)!.textContent).toBe('')
      })

      it.each(['', null, 'not a date'])('TimeRoot receives no iso with %j', async (datetime) => {
        await render(viewTime({ datetime }))
        expect(received(ROOT, TimeRoot)).toMatchObject({ props: { iso: undefined } })
      })
    })

    describe('with datetime invalid and default slot', () => {
      const states: { formatted: string }[] = []

      beforeEach(async () => {
        states.length = 0
        await render(() => (
          <Time datetime="not a date">
            {{
              default: (state: { formatted: string }) => {
                states.push(state)
                return <b>Unknown</b>
              },
            }}
          </Time>
        ))
      })

      it('the slot content still shows', () => {
        expect(one(`${ROOT} > b`)).toHaveTextContent('Unknown')
      })

      it('it receives an empty formatted', () => {
        expect(states.at(-1)).toEqual({ formatted: '' })
      })
    })
  })

  describe('Prop options', () => {
    describe('with options', () => {
      const options: DateFormatOptions = {
        dateStyle: 'long',
        timeStyle: 'short',
        timeZone: 'Asia/Tokyo',
        locale: 'es-ES',
      }

      it('it shows the text that useDates().format gives with those options', async () => {
        const expected = await formattedText(options)
        await render(viewTime({ options }))
        expect(one(ROOT)!.textContent).toBe(expected)
      })

      it('TimeRoot still receives the moment as iso', async () => {
        await render(viewTime({ options }))
        expect(received(ROOT, TimeRoot)).toMatchObject({ props: { iso: ISO } })
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      const states: { formatted: string }[] = []

      beforeEach(async () => {
        states.length = 0
        await render(() => (
          <Time datetime={DATETIME}>
            {{
              default: (state: { formatted: string }) => {
                states.push(state)
                return <b>Today</b>
              },
            }}
          </Time>
        ))
      })

      it('its content shows inside the time, in place of the formatted text', () => {
        expect(one(`${ROOT} > b`)).not.toBeNull()
        expect(one(ROOT)!.textContent).toBe('Today')
      })

      it('it receives formatted, the text the time shows without the slot', async () => {
        expect(states.at(-1)).toEqual({ formatted: await formattedText() })
      })
    })
  })
})
