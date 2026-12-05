import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export const iconTile = definePrimitive({
  name: 'icon-tile',
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
  }),
})

const parts = createParts(iconTile, {
  root: 'span',
})

const IconTileRoot = parts.Root

export { IconTileRoot }
