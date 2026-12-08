import type { ChangeDetails } from '@ui-sdk/core'
import type {
  SegmentedControlController,
  SegmentedControlValueChangeReason,
} from '@ui-sdk/core/segmented-control'
import type {
  segmentedControlOrientations,
  segmentedControlSizes,
  segmentedControlVariantNames,
} from '@/components/SegmentedControl/constants'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type { SegmentedControlValueChangeReason } from '@ui-sdk/core/segmented-control'

export type SegmentedControlOrientation = (typeof segmentedControlOrientations)[number]

export type SegmentedControlSize = (typeof segmentedControlSizes)[number]

export type SegmentedControlVariant = (typeof segmentedControlVariantNames)[number]

export type SegmentedControlValueChangeDetails = ChangeDetails<SegmentedControlValueChangeReason>

export interface SegmentedControlItem {
  value: string
  label?: string
  icon?: IconName
  disabled?: boolean
}

export interface SegmentedControlItemState {
  item: SegmentedControlItem
  index: number
  checked: boolean
  disabled: boolean
}

export interface SegmentedControlUi {
  root?: UiResolver
  indicator?: UiResolver
  item?: UiResolver<SegmentedControlItemState>
  itemLeading?: UiResolver<SegmentedControlItemState>
  itemLeadingIcon?: UiResolver<SegmentedControlItemState>
  itemLabel?: UiResolver<SegmentedControlItemState>
  itemTrailing?: UiResolver<SegmentedControlItemState>
}

export interface SegmentedControlProps {
  items?: SegmentedControlItem[]
  modelValue?: string | null
  defaultValue?: string | null
  orientation?: SegmentedControlOrientation
  loop?: boolean
  variant?: SegmentedControlVariant
  color?: string
  size?: SegmentedControlSize
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  name?: string
  form?: string
  ui?: SegmentedControlUi
}

export interface SegmentedControlEmits {
  'update:modelValue': [value: string | null]
  valueChange: [value: string | null, details: SegmentedControlValueChangeDetails]
}

export interface SegmentedControlSlots {
  item?(props: SegmentedControlItemState): unknown
  'item-leading'?(props: SegmentedControlItemState): unknown
  'item-label'?(props: SegmentedControlItemState): unknown
  'item-trailing'?(props: SegmentedControlItemState): unknown
}

export type SegmentedControlExpose = Pick<
  SegmentedControlController,
  'getValue' | 'setValue' | 'focus'
>
