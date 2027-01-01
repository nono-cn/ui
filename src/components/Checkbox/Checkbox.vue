<script setup lang="ts">
import { Checkbox as CheckboxRoot, CheckboxIndicator } from '@ui-sdk/vue/checkbox'
import { computed, useAttrs } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { checkboxDefaults, checkboxSizes } from '@/components/Checkbox/constants'
import { checkboxUiExclude } from '@/components/Checkbox/exclude'
import type {
  CheckboxChangeDetails,
  CheckboxEmits,
  CheckboxIndicatorState,
  CheckboxProps,
  CheckboxSlots,
  CheckedState,
} from '@/components/Checkbox/types'
import {
  checkboxControlVariants,
  checkboxIconVariants,
  checkboxIndicatorVariants,
  checkboxVariants,
} from '@/components/Checkbox/variants'
import Icon from '@/components/Icon/Icon.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<CheckboxProps>(), {
  modelValue: undefined,
  defaultValue: undefined,
  color: checkboxDefaults.color,
  size: checkboxDefaults.size,
  icon: checkboxDefaults.icon,
  indeterminateIcon: checkboxDefaults.indeterminateIcon,
  disabled: undefined,
  readOnly: undefined,
  required: undefined,
})
const emit = defineEmits<CheckboxEmits>()
defineSlots<CheckboxSlots>()
const attrs = useAttrs()

const size = computed(() => oneOf(props.size, checkboxSizes, checkboxDefaults.size))

const rootProps = computed(() =>
  useUi({
    base: {
      class: checkboxVariants(),
      style: getColorVariables(props.color, 'checkbox', checkboxDefaults.color),
    },
    ui: props.ui?.root?.(),
    exclude: checkboxUiExclude.root,
  }),
)

const controlProps = () => ({
  ...useUi({
    base: [{ class: checkboxControlVariants({ size: size.value }) }, attrs],
    ui: props.ui?.control?.(),
    exclude: checkboxUiExclude.control,
  }),
  checked: props.modelValue,
  defaultChecked: props.defaultValue,
  'onUpdate:checked': (value: CheckedState) => emit('update:modelValue', value),
  onCheckedChange: (checked: CheckedState, details: CheckboxChangeDetails) =>
    emit('checkedChange', checked, details),
  disabled: props.disabled,
  readOnly: props.readOnly,
  required: props.required,
  name: props.name,
  value: props.value,
  form: props.form,
})

function indicatorProps(state: CheckboxIndicatorState) {
  return useUi({
    base: { class: checkboxIndicatorVariants() },
    ui: props.ui?.indicator?.(state),
    exclude: checkboxUiExclude.indicator,
  })
}

function iconProps(state: CheckboxIndicatorState) {
  return {
    ...useUi({
      base: { class: checkboxIconVariants() },
      ui: props.ui?.icon?.(state),
      exclude: checkboxUiExclude.icon,
    }),
    name: state.indeterminate ? props.indeterminateIcon : props.icon,
    stroke: 3,
  }
}
</script>

<template>
  <span data-ui="checkbox-root" v-bind="rootProps">
    <CheckboxRoot data-ui="checkbox-control" v-bind="controlProps()">
      <template #default="{ state }">
        <CheckboxIndicator data-ui="checkbox-indicator" v-bind="indicatorProps(state)">
          <slot name="indicator" :checked="state.checked" :indeterminate="state.indeterminate">
            <Icon data-ui="checkbox-icon" v-bind="iconProps(state)" />
          </slot>
        </CheckboxIndicator>
      </template>
    </CheckboxRoot>
  </span>
</template>
