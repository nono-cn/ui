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
import Icon from '@/components/Icon/Icon.vue'

export const emptyUiExclude = {
  root: propsOf(EmptyRoot),
  header: propsOf(EmptyHeader),
  media: propsOf(EmptyMedia),
  icon: propsOf(Icon),
  label: propsOf(EmptyTitle),
  description: propsOf(EmptyDescription),
  content: propsOf(EmptyContent),
} satisfies Record<keyof EmptyUi, readonly string[]>
