import type { ActionDetails, ChangeDetails, PortalProps } from '@ui-sdk/core'
import type { AlertDialogController, AlertDialogOpenChangeReason } from '@ui-sdk/core/alert-dialog'
import type {
  DialogDismissAttemptDetails,
  DialogFinalFocus,
  DialogInitialFocus,
  DialogOpenChangeReason,
} from '@ui-sdk/core/dialog'
import type { ButtonProps } from '@/components/Button/types'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type AlertDialogOpenChangeDetails = ChangeDetails<AlertDialogOpenChangeReason> & {
  returnValue?: string
}

export type AlertDialogDismissAttemptDetails = DialogDismissAttemptDetails

export type AlertDialogAction = (event: Event | undefined, details: ActionDetails) => unknown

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
}

export interface AlertDialogProps {
  label?: string
  description?: string
  icon?: IconName
  confirmButton?: ButtonProps
  cancelButton?: ButtonProps | false
  onAction?: AlertDialogAction
  open?: boolean
  defaultOpen?: boolean
  dismissible?: boolean
  disabled?: boolean
  shortcut?: string
  container?: PortalProps['container']
  initialFocus?: DialogInitialFocus
  finalFocus?: DialogFinalFocus
  keepMounted?: boolean
  pendingAnnouncement?: string
  ui?: AlertDialogUi
}

export interface AlertDialogEmits {
  'update:open': [open: boolean]
  openChange: [open: boolean, details: AlertDialogOpenChangeDetails]
  openChangeComplete: [open: boolean]
  dismissAttempt: [details: AlertDialogDismissAttemptDetails]
  confirm: []
  cancel: []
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

export type AlertDialogExpose = Pick<
  AlertDialogController<unknown, string>,
  'open' | 'setOpen' | 'close' | 'toggle' | 'isOpen' | 'focus'
>

export type AlertDialogRootOpenChangeDetails = ChangeDetails<DialogOpenChangeReason> & {
  returnValue?: string
}
