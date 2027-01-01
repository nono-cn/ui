import type { TooltipUi } from '@/components/Tooltip/types'

export const tooltipUiExclude = {
  content: ['id', 'role'],
} satisfies Record<keyof TooltipUi, readonly string[]>
