import { propsOf } from '@/composables/useUi'
import type { BadgeUi } from '@/components/Badge/types'
import { BadgeRoot } from '@/components/Badge/anatomy'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const badgeUiExclude = {
  root: propsOf(BadgeRoot),
  leading: [],
  leadingIcon: propsOfIcon,
  label: [],
  trailing: [],
  trailingIcon: propsOfIcon,
} satisfies Record<keyof BadgeUi, readonly string[]>
