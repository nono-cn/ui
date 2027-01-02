import { propsOf } from '@/composables/useUi'
import type { BadgeUi } from '@/components/Badge/types'
import Icon from '@/components/Icon/Icon.vue'

export const badgeUiExclude = {
  root: [],
  leading: [],
  icon: propsOf(Icon),
  label: [],
  trailing: [],
  trailingIcon: propsOf(Icon),
} satisfies Record<keyof BadgeUi, readonly string[]>
