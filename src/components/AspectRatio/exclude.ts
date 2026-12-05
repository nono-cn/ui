import { propsOf } from '@/composables/useUi'
import type { AspectRatioUi } from '@/components/AspectRatio/types'
import { AspectRatioRoot } from '@/components/AspectRatio/anatomy'

export const aspectRatioUiExclude = {
  root: propsOf(AspectRatioRoot),
} satisfies Record<keyof AspectRatioUi, readonly string[]>
