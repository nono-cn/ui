import {
  SegmentedControlIndicator,
  SegmentedControlItem as SegmentedControlItemPart,
  SegmentedControl as SegmentedControlRoot,
} from '@ui-sdk/vue/segmented-control'
import { propsOf } from '@/composables/useUi'
import type { SegmentedControlUi } from '@/components/SegmentedControl/types'
import { propsOfIcon } from '@/components/Icon/propsOfIcon'

export const segmentedControlUiExclude = {
  root: propsOf(SegmentedControlRoot),
  indicator: propsOf(SegmentedControlIndicator),
  item: propsOf(SegmentedControlItemPart),
  itemLeading: [],
  itemLeadingIcon: propsOfIcon,
  itemLabel: [],
  itemTrailing: [],
} satisfies Record<keyof SegmentedControlUi, readonly string[]>
