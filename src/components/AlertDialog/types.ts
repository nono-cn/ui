import type { ActionDetails, ChangeDetails, ChangeSource, PortalProps } from '@ui-sdk/core'
import type { AlertDialogOpenChangeReason } from '@ui-sdk/core/alert-dialog'
import type {
  DialogDismissAttemptDetails,
  DialogFinalFocus,
  DialogInitialFocus,
  DialogOpenChangeReason,
  DialogPayloadChangeReason,
} from '@ui-sdk/core/dialog'
import type { ButtonProps } from '@/components/Button/types'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type { AlertDialogOpenChangeReason }
export type AlertDialogInitialFocus = Exclude<DialogInitialFocus, 'none'>
export type AlertDialogFinalFocus = DialogFinalFocus

export type AlertDialogOpenChangeDetails = ChangeDetails<AlertDialogOpenChangeReason> & {
  returnValue?: string
}

export type AlertDialogDismissAttemptDetails = DialogDismissAttemptDetails

export type AlertDialogConfirmDetails = ActionDetails

export type AlertDialogConfirm = (
  event: Event | undefined,
  details: AlertDialogConfirmDetails,
) => unknown

export interface AlertDialogTriggerContext {
  open: boolean
  disabled: boolean
  shortcut: string
}

export interface AlertDialogBackdropContext {
  open: boolean
  nested: boolean
  nestedOpen: boolean
}

export interface AlertDialogContext extends AlertDialogBackdropContext {
  pending: boolean
  close: (value?: string) => void
}

export interface AlertDialogUi {
  backdrop?: UiResolver<AlertDialogBackdropContext>
  content?: UiResolver<AlertDialogContext>
  header?: UiResolver<AlertDialogContext>
  media?: UiResolver<AlertDialogContext>
  icon?: UiResolver<AlertDialogContext>
  label?: UiResolver<AlertDialogContext>
  description?: UiResolver<AlertDialogContext>
  body?: UiResolver<AlertDialogContext>
  footer?: UiResolver<AlertDialogContext>
  loadingIcon?: UiResolver<AlertDialogContext>
}

export interface AlertDialogProps {
  label?: string
  description?: string
  icon?: IconName
  confirmButton?: ButtonProps
  cancelButton?: ButtonProps | false
  onConfirm?: AlertDialogConfirm
  loadingIcon?: IconName
  open?: boolean
  defaultOpen?: boolean
  dismissible?: boolean
  disabled?: boolean
  shortcut?: string
  container?: PortalProps['container']
  initialFocus?: AlertDialogInitialFocus
  finalFocus?: AlertDialogFinalFocus
  keepMounted?: boolean
  inline?: boolean
  pendingAnnouncement?: string
  ui?: AlertDialogUi
}

export interface AlertDialogEmits {
  'update:open': [open: boolean]
  openChange: [open: boolean, details: AlertDialogOpenChangeDetails]
  openChangeComplete: [open: boolean]
  dismissAttempt: [details: AlertDialogDismissAttemptDetails]
}

export interface AlertDialogSlots {
  default?(props: AlertDialogTriggerContext): unknown
  icon?(props: AlertDialogContext): unknown
  label?(props: AlertDialogContext): unknown
  description?(props: AlertDialogContext): unknown
  content?(props: AlertDialogContext): unknown
  cancel?(props: AlertDialogContext): unknown
  confirm?(props: AlertDialogContext): unknown
}

export interface AlertDialogChangeOptions {
  reason?: AlertDialogOpenChangeReason
  event?: Event
}

export interface AlertDialogOpenOptions {
  reason?: DialogPayloadChangeReason
  event?: Event
  signal?: AbortSignal
}

export interface AlertDialogCloseOptions extends AlertDialogChangeOptions {
  returnValue?: string
}

export interface AlertDialogResult {
  reason: AlertDialogOpenChangeReason | 'unmount'
  source: ChangeSource
  returnValue?: string
}

export interface AlertDialogExpose {
  open: (options?: AlertDialogOpenOptions) => Promise<AlertDialogResult>
  setOpen: (open: boolean, options?: AlertDialogChangeOptions) => boolean
  close: (options?: AlertDialogCloseOptions) => boolean
  toggle: (options?: AlertDialogChangeOptions) => boolean
  isOpen: () => boolean
  focus: () => void
}

export type AlertDialogRootOpenChangeDetails = ChangeDetails<DialogOpenChangeReason> & {
  returnValue?: string
}
