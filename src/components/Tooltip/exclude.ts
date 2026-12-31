import { TooltipArrow } from '@ui-sdk/vue/tooltip'
import { propsOf } from '@/composables/useUi'
import type { TooltipUi } from '@/components/Tooltip/types'
import Kbd from '@/components/Kbd/Kbd.vue'

export const tooltipUiExclude = {
  content: ['id', 'role'],
  shortcut: propsOf(Kbd),
  arrow: propsOf(TooltipArrow),
} satisfies Record<keyof TooltipUi, readonly string[]>
