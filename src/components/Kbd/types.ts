import type { kbdSizes, kbdVariantNames } from '@/components/Kbd/constants'
import type { UiResolver } from '@/composables/useUi'

export type KbdSize = (typeof kbdSizes)[number]

export type KbdVariant = (typeof kbdVariantNames)[number]

export interface KbdUi {
  root?: UiResolver
}

export interface KbdProps {
  shortcut?: string
  variant?: KbdVariant
  color?: string
  size?: KbdSize
  ui?: KbdUi
}

export interface KbdState {
  text: string
}

export interface KbdSlots {
  default?(props: KbdState): unknown
}
