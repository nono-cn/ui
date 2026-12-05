import { propsOf } from '@/composables/useUi'
import type { ChipUi } from '@/components/Chip/types'
import { ChipContent, ChipIndicator, ChipRoot } from '@/components/Chip/anatomy'

export const chipUiExclude = {
  root: propsOf(ChipRoot),
  content: propsOf(ChipContent),
  indicator: propsOf(ChipIndicator),
} satisfies Record<keyof ChipUi, readonly string[]>
