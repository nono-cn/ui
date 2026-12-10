import { propsOf } from '@/composables/useUi'
import type { IconTileUi } from '@/components/IconTile/types'
import { IconTileRoot } from '@/components/IconTile/anatomy'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const iconTileUiExclude = {
  root: propsOf(IconTileRoot),
  icon: propsOfIcon,
} satisfies Record<keyof IconTileUi, readonly string[]>
