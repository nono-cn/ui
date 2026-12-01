import type { ChangeDetails, PortalProps } from '@ui-sdk/core'
import type {
  DialogController,
  DialogDismissAttemptDetails,
  DialogFinalFocus,
  DialogInitialFocus,
  DialogOpenChangeReason,
  DialogPayloadChangeReason,
} from '@ui-sdk/core/dialog'
import type { dialogPresentations } from '@/components/Dialog/constants'
import type { ButtonProps } from '@/components/Button/types'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type DialogPresentation = (typeof dialogPresentations)[number]

export type DialogOpenChangeDetails = ChangeDetails<DialogOpenChangeReason> & {
  returnValue?: string
}

export type DialogPayloadChangeDetails = ChangeDetails<DialogPayloadChangeReason>

export type { DialogDismissAttemptDetails }

export type DialogCloseButtonProps = Omit<ButtonProps, 'onClick'>

export type DialogPersistentElements = (string | Element)[] | (() => Element[])

export interface DialogTriggerContext {
  open: boolean
  disabled: boolean
  shortcut: string
}

export interface DialogBackdropContext {
  open: boolean
  nested: boolean
  nestedOpen: boolean
}

export interface DialogContext extends DialogBackdropContext {
  stack: number
  payload: unknown
  pending: boolean
  presentation: 'dialog' | 'sheet'
  close: (value?: string) => void
}

export interface DialogUi {
  backdrop?: UiResolver<DialogBackdropContext>
  content?: UiResolver<DialogContext>
  header?: UiResolver<DialogContext>
  media?: UiResolver<DialogContext>
  icon?: UiResolver<DialogContext>
  label?: UiResolver<DialogContext>
  description?: UiResolver<DialogContext>
  body?: UiResolver<DialogContext>
  footer?: UiResolver<DialogContext>
}

export interface DialogProps {
  label?: string
  description?: string
  icon?: IconName
  closeButton?: DialogCloseButtonProps
  presentation?: DialogPresentation
  fullscreen?: boolean
  open?: boolean
  defaultOpen?: boolean
  dismissible?: boolean
  pending?: boolean
  modal?: boolean | 'trap-focus'
  closeOnOutsidePress?: boolean
  disabled?: boolean
  shortcut?: string
  container?: PortalProps['container']
  initialFocus?: DialogInitialFocus
  finalFocus?: DialogFinalFocus
  keepMounted?: boolean
  persistentElements?: DialogPersistentElements
  ui?: DialogUi
}

export interface DialogEmits {
  'update:open': [open: boolean]
  openChange: [open: boolean, details: DialogOpenChangeDetails]
  openChangeComplete: [open: boolean]
  payloadChange: [payload: unknown, details: DialogPayloadChangeDetails]
  dismissAttempt: [details: DialogDismissAttemptDetails]
}

export interface DialogSlots {
  default?(props: DialogTriggerContext): unknown
  icon?(props: DialogContext): unknown
  label?(props: DialogContext): unknown
  description?(props: DialogContext): unknown
  close?(props: DialogContext): unknown
  content?(props: DialogContext): unknown
  footer?(props: DialogContext): unknown
}

export type DialogExpose = Pick<
  DialogController<unknown, string>,
  'open' | 'setOpen' | 'close' | 'toggle' | 'isOpen' | 'focus' | 'getPayload'
>
