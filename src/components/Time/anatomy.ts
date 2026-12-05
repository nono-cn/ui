import { definePrimitive, type PrimitiveOptions } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'
import type { DateInput } from '@/composables/useDates'

export type TimeOptions = {
  datetime?: DateInput
  locale?: string
  formatOptions?: Intl.DateTimeFormatOptions
} & PrimitiveOptions

function toDate(value: DateInput | undefined) {
  if (value === undefined) return undefined
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? undefined : date
}

function resolve({ datetime, locale, formatOptions }: TimeOptions) {
  const date = toDate(datetime)
  return {
    iso: date?.toISOString(),
    formatted: date ? new Intl.DateTimeFormat(locale, formatOptions).format(date) : '',
  }
}

export const time = definePrimitive({
  name: 'time',
  options: {
    datetime: 'value',
    locale: 'string',
    formatOptions: 'value',
  },
  state: (options: TimeOptions) => resolve(options),
  sync: (options) => resolve(options),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({
      state: (state) => ({ formatted: state.formatted }),
      attrs: (state) => ({ datetime: state.iso }),
    }),
  }),
})

const parts = createParts(time, {
  root: 'time',
})

const TimeRoot = parts.Root

export { TimeRoot }
