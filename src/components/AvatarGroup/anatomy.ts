import { definePrimitive } from '@ui-sdk/core'
import { createParts } from '@ui-sdk/vue/primitive'

export const avatarGroup = definePrimitive({
  name: 'avatar-group',
  state: () => ({}),
  api: () => ({}),
  slots: (slot) => ({
    root: slot({}),
  }),
})

const AvatarGroupRoot = createParts(avatarGroup, { root: 'div' }).Root

export { AvatarGroupRoot }
