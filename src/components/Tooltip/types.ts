import type { TooltipContentState, TooltipTriggerState } from '@ui-sdk/core/tooltip'
import type { UiResolver } from '@/composables/useUi'

export type { TooltipContentState, TooltipTriggerState } from '@ui-sdk/core/tooltip'

export interface TooltipUi {
  content?: UiResolver<TooltipContentState>
}

export interface TooltipProps {
  text?: string
  ui?: TooltipUi
}

export interface TooltipSlots {
  default?(props: { state: TooltipTriggerState; props: Record<string, unknown> }): unknown
  content?(props: { state: TooltipContentState }): unknown
}
