<script setup lang="ts">
import { InputClear, InputGroup, Input as InputRoot } from '@ui-sdk/vue/input'
import type { InputGroupState } from '@ui-sdk/vue/input'
import { computed, useAttrs } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { useFormFieldControl } from '@/composables/useFormFieldControl'
import { inputDefaults, inputSizes, inputVariantNames } from '@/components/Input/constants'
import { inputUiExclude } from '@/components/Input/exclude'
import type { InputEmits, InputProps, InputSlots } from '@/components/Input/types'
import {
  inputClearVariants,
  inputLeadingVariants,
  inputRootVariants,
  inputTrailingVariants,
  inputVariants,
} from '@/components/Input/variants'
import Icon from '@/components/Icon/Icon.vue'
import { useLocale } from '@/i18n/useLocale'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<InputProps>(), {
  modelValue: undefined,
  defaultValue: undefined,
  variant: inputDefaults.variant,
  color: undefined,
  size: undefined,
  clearable: false,
  highlight: false,
  disabled: undefined,
  readOnly: undefined,
  required: undefined,
})

const emit = defineEmits<InputEmits>()
const slots = defineSlots<InputSlots>()
const attrs = useAttrs()
const { t } = useLocale()
const formField = useFormFieldControl({ size: () => props.size, color: () => props.color })

const size = computed(() => oneOf(formField.size.value, inputSizes, inputDefaults.size))
const hasLeading = () => Boolean(props.icon || slots.leading)
const hasTrailing = () => Boolean(props.trailingIcon || slots.trailing)

const leadingProps = computed(() =>
  useUi({
    base: { class: inputLeadingVariants({ size: size.value }) },
    ui: props.ui?.leading?.(),
    exclude: inputUiExclude.leading,
  }),
)

const trailingProps = computed(() =>
  useUi({
    base: { class: inputTrailingVariants({ size: size.value }) },
    ui: props.ui?.trailing?.(),
    exclude: inputUiExclude.trailing,
  }),
)

const clearProps = () =>
  useUi({
    base: {
      'aria-label': t('clear'),
      class: inputClearVariants({ size: size.value, atEnd: !hasTrailing() }),
    },
    ui: props.ui?.clear?.(),
    exclude: inputUiExclude.clear,
  })

const iconProps = computed(() => ({
  ...useUi({
    base: {},
    ui: props.ui?.icon?.(),
    exclude: inputUiExclude.icon,
  }),
  name: props.icon!,
}))

const trailingIconProps = computed(() => ({
  ...useUi({
    base: {},
    ui: props.ui?.trailingIcon?.(),
    exclude: inputUiExclude.trailingIcon,
  }),
  name: props.trailingIcon!,
}))

const clearIconProps = computed(() => ({
  ...useUi({
    base: {},
    ui: props.ui?.clearIcon?.(),
    exclude: inputUiExclude.clearIcon,
  }),
  name: 'x' as const,
}))

const rootProps = computed(() =>
  useUi({
    base: {
      class: inputRootVariants({
        size: size.value,
        variant: oneOf(props.variant, inputVariantNames, inputDefaults.variant),
        highlight: props.highlight,
      }),
      style: getColorVariables(formField.color.value, 'input', inputDefaults.color),
    },
    ui: props.ui?.root?.(),
    exclude: inputUiExclude.root,
  }),
)

const inputProps = computed(() => ({
  ...useUi({
    base: [{ class: inputVariants() }, attrs],
    ui: props.ui?.input?.(),
    exclude: inputUiExclude.input,
  }),
  modelValue: props.modelValue,
  defaultValue: props.defaultValue,
  'onUpdate:modelValue': (value: string) => emit('update:modelValue', value),
  disabled: props.disabled,
  readOnly: props.readOnly,
  required: props.required,
}))

function showsClear(state: InputGroupState) {
  return props.clearable && state.filled && !state.disabled && !state.readOnly
}
</script>

<template>
  <InputGroup data-ui="input-root" v-bind="rootProps">
    <template #default="{ state }">
      <span v-if="hasLeading()" data-ui="input-leading" v-bind="leadingProps">
        <slot name="leading">
          <Icon v-if="icon" data-ui="input-icon" v-bind="iconProps" />
        </slot>
      </span>
      <InputRoot data-ui="input-input" v-bind="inputProps" />
      <span
        v-if="hasTrailing() || showsClear(state)"
        data-ui="input-trailing"
        v-bind="trailingProps"
      >
        <InputClear v-if="clearable" data-ui="input-clear" v-bind="clearProps()">
          <slot name="clearIcon">
            <Icon data-ui="input-clear-icon" v-bind="clearIconProps" />
          </slot>
        </InputClear>
        <slot name="trailing">
          <Icon v-if="trailingIcon" data-ui="input-trailing-icon" v-bind="trailingIconProps" />
        </slot>
      </span>
    </template>
  </InputGroup>
</template>
