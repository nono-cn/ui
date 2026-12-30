import { propsOf } from '@/composables/useUi'
import type { AlertUi } from '@/components/Alert/types'
import { AlertDescription, AlertRoot, AlertTitle } from '@/components/Alert/anatomy'
import Icon from '@/components/Icon/Icon.vue'

export const alertUiExclude = {
  root: propsOf(AlertRoot).filter((p) => p !== 'role'),
  leading: [],
  icon: propsOf(Icon),
  label: propsOf(AlertTitle),
  description: propsOf(AlertDescription),
  close: [],
} satisfies Record<keyof AlertUi, readonly string[]>
