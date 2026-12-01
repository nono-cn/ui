<script setup lang="ts">
import { FieldDescription, FieldGroup, FieldLegend, FieldSet } from '@ui-sdk/vue/field'
import { computed, useAttrs } from 'vue'
import { useUi } from '@/composables/useUi'
import { fieldSetUiExclude } from '@/components/FieldSet/exclude'
import type { FieldSetProps, FieldSetSlots } from '@/components/FieldSet/types'
import {
  fieldSetDescriptionVariants,
  fieldSetGroupVariants,
  fieldSetLegendVariants,
  fieldSetVariants,
} from '@/components/FieldSet/variants'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<FieldSetProps>(), {
  disabled: undefined,
})

const slots = defineSlots<FieldSetSlots>()
const attrs = useAttrs()

const hasLegend = computed(() => Boolean(props.legend || slots.legend))
const hasDescription = computed(() => Boolean(props.description || slots.description))

const rootProps = computed(() => ({
  ...useUi({
    base: [{ class: fieldSetVariants() }, attrs],
    ui: props.ui?.root?.(),
    exclude: fieldSetUiExclude.root,
  }),
  disabled: props.disabled,
}))

const legendProps = computed(() =>
  useUi({
    base: { class: fieldSetLegendVariants() },
    ui: props.ui?.legend?.(),
    exclude: fieldSetUiExclude.legend,
  }),
)

const descriptionProps = computed(() =>
  useUi({
    base: { class: fieldSetDescriptionVariants() },
    ui: props.ui?.description?.(),
    exclude: fieldSetUiExclude.description,
  }),
)

const groupProps = computed(() =>
  useUi({
    base: { class: fieldSetGroupVariants() },
    ui: props.ui?.group?.(),
    exclude: fieldSetUiExclude.group,
  }),
)
</script>

<template>
  <FieldSet data-ui="field-set-root" v-bind="rootProps">
    <FieldLegend v-if="hasLegend" data-ui="field-set-legend" v-bind="legendProps">
      <slot name="legend">{{ legend }}</slot>
    </FieldLegend>
    <FieldDescription
      v-if="hasDescription"
      data-ui="field-set-description"
      v-bind="descriptionProps"
    >
      <slot name="description">{{ description }}</slot>
    </FieldDescription>
    <FieldGroup data-ui="field-set-group" v-bind="groupProps">
      <slot />
    </FieldGroup>
  </FieldSet>
</template>
