<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { useUi } from '@/composables/useUi'
import Children from '@/components/Children/Children'
import { cardDefaults } from '@/components/Card/constants'
import { cardUiExclude } from '@/components/Card/exclude'
import type { CardProps, CardSlots } from '@/components/Card/types'
import {
  cardContentVariants,
  cardDescriptionVariants,
  cardFooterVariants,
  cardHeaderVariants,
  cardLabelVariants,
  cardMediaVariants,
  cardVariants,
} from '@/components/Card/variants'
import {
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardMedia,
  CardRoot,
  CardTitle,
} from '@/components/Card/anatomy'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<CardProps>(), {
  as: cardDefaults.as,
})

const slots = defineSlots<CardSlots>()
const attrs = useAttrs()

const hasLabel = computed(() => Boolean(props.label || slots.label))
const hasDescription = computed(() => Boolean(props.description || slots.description))
const hasHeader = computed(() => Boolean(slots.header || hasLabel.value || hasDescription.value))

const rootProps = computed(() =>
  useUi({
    base: [
      {
        class: cardVariants({ media: Boolean(slots.media), footer: Boolean(slots.footer) }),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: cardUiExclude.root,
  }),
)

const mediaProps = computed(() =>
  useUi({
    base: { class: cardMediaVariants() },
    ui: props.ui?.media?.(),
    exclude: cardUiExclude.media,
  }),
)

const headerProps = computed(() =>
  useUi({
    base: { class: cardHeaderVariants() },
    ui: props.ui?.header?.(),
    exclude: cardUiExclude.header,
  }),
)

const labelProps = computed(() =>
  useUi({
    base: { class: cardLabelVariants() },
    ui: props.ui?.label?.(),
    exclude: cardUiExclude.label,
  }),
)

const descriptionProps = computed(() =>
  useUi({
    base: { class: cardDescriptionVariants() },
    ui: props.ui?.description?.(),
    exclude: cardUiExclude.description,
  }),
)

const contentProps = computed(() =>
  useUi({
    base: { class: cardContentVariants() },
    ui: props.ui?.content?.(),
    exclude: cardUiExclude.content,
  }),
)

const footerProps = computed(() =>
  useUi({
    base: { class: cardFooterVariants() },
    ui: props.ui?.footer?.(),
    exclude: cardUiExclude.footer,
  }),
)
</script>

<template>
  <CardRoot data-ui="card-root" v-bind="rootProps">
    <template #render="{ props: rootAttrs, children }">
      <Children :as="as" :children="children" v-bind="rootAttrs" />
    </template>
    <template #default>
      <CardMedia v-if="slots.media" data-ui="card-media" v-bind="mediaProps">
        <slot name="media" />
      </CardMedia>
      <CardHeader v-if="hasHeader" data-ui="card-header" v-bind="headerProps">
        <slot name="header">
          <CardTitle v-if="hasLabel" data-ui="card-label" v-bind="labelProps">
            <slot name="label">{{ label }}</slot>
          </CardTitle>
          <CardDescription
            v-if="hasDescription"
            data-ui="card-description"
            v-bind="descriptionProps"
          >
            <slot name="description">{{ description }}</slot>
          </CardDescription>
        </slot>
      </CardHeader>
      <CardContent v-if="slots.default" data-ui="card-content" v-bind="contentProps">
        <slot />
      </CardContent>
      <CardFooter v-if="slots.footer" data-ui="card-footer" v-bind="footerProps">
        <slot name="footer" />
      </CardFooter>
    </template>
  </CardRoot>
</template>
