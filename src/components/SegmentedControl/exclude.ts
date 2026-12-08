import {
  SegmentedControlIndicator,
  SegmentedControlItem as SegmentedControlItemPart,
  SegmentedControl as SegmentedControlRoot,
} from '@ui-sdk/vue/segmented-control'
import { propsOf } from '@/composables/useUi'
import type { SegmentedControlUi } from '@/components/SegmentedControl/types'
import Icon from '@/components/Icon/Icon.vue'

export const segmentedControlUiExclude = {
  root: propsOf(SegmentedControlRoot),
  indicator: propsOf(SegmentedControlIndicator),
  item: propsOf(SegmentedControlItemPart),
  itemLeading: [],
  itemLeadingIcon: propsOf(Icon),
  itemLabel: [],
  itemTrailing: [],
} satisfies Record<keyof SegmentedControlUi, readonly string[]>
