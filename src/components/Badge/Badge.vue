<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { BadgeRoot } from '@/components/Badge/anatomy'
import { badgeDefaults, badgeSizes, badgeVariantNames } from '@/components/Badge/constants'
import { badgeUiExclude } from '@/components/Badge/exclude'
import type { BadgeProps, BadgeSlots } from '@/components/Badge/types'
import {
  badgeIconVariants,
  badgeLeadingVariants,
  badgeTrailingVariants,
  badgeVariants,
} from '@/components/Badge/variants'
import Icon from '@/components/Icon/Icon.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<BadgeProps>(), {
  variant: badgeDefaults.variant,
  color: badgeDefaults.color,
  size: badgeDefaults.size,
})

const slots = defineSlots<BadgeSlots>()
const attrs = useAttrs()

const size = computed(() => oneOf(props.size, badgeSizes, badgeDefaults.size))
const hasLeading = computed(() => Boolean(props.icon || slots.leading))
const hasTrailing = computed(() => Boolean(props.trailingIcon || slots.trailing))
const hasLabel = computed(() => Boolean(props.label || slots.default))

const rootProps = computed(() =>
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
  }),
)

const leadingProps = computed(() =>
  useUi({
    base: { class: badgeLeadingVariants({ size: size.value }) },
    ui: props.ui?.leading?.(),
    exclude: badgeUiExclude.leading,
  }),
)

const leadingIconProps = computed(() => ({
  ...useUi({
    base: { class: badgeIconVariants() },
    ui: props.ui?.leadingIcon?.(),
    exclude: badgeUiExclude.leadingIcon,
  }),
  name: props.icon!,
}))

const labelProps = computed(() =>
  useUi({ base: {}, ui: props.ui?.label?.(), exclude: badgeUiExclude.label }),
)

const trailingProps = computed(() =>
  useUi({
    base: { class: badgeTrailingVariants({ size: size.value }) },
    ui: props.ui?.trailing?.(),
    exclude: badgeUiExclude.trailing,
  }),
)

const trailingIconProps = computed(() => ({
  ...useUi({
    base: { class: badgeIconVariants() },
    ui: props.ui?.trailingIcon?.(),
    exclude: badgeUiExclude.trailingIcon,
  }),
  name: props.trailingIcon!,
}))
</script>

<template>
  <BadgeRoot data-ui="badge-root" v-bind="rootProps">
    <span v-if="hasLeading" data-ui="badge-leading" v-bind="leadingProps">
      <slot name="leading">
        <Icon v-if="icon" data-ui="badge-leading-icon" v-bind="leadingIconProps" />
      </slot>
    </span>
    <span v-if="hasLabel" data-ui="badge-label" v-bind="labelProps">
      <slot>{{ label }}</slot>
    </span>
    <span v-if="hasTrailing" data-ui="badge-trailing" v-bind="trailingProps">
      <slot name="trailing">
        <Icon v-if="trailingIcon" data-ui="badge-trailing-icon" v-bind="trailingIconProps" />
      </slot>
    </span>
  </BadgeRoot>
</template>
