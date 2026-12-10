import { propsOf } from '@/composables/useUi'
import type { LinkUi } from '@/components/Link/types'
import { LinkRoot } from '@/components/Link/anatomy'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const linkUiExclude = {
  root: propsOf(LinkRoot),
  leading: [],
  leadingIcon: propsOfIcon,
  label: [],
  trailing: [],
  trailingIcon: propsOfIcon,
} satisfies Record<keyof LinkUi, readonly string[]>
