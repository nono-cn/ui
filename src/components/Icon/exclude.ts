import { propsOf } from '@/composables/useUi'
import { IconRoot } from '@/components/Icon/anatomy'
import type { IconUi } from '@/components/Icon/types'

export const iconUiExclude = {
  root: propsOf(IconRoot),
} satisfies Record<keyof IconUi, readonly string[]>
