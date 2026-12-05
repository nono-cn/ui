import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export const kbd = definePrimitive({
  name: 'kbd',
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
  }),
})

const KbdRoot = createParts(kbd, { root: 'kbd' }).Root

export { KbdRoot }
