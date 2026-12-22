import { propsOf } from '@/composables/useUi'
import { MarkerIcon, MarkerLabel, MarkerRoot } from '@/components/Marker/anatomy'
import type { MarkerUi } from '@/components/Marker/types'
import Icon from '@/components/Icon/Icon.vue'

export const markerLeadingAttrsExclude: readonly string[] = ['aria-hidden']

export const markerUiExclude = {
  root: propsOf(MarkerRoot),
  leading: propsOf(MarkerIcon),
  icon: propsOf(Icon),
  loadingIcon: propsOf(Icon),
  label: propsOf(MarkerLabel),
} satisfies Record<keyof MarkerUi, readonly string[]>
