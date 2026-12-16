import { Radio, RadioGroup as RadioGroupRoot, RadioIndicator } from '@ui-sdk/vue/radio'
import { propsOf } from '@/composables/useUi'
import type { RadioGroupUi } from '@/components/RadioGroup/types'
import Icon from '@/components/Icon/Icon.vue'

export const radioGroupRootAttrsExclude: readonly string[] = ['role']

export const radioGroupRadioAttrsExclude: readonly string[] = [
  'type',
  'role',
  'tabindex',
  'aria-checked',
]

export const radioGroupUiExclude = {
  root: propsOf(RadioGroupRoot),
  item: [],
  container: [],
  radio: propsOf(Radio),
  indicator: propsOf(RadioIndicator),
  icon: propsOf(Icon),
  content: [],
  label: [],
  description: [],
} satisfies Record<keyof RadioGroupUi, readonly string[]>
