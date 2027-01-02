import { propsOf } from '@/composables/useUi'
import Kbd from '@/components/Kbd/Kbd.vue'
import type { TooltipUi } from '@/components/Tooltip/types'

export const tooltipUiExclude = {
  content: ['id', 'role'],
  shortcut: propsOf(Kbd),
  arrow: [],
} satisfies Record<keyof TooltipUi, readonly string[]>
