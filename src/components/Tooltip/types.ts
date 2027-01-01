import type { TooltipTriggerState } from '@ui-sdk/core/tooltip'
import type { UiResolver } from '@/composables/useUi'

export type { TooltipTriggerState } from '@ui-sdk/core/tooltip'

export interface TooltipContentState {
  open: boolean
}

export interface TooltipUi {
  content?: UiResolver<TooltipContentState>
}

export interface TooltipProps {
  text?: string
  ui?: TooltipUi
}

export interface TooltipSlots {
  default?(props: { state: TooltipTriggerState; props: Record<string, unknown> }): unknown
}
