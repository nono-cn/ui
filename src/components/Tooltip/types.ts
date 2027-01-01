import type { ChangeDetails } from '@ui-sdk/core'
import type {
  TooltipContentState,
  TooltipOpenChangeReason,
  TooltipTriggerState,
} from '@ui-sdk/core/tooltip'
import type { UiResolver } from '@/composables/useUi'

export type { TooltipContentState, TooltipOpenChangeReason, TooltipTriggerState }

export type TooltipOpenChangeDetails = ChangeDetails<TooltipOpenChangeReason>

export interface TooltipUi {
  content?: UiResolver<TooltipContentState>
}

export interface TooltipProps {
  text?: string
  open?: boolean
  defaultOpen?: boolean
  delay?: number
  closeDelay?: number
  disabled?: boolean
  toggleable?: boolean
  closeOnPress?: boolean
  ui?: TooltipUi
}

export interface TooltipEmits {
  'update:open': [open: boolean]
  openChange: [open: boolean, details: TooltipOpenChangeDetails]
  openChangeComplete: [open: boolean]
}

export interface TooltipSlots {
  default?(props: { state: TooltipTriggerState; props: Record<string, unknown> }): unknown
  content?(props: { state: TooltipContentState }): unknown
}
