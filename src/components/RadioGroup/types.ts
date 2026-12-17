import type { ChangeDetails } from '@ui-sdk/core'
import type { RadioGroupController, RadioGroupValueChangeReason } from '@ui-sdk/core/radio'
import type {
  radioGroupIndicators,
  radioGroupOrientations,
  radioGroupSizes,
  radioGroupVariantNames,
} from '@/components/RadioGroup/constants'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type { RadioGroupValueChangeReason } from '@ui-sdk/core/radio'

export type RadioGroupOrientation = (typeof radioGroupOrientations)[number]

export type RadioGroupVariant = (typeof radioGroupVariantNames)[number]

export type RadioGroupIndicator = (typeof radioGroupIndicators)[number]

export type RadioGroupSize = (typeof radioGroupSizes)[number]

export type RadioGroupValueChangeDetails = ChangeDetails<RadioGroupValueChangeReason>

export interface RadioGroupItem {
  value: string
  label?: string
  description?: string
  icon?: IconName
  disabled?: boolean
}

export interface RadioGroupItemState {
  item: RadioGroupItem
  index: number
  checked: boolean
  disabled: boolean
}

export interface RadioGroupUi {
  root?: UiResolver
  item?: UiResolver<RadioGroupItemState>
  container?: UiResolver<RadioGroupItemState>
  radio?: UiResolver<RadioGroupItemState>
  indicator?: UiResolver<RadioGroupItemState>
  icon?: UiResolver<RadioGroupItemState>
  content?: UiResolver<RadioGroupItemState>
  label?: UiResolver<RadioGroupItemState>
  description?: UiResolver<RadioGroupItemState>
}

export interface RadioGroupProps {
  items?: RadioGroupItem[]
  modelValue?: string | null
  defaultValue?: string | null
  orientation?: RadioGroupOrientation
  loop?: boolean
  variant?: RadioGroupVariant
  indicator?: RadioGroupIndicator
  color?: string
  size?: RadioGroupSize
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  name?: string
  form?: string
  ui?: RadioGroupUi
}

export interface RadioGroupEmits {
  'update:modelValue': [value: string | null]
  valueChange: [value: string | null, details: RadioGroupValueChangeDetails]
}

export interface RadioGroupSlots {
  item?(props: RadioGroupItemState): unknown
  label?(props: RadioGroupItemState): unknown
  description?(props: RadioGroupItemState): unknown
}

export type RadioGroupExpose = Pick<RadioGroupController, 'getValue' | 'setValue' | 'focus'>
