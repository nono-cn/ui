import { beforeEach, describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import { Time, timeAttrsExclude, useDates, type DateFormatOptions, type DateInput } from '@nono/ui'
import { one } from '@test/shared/dom'
import { reactivityTests } from '@test/shared/reactivity'
import { attrsTests, uiTests } from '@test/shared/ui'

const ROOT = '[data-ui="time-root"]'

const DATETIME = '2026-04-22T08:30:00Z'
const ISO = '2026-04-22T08:30:00.000Z'

const viewTime = (props: Record<string, unknown> = {}) => <Time datetime={DATETIME} {...props} />

const formatText = async (datetime: DateInput, options?: DateFormatOptions) => {
  const Text = defineComponent(() => {
    const { format } = useDates()
    return () => format(datetime, options)
  })
  return (await render(Text)).container.textContent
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
        datetime: [DATETIME, '2027-01-15T12:00:00Z'],
        options: [undefined, { dateStyle: 'long', timeZone: 'UTC' }],
      },
    })
  })

  describe('Base', () => {
    describe('every time', () => {
      beforeEach(async () => {
        await render(viewTime)
      })

      it('it is a time', () => {
        expect(one(ROOT)!.localName).toBe('time')
      })

      it('it has no classes of its own', () => {
        expect(one(ROOT)!.classList).toHaveLength(0)
      })
    })
  })

  describe('Prop datetime', () => {
    describe('with datetime', () => {
      it.each([
        ['a string', DATETIME],
        ['a Date', new Date(DATETIME)],
        ['its timestamp', Date.parse(DATETIME)],
      ])('it shows the text that useDates().format gives for it, as %s', async (_, datetime) => {
        const expected = await formatText(datetime)
        await render(viewTime({ datetime }))
        expect(one(ROOT)!.textContent).toBe(expected)
      })

      it.each([
        ['a string', DATETIME],
        ['a Date', new Date(DATETIME)],
        ['its timestamp', Date.parse(DATETIME)],
      ])(`its datetime is ${ISO}, as %s`, async (_, datetime) => {
        await render(viewTime({ datetime }))
        expect(one(ROOT)).toHaveAttribute('datetime', ISO)
      })
    })

    describe('with datetime invalid', () => {
      beforeEach(async () => {
        await render(viewTime({ datetime: 'not a date' }))
      })

      it('it is still a time', () => {
        expect(one(ROOT)!.localName).toBe('time')
      })

      it('it has no text', () => {
        expect(one(ROOT)!.textContent).toBe('')
      })

      it('it has no datetime attribute', () => {
        expect(one(ROOT)).not.toHaveAttribute('datetime')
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

      it('it shows the text that useDates().format gives for datetime with those options', async () => {
        const expected = await formatText(DATETIME, options)
        await render(viewTime({ options }))
        expect(one(ROOT)!.textContent).toBe(expected)
      })

      it(`its datetime is still ${ISO}`, async () => {
        await render(viewTime({ options }))
        expect(one(ROOT)).toHaveAttribute('datetime', ISO)
      })
    })
  })

  describe('Slot default', () => {
    describe('with default slot', () => {
      const received: string[] = []

      beforeEach(async () => {
        received.length = 0
        await render(() => (
          <Time datetime={DATETIME}>
            {{
              default: ({ formatted }: { formatted: string }) => {
                received.push(formatted)
                return <b>Slot</b>
              },
            }}
          </Time>
        ))
      })

      it('the slot content shows in place of the formatted text', () => {
        expect(one(ROOT)!.textContent).toBe('Slot')
      })

      it('the time keeps its datetime', () => {
        expect(one(ROOT)).toHaveAttribute('datetime', ISO)
      })

      it('it receives formatted, the text the time shows without the slot', async () => {
        const expected = (await render(viewTime)).container.textContent
        expect(received.at(-1)).toBe(expected)
      })
    })
  })
})
