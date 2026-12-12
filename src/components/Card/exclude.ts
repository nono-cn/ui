import { propsOf } from '@/composables/useUi'
import type { CardUi } from '@/components/Card/types'
import {
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
  CardRoot,
  CardTitle,
} from '@/components/Card/anatomy'

export const cardUiExclude = {
  root: propsOf(CardRoot),
  media: propsOf(CardMedia),
  header: propsOf(CardHeader),
  label: propsOf(CardTitle),
  description: propsOf(CardDescription),
  content: propsOf(CardContent),
  footer: propsOf(CardFooter),
} satisfies Record<keyof CardUi, readonly string[]>
