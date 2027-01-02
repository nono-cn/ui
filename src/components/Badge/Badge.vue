<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { BadgeRoot } from '@/components/Badge/anatomy'
import { badgeDefaults, badgeSizes, badgeVariantNames } from '@/components/Badge/constants'
import { badgeUiExclude } from '@/components/Badge/exclude'
import type { BadgeProps, BadgeSlots } from '@/components/Badge/types'
import {
  badgeBoxVariants,
  badgeIconVariants,
  badgeLabelVariants,
  badgeVariants,
} from '@/components/Badge/variants'
import Icon from '@/components/Icon/Icon.vue'

defineOptions({ inheritAttrs: false })

const props = defineProps<BadgeProps>()
const slots = defineSlots<BadgeSlots>()
const attrs = useAttrs()

const size = computed(() => oneOf(props.size, badgeSizes, badgeDefaults.size))
const hasLeading = () => Boolean(props.icon || slots.leading)
const hasTrailing = () => Boolean(props.trailingIcon || slots.trailing)
const hasLabel = () => Boolean(props.label || props.label === 0 || slots.default)

const rootProps = () =>
  useUi({
    base: [
      {
        class: badgeVariants({
          size: size.value,
          variant: oneOf(props.variant, badgeVariantNames, badgeDefaults.variant),
        }),
        style: getColorVariables(props.color, 'badge', badgeDefaults.color),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: badgeUiExclude.root,
  })

const leadingProps = () =>
  useUi({
    base: { class: badgeBoxVariants({ size: size.value }) },
    ui: props.ui?.leading?.(),
    exclude: badgeUiExclude.leading,
  })

const iconProps = () => ({
  ...useUi({
    base: { class: badgeIconVariants() },
    ui: props.ui?.icon?.(),
    exclude: badgeUiExclude.icon,
  }),
  name: props.icon!,
})

const labelProps = () =>
  useUi({
    base: { class: badgeLabelVariants() },
    ui: props.ui?.label?.(),
    exclude: badgeUiExclude.label,
  })

const trailingProps = () =>
  useUi({
    base: { class: badgeBoxVariants({ size: size.value }) },
    ui: props.ui?.trailing?.(),
    exclude: badgeUiExclude.trailing,
  })

const trailingIconProps = () => ({
  ...useUi({
    base: { class: badgeIconVariants() },
    ui: props.ui?.trailingIcon?.(),
    exclude: badgeUiExclude.trailingIcon,
  }),
  name: props.trailingIcon!,
})
</script>

<template>
  <BadgeRoot data-ui="badge-root" v-bind="rootProps()">
    <span v-if="hasLeading()" data-ui="badge-leading" v-bind="leadingProps()">
      <slot name="leading">
        <Icon v-if="icon" data-ui="badge-icon" v-bind="iconProps()" />
      </slot>
    </span>
    <span v-if="hasLabel()" data-ui="badge-label" v-bind="labelProps()">
      <slot>{{ label }}</slot>
    </span>
    <span v-if="hasTrailing()" data-ui="badge-trailing" v-bind="trailingProps()">
      <slot name="trailing">
        <Icon v-if="trailingIcon" data-ui="badge-trailing-icon" v-bind="trailingIconProps()" />
      </slot>
    </span>
  </BadgeRoot>
</template>
