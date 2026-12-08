import type { marqueeOrientations } from '@/components/Marquee/constants'
import type { UiResolver } from '@/composables/useUi'

export type MarqueeOrientation = (typeof marqueeOrientations)[number]

export interface MarqueeItemState {
  clone: boolean
}

export interface MarqueeUi {
  root?: UiResolver
  item?: UiResolver<MarqueeItemState>
}

export interface MarqueeProps {
  orientation?: MarqueeOrientation
  reverse?: boolean
  paused?: boolean
  pauseOnHover?: boolean
  repeat?: number
  duration?: number
  gap?: string
  fade?: boolean
  ui?: MarqueeUi
}

export interface MarqueeSlots {
  default?(): unknown
}
