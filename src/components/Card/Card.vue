<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { useUi } from '@/composables/useUi'
import Children from '@/components/Children/Children'
import { cardDefaults } from '@/components/Card/constants'
import { cardUiExclude } from '@/components/Card/exclude'
import type { CardProps, CardSlots } from '@/components/Card/types'
import {
  cardActionsVariants,
  cardBodyVariants,
  cardDescriptionVariants,
  cardFooterVariants,
  cardHeaderVariants,
  cardLabelVariants,
  cardVariants,
} from '@/components/Card/variants'
import {
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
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
const hasActions = computed(() => Boolean(slots.actions))
const hasHeader = computed(() =>
  Boolean(slots.header || hasLabel.value || hasDescription.value || hasActions.value),
)

const headerProps = computed(() =>
  useUi({
    base: {
      class: cardHeaderVariants({
        actions: hasActions.value && !slots.header,
      }),
    },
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

const actionsProps = computed(() =>
  useUi({
    base: { class: cardActionsVariants() },
    ui: props.ui?.actions?.(),
    exclude: cardUiExclude.actions,
  }),
)

const bodyProps = computed(() =>
  useUi({
    base: { class: cardBodyVariants() },
    ui: props.ui?.body?.(),
    exclude: cardUiExclude.body,
  }),
)

const footerProps = computed(() =>
  useUi({
    base: { class: cardFooterVariants() },
    ui: props.ui?.footer?.(),
    exclude: cardUiExclude.footer,
  }),
)

const rootProps = computed(() =>
  useUi({
    base: [
      {
        class: cardVariants(),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: cardUiExclude.root,
  }),
)
</script>

<template>
  <CardRoot data-ui="card-root" v-bind="rootProps">
    <template #render="{ props: rootAttrs, children }">
      <Children :as="as" :children="children" v-bind="rootAttrs" />
    </template>
    <template #default>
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
          <CardAction v-if="hasActions" data-ui="card-actions" v-bind="actionsProps">
            <slot name="actions" />
          </CardAction>
        </slot>
      </CardHeader>
      <CardContent v-if="slots.default" data-ui="card-body" v-bind="bodyProps">
        <slot />
      </CardContent>
      <CardFooter v-if="slots.footer" data-ui="card-footer" v-bind="footerProps">
        <slot name="footer" />
      </CardFooter>
    </template>
  </CardRoot>
</template>
