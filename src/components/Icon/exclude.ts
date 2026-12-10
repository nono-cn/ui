import type { IconUi } from '@/components/Icon/types'
import { IconRoot } from '@/components/Icon/anatomy'
import { propsOf } from '@/composables/useUi'

export const iconAttrsExclude: readonly string[] = ['role', 'aria-hidden']

export const propsIconRootExclude = propsOf(IconRoot).filter(
  (p) => !['ariaLabel', 'ariaLabelledby'].includes(p),
)

export const iconUiExclude = {
  root: propsIconRootExclude,
} satisfies Record<keyof IconUi, readonly string[]>
