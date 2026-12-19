import type { ChangeDetails } from '@ui-sdk/core'
import type { StepperController, StepperValueChangeReason } from '@ui-sdk/core/stepper'
import type { ButtonProps } from '@/components/Button/types'
import type {
  stepperOrientations,
  stepperSizes,
  stepperStatuses,
} from '@/components/Stepper/constants'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type { StepperValueChangeReason }

export type StepperOrientation = (typeof stepperOrientations)[number]

export type StepperSize = (typeof stepperSizes)[number]

export type StepperStatus = (typeof stepperStatuses)[number]

export type StepperValueChangeDetails = ChangeDetails<StepperValueChangeReason>

export interface StepperItem {
  value: string
  label?: string
  description?: string
  icon?: IconName
  disabled?: boolean
  completed?: boolean
}

export interface StepperItemContext {
  item: StepperItem
  index: number
  status: StepperStatus
  disabled: boolean
  next: () => boolean
  previous: () => boolean
  hasNext: boolean
  hasPrevious: boolean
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
  footer?: UiResolver
}

export interface StepperProps {
  items?: StepperItem[]
  modelValue?: string | null
  defaultValue?: string | null
  orientation?: StepperOrientation
  linear?: boolean
  loop?: boolean
  keepMounted?: boolean
  previousButton?: boolean | ButtonProps
  nextButton?: boolean | ButtonProps
  color?: string
  size?: StepperSize
  ui?: StepperUi
}

export interface StepperEmits {
  'update:modelValue': [value: string | null]
  valueChange: [value: string | null, details: StepperValueChangeDetails]
}

export interface StepperSlots {
  indicator?(props: StepperItemContext): unknown
  label?(props: StepperItemContext): unknown
  description?(props: StepperItemContext): unknown
  panel?(props: StepperItemContext): unknown
}

export type StepperExpose = Pick<
  StepperController,
  'getValue' | 'setValue' | 'next' | 'previous' | 'focus'
> & {
  hasNext: () => boolean
  hasPrevious: () => boolean
}
