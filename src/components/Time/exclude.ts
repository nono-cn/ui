import { propsOf } from '@/composables/useUi'
import type { TimeUi } from '@/components/Time/types'
import { TimeRoot } from '@/components/Time/anatomy'

export const timeUiExclude = {
  root: propsOf(TimeRoot),
} satisfies Record<keyof TimeUi, readonly string[]>
