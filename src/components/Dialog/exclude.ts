import { DialogDescription, DialogTitle } from '@ui-sdk/vue/dialog'
import { propsOf } from '@/composables/useUi'
import type { DialogUi } from '@/components/Dialog/types'
import Icon from '@/components/Icon/Icon.vue'

export const dialogUiExclude = {
  backdrop: [],
  content: [],
  header: [],
  media: [],
  icon: propsOf(Icon),
  label: propsOf(DialogTitle),
  description: propsOf(DialogDescription),
  body: [],
  footer: [],
} satisfies Record<keyof DialogUi, readonly string[]>
