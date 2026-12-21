import { AlertDialogDescription, AlertDialogTitle } from '@ui-sdk/vue/alert-dialog'
import { propsOf } from '@/composables/useUi'
import type { AlertDialogUi } from '@/components/AlertDialog/types'
import Icon from '@/components/Icon/Icon.vue'

export const alertDialogUiExclude = {
  backdrop: [],
  content: [],
  header: [],
  media: [],
  icon: propsOf(Icon),
  label: propsOf(AlertDialogTitle),
  description: propsOf(AlertDialogDescription),
  body: [],
  footer: [],
  loadingIcon: propsOf(Icon),
} satisfies Record<keyof AlertDialogUi, readonly string[]>
