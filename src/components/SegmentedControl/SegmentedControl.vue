<script setup lang="ts">
import type { SegmentedControlState } from '@ui-sdk/core/segmented-control'
import {
  createSegmentedControlController,
  SegmentedControlIndicator,
  SegmentedControlItem as SegmentedControlItemPart,
  SegmentedControl as SegmentedControlRoot,
} from '@ui-sdk/vue/segmented-control'
import { computed, useAttrs } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { useFormFieldControl } from '@/composables/useFormFieldControl'
import {
  segmentedControlDefaults,
  segmentedControlOrientations,
  segmentedControlSizes,
  segmentedControlVariantNames,
} from '@/components/SegmentedControl/constants'
import { segmentedControlUiExclude } from '@/components/SegmentedControl/exclude'
import type {
  SegmentedControlEmits,
  SegmentedControlExpose,
  SegmentedControlItemState,
  SegmentedControlProps,
  SegmentedControlSlots,
  SegmentedControlValueChangeDetails,
} from '@/components/SegmentedControl/types'
import {
  segmentedControlIconVariants,
  segmentedControlIndicatorVariants,
  segmentedControlItemVariants,
  segmentedControlItemLeadingVariants,
  segmentedControlItemTrailingVariants,
  segmentedControlVariants,
} from '@/components/SegmentedControl/variants'
import Icon from '@/components/Icon/Icon.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<SegmentedControlProps>(), {
  items: () => [],
  modelValue: undefined,
  defaultValue: undefined,
  orientation: segmentedControlDefaults.orientation,
  loop: undefined,
  variant: segmentedControlDefaults.variant,
  color: segmentedControlDefaults.color,
  size: undefined,
  disabled: undefined,
  readOnly: undefined,
  required: undefined,
})

const emit = defineEmits<SegmentedControlEmits>()
const slots = defineSlots<SegmentedControlSlots>()
const attrs = useAttrs()
const formField = useFormFieldControl({
  size: () => props.size,
  name: () => props.name,
})
const controller = createSegmentedControlController()

const orientation = computed(() =>
  oneOf(props.orientation, segmentedControlOrientations, segmentedControlDefaults.orientation),
)
const variant = computed(() =>
  oneOf(props.variant, segmentedControlVariantNames, segmentedControlDefaults.variant),
)
const size = computed(() =>
  oneOf(formField.size.value, segmentedControlSizes, segmentedControlDefaults.size),
)

const rootProps = computed(() => ({
  ...useUi({
    base: [
      {
        class: segmentedControlVariants({ orientation: orientation.value }),
        style: getColorVariables(props.color, 'segmented-control', segmentedControlDefaults.color),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: segmentedControlUiExclude.root,
  }),
  value: props.modelValue,
  defaultValue: props.defaultValue,
  'onUpdate:value': (value: string | null) => emit('update:modelValue', value),
  onValueChange: (value: string | null, details: SegmentedControlValueChangeDetails) =>
    emit('valueChange', value, details),
  orientation: orientation.value,
  loop: props.loop,
  disabled: props.disabled,
  readOnly: props.readOnly,
  required: props.required,
  name: formField.name.value,
  form: props.form,
  controller,
}))

function itemStates(state: SegmentedControlState): SegmentedControlItemState[] {
  return props.items.map((item, index) => ({
    item,
    index,
    checked: state.value === item.value,
    disabled: Boolean(state.disabled || item.disabled),
  }))
}

function indicatorProps(state: SegmentedControlState) {
  return useUi({
    base: {
      class: segmentedControlIndicatorVariants({
        variant: variant.value,
        hidden: !props.items.some((item) => item.value === state.value),
        disabled: state.disabled,
      }),
    },
    ui: props.ui?.indicator?.(),
    exclude: segmentedControlUiExclude.indicator,
  })
}

function hasLeading({ item }: SegmentedControlItemState) {
  return Boolean(item.icon || slots['item-leading'])
}

function hasLabel({ item }: SegmentedControlItemState) {
  return Boolean(item.label || slots['item-label'])
}

function itemProps(itemState: SegmentedControlItemState) {
  return {
    ...useUi({
      base: {
        class: segmentedControlItemVariants({
          variant: variant.value,
          orientation: orientation.value,
          size: size.value,
          square: !slots.item && !hasLabel(itemState),
        }),
      },
      ui: props.ui?.item?.(itemState),
      exclude: segmentedControlUiExclude.item,
    }),
    value: itemState.item.value,
    disabled: itemState.item.disabled,
  }
}

function itemLeadingProps(itemState: SegmentedControlItemState) {
  return useUi({
    base: { class: segmentedControlItemLeadingVariants({ size: size.value }) },
    ui: props.ui?.itemLeading?.(itemState),
    exclude: segmentedControlUiExclude.itemLeading,
  })
}

function itemLeadingIconProps(itemState: SegmentedControlItemState) {
  return {
    ...useUi({
      base: { class: segmentedControlIconVariants() },
      ui: props.ui?.itemLeadingIcon?.(itemState),
      exclude: segmentedControlUiExclude.itemLeadingIcon,
    }),
    name: itemState.item.icon!,
  }
}

function itemLabelProps(itemState: SegmentedControlItemState) {
  return useUi({
    base: {},
    ui: props.ui?.itemLabel?.(itemState),
    exclude: segmentedControlUiExclude.itemLabel,
  })
}

function itemTrailingProps(itemState: SegmentedControlItemState) {
  return useUi({
    base: { class: segmentedControlItemTrailingVariants({ size: size.value }) },
    ui: props.ui?.itemTrailing?.(itemState),
    exclude: segmentedControlUiExclude.itemTrailing,
  })
}

defineExpose<SegmentedControlExpose>({
  getValue: () => controller.getValue(),
  setValue: (value, options) => controller.setValue(value, options),
  focus: () => controller.focus(),
})
</script>

<template>
  <SegmentedControlRoot data-ui="segmented-control-root" v-bind="rootProps">
    <template #default="{ state }">
      <SegmentedControlIndicator
        data-ui="segmented-control-indicator"
        v-bind="indicatorProps(state)"
      />
      <SegmentedControlItemPart
        v-for="itemState in itemStates(state)"
        :key="itemState.item.value"
        data-ui="segmented-control-item"
        v-bind="itemProps(itemState)"
      >
        <slot name="item" v-bind="itemState">
          <span
            v-if="hasLeading(itemState)"
            data-ui="segmented-control-item-leading"
            v-bind="itemLeadingProps(itemState)"
          >
            <slot name="item-leading" v-bind="itemState">
              <Icon
                v-if="itemState.item.icon"
                data-ui="segmented-control-item-leading-icon"
                v-bind="itemLeadingIconProps(itemState)"
              />
            </slot>
          </span>
          <span
            v-if="hasLabel(itemState)"
            data-ui="segmented-control-item-label"
            v-bind="itemLabelProps(itemState)"
          >
            <slot name="item-label" v-bind="itemState">{{ itemState.item.label }}</slot>
          </span>
          <span
            v-if="slots['item-trailing']"
            data-ui="segmented-control-item-trailing"
            v-bind="itemTrailingProps(itemState)"
          >
            <slot name="item-trailing" v-bind="itemState" />
          </span>
        </slot>
      </SegmentedControlItemPart>
    </template>
  </SegmentedControlRoot>
</template>
