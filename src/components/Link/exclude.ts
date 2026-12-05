import { propsOf } from '@/composables/useUi'
import type { LinkUi } from '@/components/Link/types'
import { LinkRoot } from '@/components/Link/anatomy'
import Icon from '@/components/Icon/Icon.vue'

export const linkUiExclude = {
  root: propsOf(LinkRoot),
  leading: [],
  leadingIcon: propsOf(Icon),
  label: [],
  trailing: [],
  trailingIcon: propsOf(Icon),
} satisfies Record<keyof LinkUi, readonly string[]>
