export { default as Dialog } from '@/components/Dialog/Dialog.vue'
export { dialogDefaults, dialogPresentations } from '@/components/Dialog/constants'
export { dialogUiExclude } from '@/components/Dialog/exclude'
export type {
  DialogBackdropContext,
  DialogCloseButtonProps,
  DialogContext,
  DialogDismissAttemptDetails,
  DialogEmits,
  DialogExpose,
  DialogOpenChangeDetails,
  DialogPayloadChangeDetails,
  DialogPersistentElements,
  DialogPresentation,
  DialogProps,
  DialogSlots,
  DialogTriggerContext,
  DialogUi,
} from '@/components/Dialog/types'
export {
  dialogBackdropVariants,
  dialogBodyVariants,
  dialogCloseButtonVariants,
  dialogContentVariants,
  dialogDescriptionVariants,
  dialogFooterVariants,
  dialogHeaderVariants,
  dialogLabelVariants,
  dialogMediaVariants,
} from '@/components/Dialog/variants'
export type {
  DialogFinalFocus,
  DialogInitialFocus,
  DialogOpenChangeReason,
} from '@ui-sdk/core/dialog'
