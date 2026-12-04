import type { AlertController, AlertFinalFocus } from '@/components/Alert/anatomy'
import type { alertVariantNames } from '@/components/Alert/constants'
import type { ButtonProps } from '@/components/Button/types'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type { AlertFinalFocus }

export type AlertVariant = (typeof alertVariantNames)[number]

export type AlertCloseButtonProps = Omit<ButtonProps, 'onClick'>

export interface AlertUi {
  root?: UiResolver
  leading?: UiResolver
  icon?: UiResolver
  label?: UiResolver
  description?: UiResolver
  action?: UiResolver
}

export interface AlertProps {
  label?: string
  description?: string
  icon?: IconName
  variant?: AlertVariant
  color?: string
  closable?: boolean
  closeButton?: AlertCloseButtonProps
  finalFocus?: AlertFinalFocus
  ui?: AlertUi
}

export interface AlertEmits {
  close: []
}

export type AlertExpose = Pick<AlertController, 'open' | 'close' | 'setOpen' | 'isOpen'>

export interface AlertSlots {
  icon?(): unknown
  label?(): unknown
  description?(): unknown
  close?(props: { close: () => void }): unknown
}
