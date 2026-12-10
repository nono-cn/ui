import { Button as ButtonRoot } from '@ui-sdk/vue/button'
import { propsOf } from '@/composables/useUi'
import type { ButtonUi } from '@/components/Button/types'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const buttonUiExclude = {
  root: propsOf(ButtonRoot),
  icon: propsOfIcon,
  label: [],
  trailingIcon: propsOfIcon,
  loadingIcon: propsOfIcon,
} satisfies Record<keyof ButtonUi, readonly string[]>
