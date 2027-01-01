import type { UiResolver } from '@/composables/useUi'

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
