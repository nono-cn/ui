import { Switch as SwitchRoot, SwitchThumb } from '@ui-sdk/vue/switch'
import { propsOf } from '@/composables/useUi'
import type { SwitchUi } from '@/components/Switch/types'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const switchUiExclude = {
  root: [...propsOf(SwitchRoot), 'ariaBusy'],
  thumb: propsOf(SwitchThumb),
  icon: propsOfIcon,
} satisfies Record<keyof SwitchUi, readonly string[]>
