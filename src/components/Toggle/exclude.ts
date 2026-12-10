import { Toggle as ToggleRoot } from '@ui-sdk/vue/toggle'
import { propsOf } from '@/composables/useUi'
import type { ToggleUi } from '@/components/Toggle/types'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const toggleUiExclude = {
  root: propsOf(ToggleRoot),
  leadingIcon: propsOfIcon,
  label: [],
  trailingIcon: propsOfIcon,
} satisfies Record<keyof ToggleUi, readonly string[]>
