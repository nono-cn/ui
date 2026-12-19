import type {
  AlertController,
  AlertFinalFocus,
  AlertOpenChangeReason,
} from '@/components/Alert/anatomy'
import type { alertVariantNames } from '@/components/Alert/constants'
import type { ButtonProps } from '@/components/Button/types'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type { AlertFinalFocus, AlertOpenChangeReason }

export type AlertVariant = (typeof alertVariantNames)[number]

export interface AlertUi {
  root?: UiResolver
  leading?: UiResolver
  icon?: UiResolver
  label?: UiResolver
  description?: UiResolver
  action?: UiResolver
}

export interface AlertProps {
  open?: boolean
  label?: string
  description?: string
  icon?: IconName
  variant?: AlertVariant
  color?: string
  closable?: boolean
  closeButton?: ButtonProps
  finalFocus?: AlertFinalFocus
  ui?: AlertUi
}

export interface AlertCloseDetails {
  reason: AlertOpenChangeReason
  event?: Event
}

export interface AlertEmits {
  'update:open': [open: boolean]
  close: [details: AlertCloseDetails]
}

export type AlertExpose = Pick<AlertController, 'open' | 'close' | 'setOpen' | 'isOpen'>

export interface AlertSlots {
  icon?(): unknown
  label?(): unknown
  description?(): unknown
  close?(props: { close: () => void }): unknown
}
