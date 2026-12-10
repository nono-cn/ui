import { AvatarFallback, Avatar as AvatarRoot, AvatarImage } from '@ui-sdk/vue/avatar'
import { propsOf } from '@/composables/useUi'
import type { AvatarUi } from '@/components/Avatar/types'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const avatarUiExclude = {
  root: propsOf(AvatarRoot),
  image: [...propsOf(AvatarImage), 'src', 'ariaHidden'],
  fallback: propsOf(AvatarFallback),
  text: [],
  icon: propsOfIcon,
} satisfies Record<keyof AvatarUi, readonly string[]>
