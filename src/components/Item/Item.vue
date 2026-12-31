<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import Primitive from '@/components/Primitive/Primitive'
import {
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemRoot,
  ItemTitle,
} from '@/components/Item/anatomy'
import { itemDefaults, itemSizes, itemVariantNames } from '@/components/Item/constants'
import { itemUiExclude } from '@/components/Item/exclude'
import type { ItemProps, ItemSlots } from '@/components/Item/types'
import {
  itemActionsVariants,
  itemContentVariants,
  itemDescriptionVariants,
  itemIconVariants,
  itemLabelVariants,
  itemMediaVariants,
  itemVariants,
} from '@/components/Item/variants'
import Icon from '@/components/Icon/Icon.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<ItemProps>(), {
  variant: itemDefaults.variant,
  size: itemDefaults.size,
  as: itemDefaults.as,
})

const slots = defineSlots<ItemSlots>()
const attrs = useAttrs()

const size = computed(() => oneOf(props.size, itemSizes, itemDefaults.size))
const hasIcon = () => Boolean(props.icon && !slots.media)
const hasMedia = () => Boolean(props.icon || slots.media)
const hasLabel = () => Boolean(props.label || slots.label)
const hasDescription = () => Boolean(props.description || slots.description)
const hasDefault = () => Boolean(slots.default)
const hasContent = () => hasLabel() || hasDescription() || hasDefault()

const rootProps = computed(() =>
  useUi({
    base: [
      {
        class: itemVariants({
          variant: oneOf(props.variant, itemVariantNames, itemDefaults.variant),
          size: size.value,
        }),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: itemUiExclude.root,
  }),
)

const mediaProps = () =>
  useUi({
    base: {
      class: itemMediaVariants({ icon: hasIcon(), size: size.value, top: hasDescription() }),
    },
    ui: props.ui?.media?.(),
    exclude: itemUiExclude.media,
  })

const iconProps = computed(() => ({
  ...useUi({
    base: { class: itemIconVariants({ size: size.value }) },
    ui: props.ui?.icon?.(),
    exclude: itemUiExclude.icon,
  }),
  name: props.icon!,
}))

const contentProps = computed(() =>
  useUi({
    base: { class: itemContentVariants() },
    ui: props.ui?.content?.(),
    exclude: itemUiExclude.content,
  }),
)

const labelProps = computed(() =>
  useUi({
    base: { class: itemLabelVariants() },
    ui: props.ui?.label?.(),
    exclude: itemUiExclude.label,
  }),
)

const descriptionProps = computed(() =>
  useUi({
    base: { class: itemDescriptionVariants() },
    ui: props.ui?.description?.(),
    exclude: itemUiExclude.description,
  }),
)

const actionsProps = computed(() =>
  useUi({
    base: { class: itemActionsVariants() },
    ui: props.ui?.actions?.(),
    exclude: itemUiExclude.actions,
  }),
)
</script>

<template>
  <ItemRoot data-ui="item-root" v-bind="rootProps">
    <template #render="{ props: rootAttrs, children }">
      <Primitive :as="as" v-bind="rootAttrs">
        <component :is="children" />
      </Primitive>
    </template>
    <template #default>
      <ItemMedia v-if="hasMedia()" data-ui="item-media" v-bind="mediaProps()">
        <slot name="media">
          <Icon v-if="hasIcon()" data-ui="item-icon" v-bind="iconProps" />
        </slot>
      </ItemMedia>
      <ItemContent v-if="hasContent()" data-ui="item-content" v-bind="contentProps">
        <ItemTitle v-if="hasLabel()" data-ui="item-label" v-bind="labelProps">
          <slot name="label">{{ label }}</slot>
        </ItemTitle>
        <ItemDescription
          v-if="hasDescription()"
          data-ui="item-description"
          v-bind="descriptionProps"
        >
          <slot name="description">{{ description }}</slot>
        </ItemDescription>
        <slot v-if="hasDefault()" />
      </ItemContent>
      <ItemActions v-if="slots.actions" data-ui="item-actions" v-bind="actionsProps">
        <slot name="actions" />
      </ItemActions>
    </template>
  </ItemRoot>
</template>
