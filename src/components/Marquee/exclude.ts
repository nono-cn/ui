import { propsOf } from '@/composables/useUi'
import type { MarqueeUi } from '@/components/Marquee/types'
import { MarqueeItem, MarqueeRoot } from '@/components/Marquee/anatomy'

export const marqueeUiExclude = {
  root: propsOf(MarqueeRoot),
  item: propsOf(MarqueeItem),
} satisfies Record<keyof MarqueeUi, readonly string[]>
