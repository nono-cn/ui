<script setup lang="ts">
import {
  Checkbox as CheckboxRoot,
  CheckboxIndicator,
  createCheckboxController,
} from '@ui-sdk/vue/checkbox'
import { computed, useAttrs } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { useFormFieldControl } from '@/composables/useFormFieldControl'
import { checkboxDefaults, checkboxSizes } from '@/components/Checkbox/constants'
import { checkboxUiExclude } from '@/components/Checkbox/exclude'
import type {
  CheckboxChangeDetails,
  CheckboxEmits,
  CheckboxExpose,
  CheckboxIndicatorState,
  CheckboxProps,
  CheckboxSlots,
  CheckedState,
} from '@/components/Checkbox/types'
import {
  checkboxIconVariants,
  checkboxIndicatorVariants,
  checkboxVariants,
} from '@/components/Checkbox/variants'
import Icon from '@/components/Icon/Icon.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<CheckboxProps>(), {
  modelValue: undefined,
  defaultValue: undefined,
  color: undefined,
  size: undefined,
  icon: checkboxDefaults.icon,
  indeterminateIcon: checkboxDefaults.indeterminateIcon,
  disabled: undefined,
  readOnly: undefined,
  required: undefined,
})
const emit = defineEmits<CheckboxEmits>()
defineSlots<CheckboxSlots>()
const attrs = useAttrs()
const formField = useFormFieldControl({ size: () => props.size, color: () => props.color })
const controller = createCheckboxController()
const size = computed(() => oneOf(formField.size.value, checkboxSizes, checkboxDefaults.size))

const rootProps = () => ({
  ...useUi({
    base: [
      {
        class: checkboxVariants({ size: size.value }),
        style: getColorVariables(formField.color.value, 'checkbox', checkboxDefaults.color),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: checkboxUiExclude.root,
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
  controller,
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

defineExpose<CheckboxExpose>({
  toggle: controller.toggle,
  setChecked: controller.setChecked,
  getChecked: controller.getChecked,
  focus: controller.focus,
})
</script>

<template>
  <CheckboxRoot data-ui="checkbox-root" v-bind="rootProps()">
    <template #default="{ state }">
      <CheckboxIndicator data-ui="checkbox-indicator" v-bind="indicatorProps(state)">
        <slot name="indicator" :checked="state.checked" :indeterminate="state.indeterminate">
          <Icon data-ui="checkbox-icon" v-bind="iconProps(state)" />
        </slot>
      </CheckboxIndicator>
    </template>
  </CheckboxRoot>
</template>
