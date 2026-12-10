import { propsOf } from '@/composables/useUi'
import type { EmptyUi } from '@/components/Empty/types'
import {
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyRoot,
  EmptyTitle,
} from '@/components/Empty/anatomy'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const emptyUiExclude = {
  root: propsOf(EmptyRoot),
  header: propsOf(EmptyHeader),
  media: propsOf(EmptyMedia),
  icon: propsOfIcon,
  label: propsOf(EmptyTitle),
  description: propsOf(EmptyDescription),
  content: propsOf(EmptyContent),
} satisfies Record<keyof EmptyUi, readonly string[]>
