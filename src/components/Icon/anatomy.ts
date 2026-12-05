import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export const icon = definePrimitive({
  name: 'icon',
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
  }),
})

const parts = createParts(icon, {
  root: 'svg',
})

const IconRoot = parts.Root

export { IconRoot }
