import { propsOf } from '@/composables/useUi'
import type { ItemUi } from '@/components/Item/types'
import {
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemRoot,
  ItemTitle,
} from '@/components/Item/anatomy'
import Icon from '@/components/Icon/Icon.vue'

export const itemUiExclude = {
  root: propsOf(ItemRoot),
  media: propsOf(ItemMedia),
  icon: propsOf(Icon),
  content: propsOf(ItemContent),
  label: propsOf(ItemTitle),
  description: propsOf(ItemDescription),
  actions: propsOf(ItemActions),
} satisfies Record<keyof ItemUi, readonly string[]>
