import {
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  Timeline as TimelineRoot,
  TimelineTime,
  TimelineTitle,
} from '@ui-sdk/vue/timeline'
import { propsOf } from '@/composables/useUi'
import type { TimelineUi } from '@/components/Timeline/types'
import Icon from '@/components/Icon/Icon.vue'
import Time from '@/components/Time/Time.vue'

export const timelineRootAttrsExclude: readonly string[] = ['role']

export const timelineItemAttrsExclude: readonly string[] = ['role', 'tabindex', 'aria-current']

export const timelineMarkerAttrsExclude: readonly string[] = ['aria-hidden']

export const timelineConnectorAttrsExclude: readonly string[] = ['aria-hidden']

export const timelineUiExclude = {
  root: propsOf(TimelineRoot),
  item: propsOf(TimelineItem),
  opposite: [],
  rail: [],
  marker: propsOf(TimelineMarker),
  icon: propsOf(Icon),
  connector: propsOf(TimelineConnector),
  content: [],
  label: propsOf(TimelineTitle),
  date: [...propsOf(TimelineTime), ...propsOf(Time)],
  description: propsOf(TimelineDescription),
} satisfies Record<keyof TimelineUi, readonly string[]>
