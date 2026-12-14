import { propsOf } from '@/composables/useUi'
import type { AlertUi } from '@/components/Alert/types'
import { AlertRoot } from '@/components/Alert/anatomy'
import Icon from '@/components/Icon/Icon.vue'

export const alertRootAttrsExclude: readonly string[] = ['data-open']

export const alertUiExclude = {
  root: propsOf(AlertRoot).filter((p) => p !== 'role'),
  leading: [],
  icon: propsOf(Icon),
  label: [],
  description: [],
  action: [],
} satisfies Record<keyof AlertUi, readonly string[]>
