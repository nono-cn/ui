import type { KbdUi } from '@/components/Kbd/types'

export const kbdUiExclude = {
  root: [],
} satisfies Record<keyof KbdUi, readonly string[]>
