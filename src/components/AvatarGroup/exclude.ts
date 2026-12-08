import { propsOf } from '@/composables/useUi'
import type { AvatarGroupUi } from '@/components/AvatarGroup/types'
import { AvatarGroupRoot } from '@/components/AvatarGroup/anatomy'
import Avatar from '@/components/Avatar/Avatar.vue'

export const avatarGroupUiExclude = {
  root: propsOf(AvatarGroupRoot),
  overflow: propsOf(Avatar),
} satisfies Record<keyof AvatarGroupUi, readonly string[]>
