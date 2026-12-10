import { DialogDescription, DialogTitle } from '@ui-sdk/vue/dialog'
import { propsOf } from '@/composables/useUi'
import type { DialogUi } from '@/components/Dialog/types'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const dialogUiExclude = {
  backdrop: [],
  content: [],
  header: [],
  media: [],
  icon: propsOfIcon,
  label: propsOf(DialogTitle),
  description: propsOf(DialogDescription),
  body: [],
  footer: [],
} satisfies Record<keyof DialogUi, readonly string[]>
