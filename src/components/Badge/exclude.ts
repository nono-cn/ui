import { propsOf } from '@/composables/useUi'
import type { BadgeUi } from '@/components/Badge/types'
import { BadgeRoot } from '@/components/Badge/anatomy'
import Icon from '@/components/Icon/Icon.vue'

export const badgeUiExclude = {
  root: propsOf(BadgeRoot),
  leading: [],
  leadingIcon: propsOf(Icon),
  label: [],
  trailing: [],
  trailingIcon: propsOf(Icon),
} satisfies Record<keyof BadgeUi, readonly string[]>
