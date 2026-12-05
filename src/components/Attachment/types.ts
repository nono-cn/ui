import type { AttachmentController } from '@/components/Attachment/anatomy'
import type {
  attachmentOrientations,
  attachmentSizes,
  attachmentStatuses,
  attachmentVariantNames,
} from '@/components/Attachment/constants'
import type { ButtonProps } from '@/components/Button/types'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type AttachmentSize = (typeof attachmentSizes)[number]

export type AttachmentVariant = (typeof attachmentVariantNames)[number]

export type AttachmentOrientation = (typeof attachmentOrientations)[number]

export type AttachmentStatus = (typeof attachmentStatuses)[number]

export type AttachmentCloseButtonProps = Omit<ButtonProps, 'onClick'>

export interface AttachmentUi {
  root?: UiResolver
  media?: UiResolver
  image?: UiResolver
  icon?: UiResolver
  status?: UiResolver
  loadingIcon?: UiResolver
  errorIcon?: UiResolver
  body?: UiResolver
  label?: UiResolver
  description?: UiResolver
  actions?: UiResolver
}

export interface AttachmentProps {
  label?: string
  description?: string
  image?: string
  icon?: IconName
  status?: AttachmentStatus
  variant?: AttachmentVariant
  size?: AttachmentSize
  orientation?: AttachmentOrientation
  closable?: boolean
  closeButton?: AttachmentCloseButtonProps
  loadingIcon?: IconName
  errorIcon?: IconName
  ui?: AttachmentUi
}

export interface AttachmentEmits {
  close: []
}

export type AttachmentExpose = Pick<AttachmentController, 'close'>

export interface AttachmentSlots {
  media?(): unknown
  status?(props: { status: Exclude<AttachmentStatus, 'idle'> }): unknown
  label?(): unknown
  description?(): unknown
  content?(): unknown
  actions?(): unknown
  close?(props: { close: () => void }): unknown
}
