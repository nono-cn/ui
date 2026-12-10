import {
  PasswordInputControl,
  PasswordInput as PasswordInputRoot,
  PasswordInputToggle,
} from '@ui-sdk/vue/password-input'
import { propsOf } from '@/composables/useUi'
import type { PasswordUi } from '@/components/Password/types'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const passwordUiExclude = {
  root: propsOf(PasswordInputRoot),
  input: propsOf(PasswordInputControl),
  leadingIcon: propsOfIcon,
  toggle: propsOf(PasswordInputToggle),
  toggleIcon: propsOfIcon,
} satisfies Record<keyof PasswordUi, readonly string[]>
