import { InputClear, InputGroup, Input as InputRoot } from '@ui-sdk/vue/input'
import { propsOf } from '@/composables/useUi'
import type { InputUi } from '@/components/Input/types'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const inputUiExclude = {
  root: propsOf(InputGroup),
  input: propsOf(InputRoot),
  leadingIcon: propsOfIcon,
  trailingIcon: propsOfIcon,
  clear: propsOf(InputClear),
  clearIcon: propsOfIcon,
} satisfies Record<keyof InputUi, readonly string[]>
