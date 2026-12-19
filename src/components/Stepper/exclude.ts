import {
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperPanel,
  Stepper as StepperRoot,
  StepperSeparator,
  StepperTrigger,
} from '@ui-sdk/vue/stepper'
import { propsOf } from '@/composables/useUi'
import type { StepperUi } from '@/components/Stepper/types'
import Icon from '@/components/Icon/Icon.vue'

export const stepperUiExclude = {
  root: propsOf(StepperRoot),
  list: propsOf(StepperList),
  item: propsOf(StepperItem),
  trigger: propsOf(StepperTrigger),
  indicator: propsOf(StepperIndicator),
  icon: propsOf(Icon),
  label: ['id'],
  description: ['id'],
  separator: propsOf(StepperSeparator),
  panel: propsOf(StepperPanel),
  footer: [],
} satisfies Record<keyof StepperUi, readonly string[]>
