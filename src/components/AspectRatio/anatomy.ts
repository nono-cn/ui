import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export const aspectRatio = definePrimitive({
  name: 'aspect-ratio',
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
  }),
})

const parts = createParts(aspectRatio, {
  root: 'div',
})

const AspectRatioRoot = parts.Root

export { AspectRatioRoot }
