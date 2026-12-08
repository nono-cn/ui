import {
  SliderControl,
  SliderIndicator,
  Slider as SliderRoot,
  SliderTrack,
} from '@ui-sdk/vue/slider'
import { propsOf } from '@/composables/useUi'
import type { SliderUi } from '@/components/Slider/types'

export const sliderUiExclude = {
  root: propsOf(SliderRoot),
  control: propsOf(SliderControl),
  track: propsOf(SliderTrack),
  indicator: propsOf(SliderIndicator),
  thumb: ['dataIndex'],
} satisfies Record<keyof SliderUi, readonly string[]>
