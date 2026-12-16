<script setup lang="ts">
import type { RadioGroupState } from '@ui-sdk/core/radio'
import {
  createRadioGroupController,
  Radio,
  RadioGroup as RadioGroupRoot,
  RadioIndicator,
} from '@ui-sdk/vue/radio'
import { computed, useAttrs, useId } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { useFormField } from '@/components/FormField/context'
import Icon from '@/components/Icon/Icon.vue'
import {
  radioGroupDefaults,
  radioGroupIndicators,
  radioGroupOrientations,
  radioGroupSizes,
  radioGroupVariantNames,
} from '@/components/RadioGroup/constants'
import { radioGroupUiExclude } from '@/components/RadioGroup/exclude'
import type {
  RadioGroupEmits,
  RadioGroupExpose,
  RadioGroupItemState,
  RadioGroupProps,
  RadioGroupSlots,
  RadioGroupValueChangeDetails,
} from '@/components/RadioGroup/types'
import {
  radioGroupContainerVariants,
  radioGroupContentVariants,
  radioGroupDescriptionVariants,
  radioGroupIconVariants,
  radioGroupIndicatorVariants,
  radioGroupItemVariants,
  radioGroupLabelVariants,
  radioGroupRadioVariants,
  radioGroupVariants,
} from '@/components/RadioGroup/variants'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<RadioGroupProps>(), {
  items: () => [],
  modelValue: undefined,
  defaultValue: undefined,
  orientation: radioGroupDefaults.orientation,
  loop: undefined,
  variant: radioGroupDefaults.variant,
  indicator: radioGroupDefaults.indicator,
  color: radioGroupDefaults.color,
  size: undefined,
  disabled: undefined,
  readOnly: undefined,
  required: undefined,
})

const emit = defineEmits<RadioGroupEmits>()
const slots = defineSlots<RadioGroupSlots>()
const attrs = useAttrs()
const formField = useFormField()
const controller = createRadioGroupController()
const id = useId()

const orientation = computed(() =>
  oneOf(props.orientation, radioGroupOrientations, radioGroupDefaults.orientation),
)
const variant = computed(() =>
  oneOf(props.variant, radioGroupVariantNames, radioGroupDefaults.variant),
)
const indicator = computed(() =>
  oneOf(props.indicator, radioGroupIndicators, radioGroupDefaults.indicator),
)
const size = computed(() =>
  oneOf(props.size ?? formField?.size(), radioGroupSizes, radioGroupDefaults.size),
)

