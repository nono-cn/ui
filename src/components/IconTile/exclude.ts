import { propsOf } from '@/composables/useUi'
import type { IconTileUi } from '@/components/IconTile/types'
import { IconTileRoot } from '@/components/IconTile/anatomy'
import Icon from '@/components/Icon/Icon.vue'

export const iconTileUiExclude = {
  root: propsOf(IconTileRoot),
  icon: propsOf(Icon),
} satisfies Record<keyof IconTileUi, readonly string[]>
