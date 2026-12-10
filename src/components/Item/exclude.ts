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
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const itemUiExclude = {
  root: propsOf(ItemRoot),
  media: propsOf(ItemMedia),
  icon: propsOfIcon,
  content: propsOf(ItemContent),
  label: propsOf(ItemTitle),
  description: propsOf(ItemDescription),
  actions: propsOf(ItemActions),
} satisfies Record<keyof ItemUi, readonly string[]>
