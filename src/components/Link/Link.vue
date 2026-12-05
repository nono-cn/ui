<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { cn } from '@/composables/cn'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { buttonSizes, buttonVariantNames } from '@/components/Button/constants'
import {
  buttonIconVariants,
  buttonLeadingVariants,
  buttonTrailingVariants,
  buttonVariants,
} from '@/components/Button/variants'
import { LinkRoot } from '@/components/Link/anatomy'
import { linkDefaults } from '@/components/Link/constants'
import { linkUiExclude } from '@/components/Link/exclude'
import type { LinkProps, LinkSlots } from '@/components/Link/types'
import { linkIconSlotVariants, linkVariants } from '@/components/Link/variants'
import Icon from '@/components/Icon/Icon.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<LinkProps>(), {
  to: undefined,
  external: undefined,
  variant: undefined,
  color: linkDefaults.color,
  size: linkDefaults.size,
  square: undefined,
})

const slots = defineSlots<LinkSlots>()
const attrs = useAttrs()

const variant = computed(() =>
  props.variant === undefined ? undefined : oneOf(props.variant, buttonVariantNames, 'link'),
)
const size = computed(() => oneOf(props.size, buttonSizes, linkDefaults.size))
const hasLeading = computed(() => Boolean(props.icon || slots.leading))
const hasTrailing = computed(() => Boolean(props.trailingIcon || slots.trailing))
const hasLabel = computed(() => Boolean(props.label || slots.default))
const square = computed(
  () => props.square ?? (!hasLabel.value && (hasLeading.value || hasTrailing.value)),
)

const rootProps = computed(() => ({
  ...useUi({
    base: [
      variant.value
        ? {
            class: cn(
              'no-underline',
              buttonVariants({
                size: size.value,
                variant: variant.value,
                block: props.block,
                square: square.value,
              }),
            ),
            style: getColorVariables(props.color, 'button', linkDefaults.color),
          }
        : {
            class: linkVariants(),
            style: getColorVariables(props.color, 'link', linkDefaults.color),
          },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: linkUiExclude.root,
  }),
  to: props.to,
  href: props.href,
  external: props.external,
  replace: props.replace,
  exact: props.exact,
  disabled: props.disabled,
}))

const leadingProps = computed(() =>
  useUi({
    base: {
      class: variant.value ? buttonLeadingVariants({ size: size.value }) : linkIconSlotVariants(),
    },
    ui: props.ui?.leading?.(),
    exclude: linkUiExclude.leading,
  }),
)

const leadingIconProps = computed(() => ({
  ...useUi({
    base: { class: buttonIconVariants() },
    ui: props.ui?.leadingIcon?.(),
    exclude: linkUiExclude.leadingIcon,
  }),
  name: props.icon!,
}))

const labelProps = computed(() =>
  useUi({ base: {}, ui: props.ui?.label?.(), exclude: linkUiExclude.label }),
)

const trailingProps = computed(() =>
  useUi({
    base: {
      class: variant.value ? buttonTrailingVariants({ size: size.value }) : linkIconSlotVariants(),
    },
    ui: props.ui?.trailing?.(),
    exclude: linkUiExclude.trailing,
  }),
)

const trailingIconProps = computed(() => ({
  ...useUi({
    base: { class: buttonIconVariants() },
    ui: props.ui?.trailingIcon?.(),
    exclude: linkUiExclude.trailingIcon,
  }),
  name: props.trailingIcon!,
}))
</script>

<template>
  <LinkRoot data-ui="link-root" v-bind="rootProps">
    <span v-if="hasLeading" data-ui="link-leading" v-bind="leadingProps">
      <slot name="leading">
        <Icon v-if="icon" data-ui="link-leading-icon" v-bind="leadingIconProps" />
      </slot>
    </span>
    <span v-if="hasLabel" data-ui="link-label" v-bind="labelProps">
      <slot>{{ label }}</slot>
    </span>
    <span v-if="hasTrailing" data-ui="link-trailing" v-bind="trailingProps">
      <slot name="trailing">
        <Icon v-if="trailingIcon" data-ui="link-trailing-icon" v-bind="trailingIconProps" />
      </slot>
    </span>
  </LinkRoot>
</template>
