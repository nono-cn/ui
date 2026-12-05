import { definePrimitive, type PrimitiveOptions } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export type MarkerOptions = {
  loading?: boolean
} & PrimitiveOptions

export const marker = definePrimitive({
  name: 'marker',
  options: { loading: 'boolean' },
  state: (options: MarkerOptions) => ({ loading: options.loading ?? false }),
  sync: (options) => ({ loading: options.loading ?? false }),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({
      role: (state) => (state.loading ? 'status' : undefined),
      roles: ['status'],
    }),
    icon: slot({ attrs: () => ({ 'aria-hidden': 'true' }) }),
    label: slot({}),
  }),
})

const parts = createParts(marker, {
  root: 'div',
  icon: 'span',
  label: 'span',
})

const MarkerRoot = parts.Root
const MarkerIcon = parts.Icon
const MarkerLabel = parts.Label

export { MarkerRoot, MarkerIcon, MarkerLabel }
