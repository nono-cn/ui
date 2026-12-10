import { propsOf } from '@/composables/useUi'
import type { StepperUi } from '@/components/Stepper/types'
import {
  StepperDescription,
  StepperIndicator,
  StepperItemPart,
  StepperList,
  StepperPanel,
  StepperRoot,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from '@/components/Stepper/anatomy'
import Icon from '@/components/Icon/Icon.vue'

export const stepperUiExclude = {
  root: propsOf(StepperRoot),
  list: propsOf(StepperList),
  item: propsOf(StepperItemPart),
  trigger: [...propsOf(StepperTrigger), 'id'],
  indicator: propsOf(StepperIndicator),
  icon: propsOf(Icon),
  label: propsOf(StepperTitle),
  description: propsOf(StepperDescription),
  separator: propsOf(StepperSeparator),
  panel: [...propsOf(StepperPanel), 'ariaLabelledby'],
} satisfies Record<keyof StepperUi, readonly string[]>
