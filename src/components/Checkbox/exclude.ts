import { Checkbox as CheckboxRoot, CheckboxIndicator } from '@ui-sdk/vue/checkbox'
import { propsOf } from '@/composables/useUi'
import type { CheckboxUi } from '@/components/Checkbox/types'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const checkboxUiExclude = {
  root: propsOf(CheckboxRoot),
  indicator: propsOf(CheckboxIndicator),
  icon: propsOfIcon,
} satisfies Record<keyof CheckboxUi, readonly string[]>
