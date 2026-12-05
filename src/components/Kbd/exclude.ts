import { propsOf } from '@/composables/useUi'
import type { KbdUi } from '@/components/Kbd/types'
import { KbdRoot } from '@/components/Kbd/anatomy'

export const kbdUiExclude = {
  root: propsOf(KbdRoot),
} satisfies Record<keyof KbdUi, readonly string[]>
