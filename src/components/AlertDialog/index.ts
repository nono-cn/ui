export { default as AlertDialog } from '@/components/AlertDialog/AlertDialog.vue'
export { alertDialogDefaults } from '@/components/AlertDialog/constants'
export { alertDialogUiExclude } from '@/components/AlertDialog/exclude'
export type {
  AlertDialogAction,
  AlertDialogBackdropContext,
  AlertDialogContext,
  AlertDialogDismissAttemptDetails,
  AlertDialogEmits,
  AlertDialogExpose,
  AlertDialogOpenChangeDetails,
  AlertDialogProps,
  AlertDialogSlots,
  AlertDialogTriggerContext,
  AlertDialogUi,
} from '@/components/AlertDialog/types'
export {
  alertDialogBackdropVariants,
  alertDialogBodyVariants,
  alertDialogContentVariants,
  alertDialogDescriptionVariants,
  alertDialogFooterVariants,
  alertDialogHeaderVariants,
  alertDialogLabelVariants,
  alertDialogMediaVariants,
} from '@/components/AlertDialog/variants'
export type { AlertDialogOpenChangeReason } from '@ui-sdk/core/alert-dialog'
export type {
  DialogFinalFocus as AlertDialogFinalFocus,
  DialogInitialFocus as AlertDialogInitialFocus,
} from '@ui-sdk/core/dialog'
