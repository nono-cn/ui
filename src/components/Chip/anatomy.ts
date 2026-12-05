import { definePrimitive, type PrimitiveOptions } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export type ChipOptions = {
  show?: boolean
} & PrimitiveOptions

export const chip = definePrimitive({
  name: 'chip',
  options: { show: 'boolean' },
  state: (options: ChipOptions) => ({ show: options.show ?? true }),
  sync: (options) => ({ show: options.show ?? true }),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
    content: slot({}),
    indicator: slot({ present: (state) => state.show }),
  }),
})

const parts = createParts(chip, {
  root: 'div',
  content: 'div',
  indicator: 'span',
})

const ChipRoot = parts.Root
const ChipContent = parts.Content
const ChipIndicator = parts.Indicator

export { ChipRoot, ChipContent, ChipIndicator }
