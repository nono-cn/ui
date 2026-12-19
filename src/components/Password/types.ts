import type { InputSize, InputVariant } from '@/components/Input/types'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type PasswordAutoComplete = 'current-password' | 'new-password' | 'off' | (string & {})

export interface PasswordUi {
  root?: UiResolver
  input?: UiResolver
  icon?: UiResolver
  trailingIcon?: UiResolver
  toggle?: UiResolver
  toggleIcon?: UiResolver
}

export interface PasswordProps {
  modelValue?: string
  defaultValue?: string
  visible?: boolean
  mask?: boolean
  autoComplete?: PasswordAutoComplete
  name?: string
  variant?: InputVariant
  color?: string
  size?: InputSize
  icon?: IconName
  trailingIcon?: IconName
  highlight?: boolean
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  ui?: PasswordUi
}

export interface PasswordEmits {
  'update:modelValue': [value: string]
  'update:visible': [visible: boolean]
}

export interface PasswordSlots {
  leading?(): unknown
  trailing?(): unknown
  iconToggle?(props: { visible: boolean }): unknown
}
