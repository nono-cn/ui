import type { ChangeDetails } from '@ui-sdk/core'
import type { StepperController, StepperValueChangeReason } from '@/components/Stepper/anatomy'
import type {
  stepperOrientations,
  stepperSizes,
  stepperStepStates,
} from '@/components/Stepper/constants'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type { StepperValueChangeReason }

export type StepperOrientation = (typeof stepperOrientations)[number]

export type StepperSize = (typeof stepperSizes)[number]

export type StepperStepState = (typeof stepperStepStates)[number]

export type StepperValueChangeDetails = ChangeDetails<StepperValueChangeReason>

export interface StepperItem {
  value: string
  label?: string
  description?: string
  icon?: IconName
  disabled?: boolean
}

export interface StepperItemContext {
  item: StepperItem
  index: number
  state: StepperStepState
  disabled: boolean
  next: () => boolean
  prev: () => boolean
  hasNext: boolean
  hasPrev: boolean
}

export interface StepperUi {
  root?: UiResolver
  list?: UiResolver
  item?: UiResolver<StepperItemContext>
  trigger?: UiResolver<StepperItemContext>
  indicator?: UiResolver<StepperItemContext>
  icon?: UiResolver<StepperItemContext>
  label?: UiResolver<StepperItemContext>
  description?: UiResolver<StepperItemContext>
  separator?: UiResolver<StepperItemContext>
  panel?: UiResolver<StepperItemContext>
}

export interface StepperProps {
  items?: StepperItem[]
  modelValue?: string
  defaultValue?: string
  orientation?: StepperOrientation
  linear?: boolean
  keepMounted?: boolean
  color?: string
  size?: StepperSize
  ui?: StepperUi
}

export interface StepperEmits {
  'update:modelValue': [value: string]
  valueChange: [value: string, details: StepperValueChangeDetails]
}

export interface StepperSlots {
  indicator?(props: StepperItemContext): unknown
  label?(props: StepperItemContext): unknown
  description?(props: StepperItemContext): unknown
  panel?(props: StepperItemContext): unknown
}

export type StepperExpose = Pick<
  StepperController,
  'getValue' | 'setValue' | 'next' | 'prev' | 'hasNext' | 'hasPrev' | 'focus'
>
