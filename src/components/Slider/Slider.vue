<script setup lang="ts" generic="V extends number | number[] = number | number[]">
import { createSliderController } from '@ui-sdk/core/slider'
import {
  SliderControl,
  SliderIndicator,
  Slider as SliderRoot,
  SliderThumb,
  SliderTrack,
} from '@ui-sdk/vue/slider'
import { computed, useAttrs } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { useFormFieldControl } from '@/composables/useFormFieldControl'
import { useLocale } from '@/i18n/useLocale'
import { sliderDefaults, sliderOrientations, sliderSizes } from '@/components/Slider/constants'
import { sliderUiExclude } from '@/components/Slider/exclude'
import type {
  SliderChangeDetails,
  SliderCommitDetails,
  SliderEmits,
  SliderExpose,
  SliderProps,
  SliderSlots,
  SliderState,
  SliderThumbState,
} from '@/components/Slider/types'
import {
  sliderControlVariants,
  sliderIndicatorVariants,
  sliderThumbVariants,
  sliderTrackVariants,
  sliderVariants,
} from '@/components/Slider/variants'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<SliderProps<V>>(), {
  modelValue: undefined,
  defaultValue: undefined,
  min: sliderDefaults.min,
  max: sliderDefaults.max,
  step: sliderDefaults.step,
  color: sliderDefaults.color,
  size: undefined,
  orientation: sliderDefaults.orientation,
  inverted: false,
  disabled: undefined,
  readOnly: undefined,
  required: undefined,
})

const emit = defineEmits<SliderEmits<V>>()
defineSlots<SliderSlots>()
const attrs = useAttrs()
const formField = useFormFieldControl({
  size: () => props.size,
  name: () => props.name,
})
const { tag } = useLocale()

const controller = createSliderController<V>()

const size = computed(() => oneOf(formField.size.value, sliderSizes, sliderDefaults.size))

const orientation = computed(() =>
  oneOf(props.orientation, sliderOrientations, sliderDefaults.orientation),
)

const rootProps = computed(() => ({
  ...useUi({
    base: [
      {
        class: sliderVariants({ orientation: orientation.value }),
        style: getColorVariables(props.color, 'slider', sliderDefaults.color),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: sliderUiExclude.root,
  }),
  value: props.modelValue,
  defaultValue: props.defaultValue,
  'onUpdate:value': (value: V) => emit('update:modelValue', value),
  onValueChange: (value: V, details: SliderChangeDetails) => emit('valueChange', value, details),
  onValueCommit: (value: V, details: SliderCommitDetails) => emit('valueCommit', value, details),
  min: props.min,
  max: props.max,
  step: props.step,
  largeStep: props.largeStep,
  minStepsBetweenThumbs: props.minStepsBetweenThumbs,
  orientation: orientation.value,
  format: props.format,
  locale: props.locale ?? tag.value,
  disabled: props.disabled,
  readOnly: props.readOnly,
  required: props.required,
  name: formField.name.value,
  form: props.form,
  controller,
}))

function thumbSlotProps(state: SliderThumbState): SliderThumbState {
  const { disabled, readOnly, required, dragging, orientation, index, thumbValue, percent } = state
  return { disabled, readOnly, required, dragging, orientation, index, thumbValue, percent }
}

function thumbCount(state: SliderState) {
  return Array.isArray(state.value) ? state.value.length : 1
}

function controlProps(state: SliderState) {
  return useUi({
    base: {
      class: sliderControlVariants({
        orientation: orientation.value,
        size: size.value,
        inverted: props.inverted,
        readOnly: state.readOnly,
      }),
    },
    ui: props.ui?.control?.(state),
    exclude: sliderUiExclude.control,
  })
}

function trackProps(state: SliderState) {
  return useUi({
    base: { class: sliderTrackVariants({ orientation: orientation.value, size: size.value }) },
    ui: props.ui?.track?.(state),
    exclude: sliderUiExclude.track,
  })
}

function indicatorProps(state: SliderState) {
  return useUi({
    base: { class: sliderIndicatorVariants() },
    ui: props.ui?.indicator?.(state),
    exclude: sliderUiExclude.indicator,
  })
}

function thumbProps(partAttrs: Record<string, unknown>, state: SliderThumbState) {
  return useUi({
    base: [
      { class: sliderThumbVariants({ size: size.value, readOnly: state.readOnly }) },
      partAttrs,
    ],
    ui: props.ui?.thumb?.(state),
    exclude: sliderUiExclude.thumb,
  })
}

defineExpose<SliderExpose<V>>({
  getValue: () => controller.getValue(),
  setValue: (value, options) => controller.setValue(value, options),
  focus: (thumb) => controller.focus(thumb),
})
</script>

<template>
  <SliderRoot data-ui="slider-root" v-bind="rootProps">
    <template #default="{ state }">
      <SliderControl data-ui="slider-control" v-bind="controlProps(state)">
        <SliderTrack data-ui="slider-track" v-bind="trackProps(state)">
          <SliderIndicator data-ui="slider-indicator" v-bind="indicatorProps(state)" />
          <SliderThumb
            v-for="index in thumbCount(state)"
            :key="index"
            :index="index - 1"
            :aria-label="thumbLabels?.[index - 1]"
          >
            <template #render="{ props: partAttrs, state: thumbState, children }">
              <span data-ui="slider-thumb" v-bind="thumbProps(partAttrs, thumbState)">
                <component :is="children" />
              </span>
            </template>
            <template #default="{ state: thumbState }">
              <slot name="thumb" v-bind="thumbSlotProps(thumbState)" />
            </template>
          </SliderThumb>
        </SliderTrack>
      </SliderControl>
    </template>
  </SliderRoot>
</template>
