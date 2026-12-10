import { propsOf } from '@/composables/useUi'
import type { AlertUi } from '@/components/Alert/types'
import { AlertRoot } from '@/components/Alert/anatomy'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const alertUiExclude = {
  root: propsOf(AlertRoot),
  leading: [],
  icon: propsOfIcon,
  label: [],
  description: [],
  action: [],
} satisfies Record<keyof AlertUi, readonly string[]>
