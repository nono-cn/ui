import { definePrimitive, type PrimitiveOptions } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export type TimeOptions = {
  iso?: string
  formatted?: string
} & PrimitiveOptions

function resolve({ iso, formatted = '' }: TimeOptions) {
  return { iso, formatted }
}

export const time = definePrimitive({
  name: 'time',
  options: {
    iso: 'string',
    formatted: 'string',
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
