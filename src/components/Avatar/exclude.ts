import { camelize } from 'vue'
import { AvatarFallback, Avatar as AvatarRoot, AvatarImage } from '@ui-sdk/vue/avatar'
import { propsOf } from '@/composables/useUi'
import type { AvatarUi } from '@/components/Avatar/types'
import Icon from '@/components/Icon/Icon.vue'

export const avatarImageAttrsExclude: readonly string[] = ['src', 'aria-hidden']

export const avatarUiExclude = {
  root: propsOf(AvatarRoot),
  image: [...propsOf(AvatarImage), ...avatarImageAttrsExclude.map((name) => camelize(name))],
  fallback: propsOf(AvatarFallback),
  text: [],
  icon: propsOf(Icon),
} satisfies Record<keyof AvatarUi, readonly string[]>
