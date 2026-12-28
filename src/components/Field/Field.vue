<script setup lang="ts">
import { FieldDescription, FieldError, FieldLabel, Field as FieldRoot } from '@ui-sdk/vue/field'
import { computed, useAttrs } from 'vue'
import { oneOf } from '@/composables/useTheme'
import { provideField } from '@/composables/useFormFieldControl'
import { useUi } from '@/composables/useUi'
import { fieldDefaults, fieldSizes } from '@/components/Field/constants'
import { fieldUiExclude } from '@/components/Field/exclude'
import FieldNativeControl from '@/components/Field/FieldNativeControl'
import type { FieldProps, FieldSlots } from '@/components/Field/types'
import {
  fieldContainerVariants,
  fieldDescriptionVariants,
  fieldErrorVariants,
  fieldHeaderVariants,
  fieldHintVariants,
  fieldLabelVariants,
  fieldVariants,
} from '@/components/Field/variants'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<FieldProps>(), {
  error: undefined,
  disabled: undefined,
  size: fieldDefaults.size,
})

const slots = defineSlots<FieldSlots>()
const attrs = useAttrs()

const size = computed(() => oneOf(props.size, fieldSizes, fieldDefaults.size))
const errorMessage = computed(() => (typeof props.error === 'string' ? props.error : ''))
const invalid = computed(() => (props.error === undefined ? undefined : Boolean(props.error)))
const hasLabel = () => Boolean(props.label || slots.label)
const hasHint = () => Boolean(props.hint || slots.hint)
const hasDescription = () => Boolean(props.description || slots.description)

provideField({ size: () => size.value })

const rootProps = computed(() => ({
  ...useUi({
    base: [{ class: fieldVariants() }, attrs],
    ui: props.ui?.root?.(),
    exclude: fieldUiExclude.root,
  }),
  name: props.name || undefined,
  disabled: props.disabled,
  invalid: invalid.value,
}))

const headerProps = computed(() =>
  useUi({
    base: { class: fieldHeaderVariants() },
    ui: props.ui?.header?.(),
    exclude: fieldUiExclude.header,
  }),
)

const labelProps = computed(() =>
  useUi({
    base: { class: fieldLabelVariants({ size: size.value }) },
    ui: props.ui?.label?.(),
    exclude: fieldUiExclude.label,
  }),
)

const hintProps = computed(() =>
  useUi({
    base: { class: fieldHintVariants({ size: size.value }) },
    ui: props.ui?.hint?.(),
    exclude: fieldUiExclude.hint,
  }),
)

const descriptionProps = computed(() =>
  useUi({
    base: { class: fieldDescriptionVariants({ size: size.value }) },
    ui: props.ui?.description?.(),
    exclude: fieldUiExclude.description,
  }),
)

const containerProps = computed(() =>
  useUi({
    base: { class: fieldContainerVariants() },
    ui: props.ui?.container?.(),
    exclude: fieldUiExclude.container,
  }),
)

const errorProps = computed(() =>
  useUi({
    base: { class: fieldErrorVariants({ size: size.value }) },
    ui: props.ui?.error?.(),
    exclude: fieldUiExclude.error,
  }),
)
</script>

<template>
  <FieldRoot data-ui="field-root" v-bind="rootProps">
    <div v-if="hasLabel() || hasHint()" data-ui="field-header" v-bind="headerProps">
      <FieldLabel v-if="hasLabel()" data-ui="field-label" v-bind="labelProps">
        <slot name="label">{{ label }}</slot>
      </FieldLabel>
      <span v-if="hasHint()" data-ui="field-hint" v-bind="hintProps">
        <slot name="hint">{{ hint }}</slot>
      </span>
    </div>
    <div data-ui="field-container" v-bind="containerProps">
      <FieldNativeControl :content="slots.default" />
    </div>
    <FieldDescription v-if="hasDescription()" data-ui="field-description" v-bind="descriptionProps">
      <slot name="description">{{ description }}</slot>
    </FieldDescription>
    <FieldError data-ui="field-error" v-bind="errorProps">
      <template #default="{ state: errorState }">
        <slot name="error" :message="errorMessage || errorState.message">
          {{ errorMessage || errorState.message }}
        </slot>
      </template>
    </FieldError>
  </FieldRoot>
</template>
