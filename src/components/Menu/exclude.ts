import { MenuGroup, MenuGroupLabel, MenuItemIndicator, MenuSeparator } from '@ui-sdk/vue/menu'
import { propsOf } from '@/composables/useUi'
import MenuItemElement from '@/components/Menu/MenuItemElement'
import type { MenuUi } from '@/components/Menu/types'
import Icon from '@/components/Icon/Icon.vue'
import Kbd from '@/components/Kbd/Kbd.vue'

export const menuUiExclude = {
  content: [],
  group: propsOf(MenuGroup),
  label: propsOf(MenuGroupLabel),
  separator: propsOf(MenuSeparator),
  item: propsOf(MenuItemElement),
  itemIcon: propsOf(Icon),
  itemLabel: [],
  itemDescription: [],
  itemShortcut: propsOf(Kbd),
  itemIndicator: propsOf(MenuItemIndicator),
  itemChevron: propsOf(Icon),
} satisfies Record<keyof MenuUi, readonly string[]>
