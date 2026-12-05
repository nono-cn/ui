import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export const badge = definePrimitive({
  name: 'badge',
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
  }),
})

const BadgeRoot = createParts(badge, { root: 'span' }).Root

export { BadgeRoot }
