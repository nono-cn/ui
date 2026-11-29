import type { CardUi } from '@/components/Card/types'

export const cardUiExclude = {
  root: [],
  header: [],
  label: [],
  description: [],
  actions: [],
  body: [],
  footer: [],
} satisfies Record<keyof CardUi, readonly string[]>