const rootProps = computed(() => ({
  ...useUi({
    base: [
      {
        class: radioGroupVariants({ orientation: orientation.value, variant: variant.value }),
        style: getColorVariables(props.color, 'radio-group', radioGroupDefaults.color),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: radioGroupUiExclude.root,
  }),
  value: props.modelValue,
  defaultValue: props.defaultValue,
  'onUpdate:value': (value: string | null) => emit('update:modelValue', value),
  onValueChange: (value: string | null, details: RadioGroupValueChangeDetails) =>
    emit('valueChange', value, details),
  loop: props.loop,
  disabled: props.disabled,
  readOnly: props.readOnly,
  required: props.required ?? formField?.required(),
  name: props.name,
  form: props.form,
  controller,
}))

function itemStates(state: RadioGroupState): RadioGroupItemState[] {
  return props.items.map((item, index) => ({
    item,
    index,
    checked: state.value === item.value,
    disabled: Boolean(state.disabled || item.disabled),
  }))
}

function hasLabel({ item }: RadioGroupItemState) {
  return Boolean(item.label || slots.label)
}

function hasDescription({ item }: RadioGroupItemState) {
  return Boolean(item.description || slots.description)
}

const labelId = ({ index }: RadioGroupItemState) => `${id}-${index}-label`
const descriptionId = ({ index }: RadioGroupItemState) => `${id}-${index}-description`

function itemProps(itemState: RadioGroupItemState) {
  return useUi({
    base: {
      class: radioGroupItemVariants({
        orientation: orientation.value,
        variant: variant.value,
        indicator: indicator.value,
        size: size.value,
      }),
    },
    ui: props.ui?.item?.(itemState),
    exclude: radioGroupUiExclude.item,
  })
}

function containerProps(itemState: RadioGroupItemState) {
  return useUi({
    base: { class: radioGroupContainerVariants({ indicator: indicator.value }) },
    ui: props.ui?.container?.(itemState),
    exclude: radioGroupUiExclude.container,
  })
}

// Without these, the wrapping <label> would name the radio with its description too.
function radioNaming(itemState: RadioGroupItemState) {
  if (slots.item) return {}

  return {
    'aria-labelledby': hasLabel(itemState) ? labelId(itemState) : undefined,
    'aria-describedby': hasDescription(itemState) ? descriptionId(itemState) : undefined,
  }
}

function radioProps(itemState: RadioGroupItemState) {
  return {
    ...useUi({
      base: { ...radioNaming(itemState), class: radioGroupRadioVariants({ size: size.value }) },
      ui: props.ui?.radio?.(itemState),
      exclude: radioGroupUiExclude.radio,
    }),
    value: itemState.item.value,
    disabled: itemState.item.disabled,
  }
}

function indicatorProps(itemState: RadioGroupItemState) {
  return useUi({
    base: { class: radioGroupIndicatorVariants({ size: size.value }) },
    ui: props.ui?.indicator?.(itemState),
    exclude: radioGroupUiExclude.indicator,
  })
}

function iconProps(itemState: RadioGroupItemState) {
  return {
    ...useUi({
      base: { class: radioGroupIconVariants() },
      ui: props.ui?.icon?.(itemState),
      exclude: radioGroupUiExclude.icon,
    }),
    name: itemState.item.icon!,
  }
}

function contentProps(itemState: RadioGroupItemState) {
  return useUi({
    base: { class: radioGroupContentVariants() },
    ui: props.ui?.content?.(itemState),
    exclude: radioGroupUiExclude.content,
  })
}

function labelProps(itemState: RadioGroupItemState) {
  return useUi({
    base: { id: labelId(itemState), class: radioGroupLabelVariants() },
    ui: props.ui?.label?.(itemState),
    exclude: radioGroupUiExclude.label,
  })
}

function descriptionProps(itemState: RadioGroupItemState) {
  return useUi({
    base: { id: descriptionId(itemState), class: radioGroupDescriptionVariants() },
    ui: props.ui?.description?.(itemState),
    exclude: radioGroupUiExclude.description,
  })
}

defineExpose<RadioGroupExpose>({
  getValue: () => controller.getValue(),
  setValue: (value, details) => controller.setValue(value, details),
  focus: () => controller.focus(),
})
</script>

<template>
  <RadioGroupRoot data-ui="radio-group-root" v-bind="rootProps">
    <template #default="{ state }">
      <label
        v-for="itemState in itemStates(state)"
        :key="itemState.item.value"
        data-ui="radio-group-item"
        v-bind="itemProps(itemState)"
      >
        <span data-ui="radio-group-container" v-bind="containerProps(itemState)">
          <Radio data-ui="radio-group-radio" v-bind="radioProps(itemState)">
            <RadioIndicator data-ui="radio-group-indicator" v-bind="indicatorProps(itemState)" />
          </Radio>
        </span>
        <slot name="item" v-bind="itemState">
          <Icon
            v-if="itemState.item.icon"
            data-ui="radio-group-icon"
            v-bind="iconProps(itemState)"
          />
          <span
            v-if="hasLabel(itemState) || hasDescription(itemState)"
            data-ui="radio-group-content"
            v-bind="contentProps(itemState)"
          >
            <span
              v-if="hasLabel(itemState)"
              data-ui="radio-group-label"
              v-bind="labelProps(itemState)"
            >
              <slot name="label" v-bind="itemState">{{ itemState.item.label }}</slot>
            </span>
            <span
              v-if="hasDescription(itemState)"
              data-ui="radio-group-description"
              v-bind="descriptionProps(itemState)"
            >
              <slot name="description" v-bind="itemState">{{ itemState.item.description }}</slot>
            </span>
          </span>
        </slot>
      </label>
    </template>
  </RadioGroupRoot>
</template>
