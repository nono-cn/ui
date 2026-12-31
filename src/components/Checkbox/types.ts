import type { ChangeDetails } from '@ui-sdk/core'
import type { CheckboxCheckedChangeReason, CheckedState } from '@ui-sdk/core/checkbox'
import type { UiResolver } from '@/composables/useUi'

export type { CheckboxCheckedChangeReason, CheckedState }

export type CheckboxChangeDetails = ChangeDetails<CheckboxCheckedChangeReason>

export interface CheckboxIndicatorState {
  checked: boolean
  indeterminate: boolean
}

export interface CheckboxUi {
  root?: UiResolver
  control?: UiResolver
  indicator?: UiResolver<CheckboxIndicatorState>
  icon?: UiResolver<CheckboxIndicatorState>
}

export interface CheckboxProps {
  modelValue?: CheckedState
  defaultValue?: CheckedState
  color?: string
  ui?: CheckboxUi
}

export interface CheckboxEmits {
  'update:modelValue': [value: CheckedState]
  checkedChange: [checked: CheckedState, details: CheckboxChangeDetails]
}
