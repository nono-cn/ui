import type { buttonSizes, buttonVariantNames } from '@/components/Button/constants'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type ButtonSize = (typeof buttonSizes)[number]

export type ButtonVariant = (typeof buttonVariantNames)[number]

export interface ButtonUi {
  root?: UiResolver
  leading?: UiResolver
  icon?: UiResolver
  label?: UiResolver
  trailing?: UiResolver
  trailingIcon?: UiResolver
  loadingIcon?: UiResolver
}

export interface ButtonProps {
  label?: string
  variant?: ButtonVariant
  color?: string
  size?: ButtonSize
  icon?: IconName
  trailingIcon?: IconName
  block?: boolean
  square?: boolean
  disabled?: boolean
  focusableWhenDisabled?: boolean
  type?: 'button' | 'submit' | 'reset'
  pending?: boolean
  pendingAnnouncement?: string
  ui?: ButtonUi
}

export interface ButtonSlots {
  default?(): unknown
  leading?(): unknown
  loading?(): unknown
  trailing?(): unknown
}
