<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { emptyDefaults, emptySizes, emptyVariantNames } from '@/components/Empty/constants'
import { emptyUiExclude } from '@/components/Empty/exclude'
import type { EmptyProps, EmptySlots } from '@/components/Empty/types'
import {
  emptyContentVariants,
  emptyDescriptionVariants,
  emptyHeaderVariants,
  emptyLabelVariants,
  emptyMediaVariants,
  emptyVariants,
} from '@/components/Empty/variants'
import {
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyRoot,
  EmptyTitle,
} from '@/components/Empty/anatomy'
import Icon from '@/components/Icon/Icon.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<EmptyProps>(), {
  variant: emptyDefaults.variant,
  size: emptyDefaults.size,
})

const slots = defineSlots<EmptySlots>()
const attrs = useAttrs()

const size = computed(() => oneOf(props.size, emptySizes, emptyDefaults.size))
const variant = computed(() => oneOf(props.variant, emptyVariantNames, emptyDefaults.variant))
const hasIcon = computed(() => !slots.media && Boolean(props.icon))
const hasMedia = computed(() => Boolean(slots.media) || hasIcon.value)
const hasLabel = computed(() => Boolean(props.label || slots.label))
const hasDescription = computed(() => Boolean(props.description || slots.description))
const hasHeader = computed(() => hasMedia.value || hasLabel.value || hasDescription.value)

const headerProps = computed(() =>
  useUi({
    base: { class: emptyHeaderVariants() },
    ui: props.ui?.header?.(),
    exclude: emptyUiExclude.header,
  }),
)

const mediaProps = computed(() =>
  useUi({
    base: {
      class: emptyMediaVariants({ icon: hasIcon.value, variant: variant.value, size: size.value }),
    },
    ui: props.ui?.media?.(),
    exclude: emptyUiExclude.media,
  }),
)

const iconProps = computed(() => ({
  ...useUi({ base: {}, ui: props.ui?.icon?.(), exclude: emptyUiExclude.icon }),
  name: props.icon!,
}))

const labelProps = computed(() =>
  useUi({
    base: { class: emptyLabelVariants({ size: size.value }) },
    ui: props.ui?.label?.(),
    exclude: emptyUiExclude.label,
  }),
)

const descriptionProps = computed(() =>
  useUi({
    base: { class: emptyDescriptionVariants({ size: size.value }) },
    ui: props.ui?.description?.(),
    exclude: emptyUiExclude.description,
  }),
)

const contentProps = computed(() =>
  useUi({
    base: { class: emptyContentVariants() },
    ui: props.ui?.content?.(),
    exclude: emptyUiExclude.content,
  }),
)

const rootProps = computed(() =>
  useUi({
    base: [
      {
        class: emptyVariants({ variant: variant.value, size: size.value }),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: emptyUiExclude.root,
  }),
)
</script>

<template>
  <EmptyRoot data-ui="empty-root" v-bind="rootProps">
    <EmptyHeader v-if="hasHeader" data-ui="empty-header" v-bind="headerProps">
      <EmptyMedia v-if="hasMedia" data-ui="empty-media" v-bind="mediaProps">
        <slot name="media">
          <Icon v-if="hasIcon" data-ui="empty-icon" v-bind="iconProps" />
        </slot>
      </EmptyMedia>
      <EmptyTitle v-if="hasLabel" data-ui="empty-label" v-bind="labelProps">
        <slot name="label">{{ label }}</slot>
      </EmptyTitle>
      <EmptyDescription v-if="hasDescription" data-ui="empty-description" v-bind="descriptionProps">
        <slot name="description">{{ description }}</slot>
      </EmptyDescription>
    </EmptyHeader>
    <EmptyContent v-if="slots.default" data-ui="empty-content" v-bind="contentProps">
      <slot />
    </EmptyContent>
  </EmptyRoot>
</template>
