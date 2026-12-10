import { Tabs as TabsRoot, TabsIndicator, TabsList, TabsPanel, TabsTab } from '@ui-sdk/vue/tabs'
import { propsOf } from '@/composables/useUi'
import type { TabsUi } from '@/components/Tabs/types'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const tabsUiExclude = {
  root: propsOf(TabsRoot),
  list: propsOf(TabsList),
  indicator: propsOf(TabsIndicator),
  tab: propsOf(TabsTab),
  leadingIcon: propsOfIcon,
  label: [],
  trailingIcon: propsOfIcon,
  panel: propsOf(TabsPanel),
} satisfies Record<keyof TabsUi, readonly string[]>
