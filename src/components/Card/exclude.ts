import { propsOf } from '@/composables/useUi'
import type { CardUi } from '@/components/Card/types'
import {
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardRoot,
  CardTitle,
} from '@/components/Card/anatomy'

export const cardUiExclude = {
  root: propsOf(CardRoot),
  header: propsOf(CardHeader),
  label: propsOf(CardTitle),
  description: propsOf(CardDescription),
  actions: propsOf(CardAction),
  body: propsOf(CardContent),
  footer: propsOf(CardFooter),
} satisfies Record<keyof CardUi, readonly string[]>
