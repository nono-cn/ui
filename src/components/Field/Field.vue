<script setup lang="ts">
import { FieldDescription, FieldError, FieldLabel, Field as FieldRoot } from '@ui-sdk/vue/field'
import { computed, useAttrs } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { provideField } from '@/composables/useFormFieldControl'
import { useUi } from '@/composables/useUi'
import {
  fieldDefaults,
  fieldIndicators,
  fieldOrientations,
  fieldSizes,
  fieldVariantNames,
} from '@/components/Field/constants'
import { fieldUiExclude } from '@/components/Field/exclude'
import type { FieldErrorItem, FieldProps, FieldSlots } from '@/components/Field/types'
import {
  fieldBodyVariants,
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
  invalid: undefined,
  disabled: undefined,
  variant: fieldDefaults.variant,
  size: fieldDefaults.size,
  orientation: fieldDefaults.orientation,
  indicator: fieldDefaults.indicator,
})

const slots = defineSlots<FieldSlots>()
const attrs = useAttrs()

const size = computed(() => oneOf(props.size, fieldSizes, fieldDefaults.size))
const layout = computed(() => ({
  variant: oneOf(props.variant, fieldVariantNames, fieldDefaults.variant),
  orientation: oneOf(props.orientation, fieldOrientations, fieldDefaults.orientation),
  indicator: oneOf(props.indicator, fieldIndicators, fieldDefaults.indicator),
}))
const errorItems = computed<FieldErrorItem[]>(() => {
  const given = props.errors?.filter((error) => error.message) ?? []
  return given.length ? given : [{ message: '' }]
})
const hasLabel = () => Boolean(props.label || slots.label)
const hasHint = () => Boolean(props.hint || slots.hint)
const hasDescription = () => Boolean(props.description || slots.description)

provideField({ size: () => size.value, color: () => props.color })

const rootProps = computed(() => ({
  ...useUi({
    base: [
      {
        class: fieldVariants(layout.value),
        style: getColorVariables(props.color, 'field', fieldDefaults.color),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: fieldUiExclude.root,
  }),
  name: props.name,
  disabled: props.disabled,
  invalid: props.invalid,
}))

const bodyProps = computed(() =>
  useUi({
    base: { class: fieldBodyVariants({ ...layout.value, size: size.value }) },
    ui: props.ui?.body?.(),
    exclude: fieldUiExclude.body,
  }),
)

const headerProps = computed(() =>
  useUi({
    base: { class: fieldHeaderVariants(layout.value) },
    ui: props.ui?.header?.(),
    exclude: fieldUiExclude.header,
  }),
)

const labelProps = computed(() =>
  useUi({
    base: { class: fieldLabelVariants({ ...layout.value, size: size.value }) },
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
    base: { class: fieldDescriptionVariants({ ...layout.value, size: size.value }) },
    ui: props.ui?.description?.(),
    exclude: fieldUiExclude.description,
  }),
)

const containerProps = computed(() =>
  useUi({
    base: { class: fieldContainerVariants({ ...layout.value, size: size.value }) },
    ui: props.ui?.container?.(),
    exclude: fieldUiExclude.container,
  }),
)

const errorProps = computed(() =>
  useUi({
    base: { class: fieldErrorVariants({ ...layout.value, size: size.value }) },
    ui: props.ui?.error?.(),
    exclude: fieldUiExclude.error,
  }),
)
</script>

<template>
  <FieldRoot data-ui="field-root" v-bind="rootProps">
    <div data-ui="field-body" v-bind="bodyProps">
      <div v-if="hasLabel() || hasHint()" data-ui="field-header" v-bind="headerProps">
        <FieldLabel v-if="hasLabel()" data-ui="field-label" v-bind="labelProps">
          <slot name="label">{{ label }}</slot>
        </FieldLabel>
        <span v-if="hasHint()" data-ui="field-hint" v-bind="hintProps">
          <slot name="hint">{{ hint }}</slot>
        </span>
      </div>
      <div data-ui="field-container" v-bind="containerProps">
        <slot />
      </div>
      <FieldDescription
        v-if="hasDescription()"
        data-ui="field-description"
        v-bind="descriptionProps"
      >
        <slot name="description">{{ description }}</slot>
      </FieldDescription>
    </div>
    <FieldError
      v-for="(error, index) in errorItems"
      :key="index"
      data-ui="field-error"
      v-bind="errorProps"
      :match="error.match"
    >
      <template #default="{ state }">
        <slot name="error" :message="error.message || state.message">
          {{ error.message || state.message }}
        </slot>
      </template>
    </FieldError>
  </FieldRoot>
</template>
