import { propsOf } from '@/composables/useUi'
import type { ButtonGroupUi } from '@/components/ButtonGroup/types'
import { ButtonGroupRoot } from '@/components/ButtonGroup/anatomy'

export const buttonGroupAttrsExclude: readonly string[] = ['role', 'data-orientation']

export const buttonGroupUiExclude = {
  root: propsOf(ButtonGroupRoot),
} satisfies Record<keyof ButtonGroupUi, readonly string[]>
