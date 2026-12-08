import type {
  NumberFormat,
  SliderController,
  SliderState as SdkSliderState,
  SliderThumbState as SdkSliderThumbState,
  SliderValueChangeDetails,
  SliderValueCommitDetails,
} from '@ui-sdk/core/slider'
import type { sliderOrientations, sliderSizes } from '@/components/Slider/constants'
import type { UiResolver } from '@/composables/useUi'

export type SliderSize = (typeof sliderSizes)[number]

export type SliderOrientation = (typeof sliderOrientations)[number]

export type SliderChangeDetails = Pick<
  SliderValueChangeDetails,
  'reason' | 'event' | 'source' | 'thumb' | 'cancel' | 'canceled'
>

export type SliderCommitDetails = Pick<
  SliderValueCommitDetails,
  'reason' | 'event' | 'source' | 'thumb'
>

export type SliderState = Pick<
  SdkSliderState,
  'value' | 'disabled' | 'readOnly' | 'required' | 'dragging' | 'orientation'
>

export type SliderThumbState = Pick<
  SdkSliderThumbState,
  | 'disabled'
  | 'readOnly'
  | 'required'
  | 'dragging'
  | 'orientation'
  | 'index'
  | 'thumbValue'
  | 'percent'
>

export interface SliderUi {
  root?: UiResolver
  control?: UiResolver<SliderState>
  track?: UiResolver<SliderState>
  indicator?: UiResolver<SliderState>
  thumb?: UiResolver<SliderThumbState>
}

export interface SliderProps<V extends number | number[] = number | number[]> {
  modelValue?: V
  defaultValue?: V
  min?: number
  max?: number
  step?: number
  largeStep?: number
  minStepsBetweenThumbs?: number
  orientation?: SliderOrientation
  inverted?: boolean
  format?: NumberFormat
  locale?: string
  thumbLabels?: string[]
  color?: string
  size?: SliderSize
  disabled?: boolean
  readOnly?: boolean
  required?: boolean
  name?: string
  form?: string
  ui?: SliderUi
}

export interface SliderEmits<V extends number | number[] = number | number[]> {
  'update:modelValue': [value: V]
  valueChange: [value: V, details: SliderChangeDetails]
  valueCommit: [value: V, details: SliderCommitDetails]
}

export interface SliderSlots {
  thumb?(props: SliderThumbState): unknown
}

export type SliderExpose<V extends number | number[] = number | number[]> = Pick<
  SliderController<V>,
  'getValue' | 'setValue' | 'focus'
>
