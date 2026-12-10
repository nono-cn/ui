import { propsOf } from '@/composables/useUi'
import type { StatusUi } from '@/components/Status/types'
import { StatusPing, StatusRoot } from '@/components/Status/anatomy'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const statusAttrsExclude: readonly string[] = ['role', 'aria-hidden']

export const propsStatusRootExclude = propsOf(StatusRoot).filter(
  (p) => !['ariaLabel', 'ariaLabelledby'].includes(p),
)

export const statusUiExclude = {
  root: propsStatusRootExclude,
  ping: propsOf(StatusPing),
  icon: propsOfIcon,
} satisfies Record<keyof StatusUi, readonly string[]>
