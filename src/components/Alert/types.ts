import type { ChangeDetails } from '@ui-sdk/core'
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
  close?: UiResolver
}

export interface AlertProps {
  label?: string
  description?: string
  icon?: IconName
  variant?: AlertVariant
  color?: string
  closable?: boolean
  closeButton?: Omit<ButtonProps, 'onClick'>
  defaultOpen?: boolean
  finalFocus?: AlertFinalFocus
  ui?: AlertUi
}

export type AlertOpenChangeDetails = ChangeDetails<AlertOpenChangeReason>

export interface AlertEmits {
  openChange: [open: boolean, details: AlertOpenChangeDetails]
}

export type AlertExpose = AlertController

export interface AlertSlots {
  icon?(): unknown
  label?(): unknown
  description?(): unknown
  close?(): unknown
}
