import { AlertDialogDescription, AlertDialogTitle } from '@ui-sdk/vue/alert-dialog'
import { propsOf } from '@/composables/useUi'
import type { AlertDialogUi } from '@/components/AlertDialog/types'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const alertDialogUiExclude = {
  backdrop: [],
  content: [],
  header: [],
  media: [],
  icon: propsOfIcon,
  label: propsOf(AlertDialogTitle),
  description: propsOf(AlertDialogDescription),
  body: [],
  footer: [],
} satisfies Record<keyof AlertDialogUi, readonly string[]>
