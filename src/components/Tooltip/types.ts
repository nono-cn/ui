import type { ChangeDetails } from '@ui-sdk/core'
import type {
  TooltipContentState,
  TooltipOpenChangeReason,
  TooltipShortcutState,
  TooltipTriggerState,
} from '@ui-sdk/core/tooltip'
import type { tooltipTypes } from '@/components/Tooltip/constants'
import type { UiResolver } from '@/composables/useUi'

export type {
  TooltipContentState,
  TooltipOpenChangeReason,
  TooltipShortcutState,
  TooltipTriggerState,
}

export type TooltipType = (typeof tooltipTypes)[number]

export type TooltipOpenChangeDetails = ChangeDetails<TooltipOpenChangeReason>

export interface TooltipUi {
  content?: UiResolver<TooltipContentState>
  shortcut?: UiResolver<TooltipShortcutState>
}

export interface TooltipProps {
  text?: string
  shortcut?: string
  open?: boolean
  defaultOpen?: boolean
  delay?: number
  closeDelay?: number
  disabled?: boolean
  toggleable?: boolean
  closeOnPress?: boolean
  type?: TooltipType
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
  shortcut?(props: { state: TooltipShortcutState; props: Record<string, unknown> }): unknown
}
