import { propsOf } from '@/composables/useUi'
import type { StatusUi } from '@/components/Status/types'
import { StatusPing, StatusRoot } from '@/components/Status/anatomy'
import Icon from '@/components/Icon/Icon.vue'

export const statusUiExclude = {
  root: propsOf(StatusRoot),
  ping: propsOf(StatusPing),
  icon: propsOf(Icon),
} satisfies Record<keyof StatusUi, readonly string[]>
