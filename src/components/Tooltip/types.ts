import type { ChangeDetails, PortalProps, PositionProps } from '@ui-sdk/core'
import type {
  TooltipArrowState,
  TooltipContentState,
  TooltipController,
  TooltipOpenChangeReason,
  TooltipShortcutState,
  TooltipTriggerState,
} from '@ui-sdk/core/tooltip'
import type { tooltipAligns, tooltipSides, tooltipTypes } from '@/components/Tooltip/constants'
import type { UiResolver } from '@/composables/useUi'

export type {
  TooltipArrowState,
  TooltipContentState,
  TooltipOpenChangeReason,
  TooltipShortcutState,
  TooltipTriggerState,
}

export type TooltipType = (typeof tooltipTypes)[number]

export type TooltipSide = (typeof tooltipSides)[number]

export type TooltipAlign = (typeof tooltipAligns)[number]

export type TooltipOpenChangeDetails = ChangeDetails<TooltipOpenChangeReason>

export interface TooltipUi {
  content?: UiResolver<TooltipContentState>
  shortcut?: UiResolver<TooltipShortcutState>
  arrow?: UiResolver<TooltipArrowState>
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
  side?: TooltipSide
  align?: TooltipAlign
  sideOffset?: number
  alignOffset?: number
  collisionPadding?: number
  arrow?: boolean
  arrowPadding?: number
  anchor?: PositionProps['anchor']
  container?: PortalProps['container']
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

export type TooltipExpose = Pick<
  TooltipController,
  'setOpen' | 'close' | 'toggle' | 'isOpen' | 'focus'
>
