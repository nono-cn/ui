import { describe, expect, it } from 'vitest'
import { render } from 'vitest-browser-vue'
import { defineComponent } from 'vue'
import { provideLocale, useDates, type DateInput, type DatesContext } from '@nono/ui'

const DATETIME = '2026-04-22T08:30:00Z'

const datesIn = async (locale?: string) => {
  let dates!: DatesContext
  const Child = defineComponent(() => {
    dates = useDates()
    return () => null
  })
  const Parent = defineComponent(() => {
    if (locale !== undefined) provideLocale(locale)
    return () => <Child />
  })
  await render(Parent)
  return dates
}

describe('useDates', () => {
  describe('locale', () => {
    it('it is en without a locale provided', async () => {
      expect((await datesIn()).locale.value).toBe('en')
    })

    it('it is the locale given to provideLocale, region included', async () => {
      expect((await datesIn('en-GB')).locale.value).toBe('en-GB')
    })
  })

  describe('toDate', () => {
    it.each([
      ['a string', DATETIME],
      ['a Date', new Date(DATETIME)],
      ['a timestamp', Date.parse(DATETIME)],
    ])('it gives the date of %s', async (_, value) => {
      const { toDate } = await datesIn()
      expect(toDate(value)?.getTime()).toBe(Date.parse(DATETIME))
    })

    it.each([
      ['a string that is not a date', 'not a date'],
      ['NaN', Number.NaN],
      ['an invalid Date', new Date('not a date')],
      ['null', null as unknown as DateInput],
    ])('it gives undefined for %s', async (_, value) => {
      const { toDate } = await datesIn()
      expect(toDate(value)).toBeUndefined()
    })
  })

  describe('format', () => {
    it.each([
      ['a string', DATETIME],
      ['a Date', new Date(DATETIME)],
      ['a timestamp', Date.parse(DATETIME)],
    ])('it gives 4/22/2026, the numeric date in en, for %s', async (_, value) => {
      const { format } = await datesIn()
      expect(format(value)).toBe('4/22/2026')
    })

    it('it formats in the locale given to provideLocale, region included', async () => {
      const { format } = await datesIn('en-GB')
      expect(format(DATETIME)).toBe('22/04/2026')
    })

    it('it takes any Intl.DateTimeFormat option', async () => {
      const { format } = await datesIn()
      expect(
        format(DATETIME, { dateStyle: 'long', timeStyle: 'short', timeZone: 'Asia/Tokyo' }),
      ).toMatch(/^April 22, 2026 at 5:30\sPM$/)
    })

    it.each(['es-ES', ' es_ES '])(
      'options.locale %j overrides the locale of the app, read with _ as - and trimmed',
      async (locale) => {
        const { format } = await datesIn('en-GB')
        expect(format(DATETIME, { locale })).toBe('22/4/2026')
      },
    )

    it.each(['', 'not a locale'])(
      'options.locale %j falls back to the locale of the app',
      async (locale) => {
        const { format } = await datesIn('en-GB')
        expect(format(DATETIME, { locale })).toBe('22/04/2026')
      },
    )

    it('it gives an empty text for a value that is not a date', async () => {
      const { format } = await datesIn()
      expect(format('not a date')).toBe('')
    })
  })
})
