<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { cn } from '@/composables/cn'
import { oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import Children from '@/components/Children/Children'
import { MarkerIcon, MarkerLabel, MarkerRoot } from '@/components/Marker/anatomy'
import { markerDefaults, markerVariantNames } from '@/components/Marker/constants'
import { markerUiExclude } from '@/components/Marker/exclude'
import type { MarkerProps, MarkerSlots } from '@/components/Marker/types'
import {
  markerIconVariants,
  markerLabelVariants,
  markerLeadingVariants,
  markerVariants,
} from '@/components/Marker/variants'
import Icon from '@/components/Icon/Icon.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<MarkerProps>(), {
  variant: markerDefaults.variant,
  loading: markerDefaults.loading,
  loadingIcon: markerDefaults.loadingIcon,
})

const slots = defineSlots<MarkerSlots>()
const attrs = useAttrs()

const isLoading = computed(() => props.loading && !props.as)
const hasLeading = () => Boolean(isLoading.value || props.icon || slots.icon)
const hasLabel = () => Boolean(props.label || slots.label)

const rootProps = computed(() => ({
  ...useUi({
    base: [
      {
        class: markerVariants({
          variant: oneOf(props.variant, markerVariantNames, markerDefaults.variant),
        }),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: markerUiExclude.root,
  }),
  loading: isLoading.value,
}))

const leadingProps = computed(() =>
  useUi({
    base: { class: markerLeadingVariants() },
    ui: props.ui?.leading?.(),
    exclude: markerUiExclude.leading,
  }),
)

const loadingIconProps = computed(() => ({
  ...useUi({
    base: { class: cn(markerIconVariants(), 'animate-spin') },
    ui: props.ui?.loadingIcon?.(),
    exclude: markerUiExclude.loadingIcon,
  }),
  name: props.loadingIcon,
}))

const iconProps = computed(() => ({
  ...useUi({
    base: { class: markerIconVariants() },
    ui: props.ui?.icon?.(),
    exclude: markerUiExclude.icon,
  }),
  name: props.icon!,
}))

const labelProps = computed(() =>
  useUi({
    base: { class: markerLabelVariants({ loading: isLoading.value }) },
    ui: props.ui?.label?.(),
    exclude: markerUiExclude.label,
  }),
)
</script>

<template>
  <MarkerRoot v-bind="rootProps">
    <template #render="{ props: partAttrs, children }">
      <Children
        :as="as || markerDefaults.as"
        :children="children"
        data-ui="marker-root"
        v-bind="partAttrs"
      />
    </template>
    <MarkerIcon v-if="hasLeading()" data-ui="marker-leading" v-bind="leadingProps">
      <slot v-if="isLoading" name="loading">
        <Icon data-ui="marker-loading-icon" v-bind="loadingIconProps" />
      </slot>
      <slot v-else name="icon">
        <Icon v-if="icon" data-ui="marker-icon" v-bind="iconProps" />
      </slot>
    </MarkerIcon>
    <MarkerLabel v-if="hasLabel()" data-ui="marker-label" v-bind="labelProps">
      <slot name="label">{{ label }}</slot>
    </MarkerLabel>
  </MarkerRoot>
</template>
