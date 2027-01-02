import { propsExcept, propsOf } from '@/composables/useUi'
import type { StatusUi } from '@/components/Status/types'
import { StatusRoot } from '@/components/Status/anatomy'
import Icon from '@/components/Icon/Icon.vue'

export const statusAttrsExclude: readonly string[] = ['role', 'aria-hidden']

export const statusUiExclude = {
  root: propsExcept(StatusRoot, ['ariaLabel', 'ariaLabelledby']),
  ping: [],
  icon: propsOf(Icon),
} satisfies Record<keyof StatusUi, readonly string[]>
