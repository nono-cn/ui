import { propsOf } from '@/composables/useUi'
import { MarkerIcon, MarkerLabel, MarkerRoot } from '@/components/Marker/anatomy'
import type { MarkerUi } from '@/components/Marker/types'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const markerUiExclude = {
  root: propsOf(MarkerRoot),
  leading: propsOf(MarkerIcon),
  icon: propsOfIcon,
  loadingIcon: propsOfIcon,
  label: propsOf(MarkerLabel),
} satisfies Record<keyof MarkerUi, readonly string[]>
