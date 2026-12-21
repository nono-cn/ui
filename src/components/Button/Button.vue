<script setup lang="ts">
import { Button as ButtonRoot } from '@ui-sdk/vue/button'
import { computed, useAttrs } from 'vue'
import { cn } from '@/composables/cn'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { buttonDefaults, buttonSizes, buttonVariantNames } from '@/components/Button/constants'
import { buttonUiExclude } from '@/components/Button/exclude'
import { useButtonGroup } from '@/components/ButtonGroup/context'
import type { ButtonProps, ButtonSlots } from '@/components/Button/types'
import {
  buttonIconVariants,
  buttonLeadingVariants,
  buttonTrailingVariants,
  buttonVariants,
} from '@/components/Button/variants'
import Icon from '@/components/Icon/Icon.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<ButtonProps>(), {
  variant: buttonDefaults.variant,
  color: buttonDefaults.color,
  size: undefined,
  square: undefined,
  type: undefined,
  onClick: undefined,
  pendingAnnouncement: undefined,
})

const slots = defineSlots<ButtonSlots>()
const attrs = useAttrs()

const buttonGroup = useButtonGroup()

const size = computed(() =>
  buttonGroup ? buttonGroup.size() : oneOf(props.size, buttonSizes, buttonDefaults.size),
)
const hasLeading = () => Boolean(props.icon || slots.leading)
const hasTrailing = () => Boolean(props.trailingIcon || slots.trailing)
const hasLabel = () => Boolean(props.label || slots.default)
const square = () => props.square ?? (!hasLabel() && (hasLeading() || hasTrailing()))

const leadingProps = computed(() =>
  useUi({
    base: { class: buttonLeadingVariants({ size: size.value }) },
    ui: props.ui?.leading?.(),
    exclude: buttonUiExclude.leading,
  }),
)

const trailingProps = computed(() =>
  useUi({
    base: { class: buttonTrailingVariants({ size: size.value }) },
    ui: props.ui?.trailing?.(),
    exclude: buttonUiExclude.trailing,
  }),
)

const labelProps = computed(() =>
  useUi({
    base: {},
    ui: props.ui?.label?.(),
    exclude: buttonUiExclude.label,
  }),
)

const loadingIconProps = computed(() => ({
  ...useUi({
    base: { class: cn(buttonIconVariants(), 'animate-spin') },
    ui: props.ui?.loadingIcon?.(),
    exclude: buttonUiExclude.loadingIcon,
  }),
  name: 'spinner' as const,
}))

const iconProps = computed(() => ({
  ...useUi({
    base: { class: buttonIconVariants() },
    ui: props.ui?.icon?.(),
    exclude: buttonUiExclude.icon,
  }),
  name: props.icon!,
}))

const trailingIconProps = computed(() => ({
  ...useUi({
    base: { class: buttonIconVariants() },
    ui: props.ui?.trailingIcon?.(),
    exclude: buttonUiExclude.trailingIcon,
  }),
  name: props.trailingIcon!,
}))

const rootProps = () => ({
  ...useUi({
    base: [
      {
        class: buttonVariants({
          size: size.value,
          variant: oneOf(props.variant, buttonVariantNames, buttonDefaults.variant),
          block: props.block,
          square: square(),
        }),
        style: getColorVariables(props.color, 'button', buttonDefaults.color),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: buttonUiExclude.root,
  }),
  disabled: props.disabled,
  focusableWhenDisabled: props.focusableWhenDisabled,
  type: props.type,
  pendingAnnouncement: props.pendingAnnouncement,
  onClick: props.onClick,
})
</script>

<template>
  <ButtonRoot v-slot="{ state }" data-ui="button-root" v-bind="rootProps()">
    <span v-if="hasLeading() || state.pending" data-ui="button-leading" v-bind="leadingProps">
      <slot v-if="state.pending" name="loading">
        <Icon data-ui="button-loading-icon" v-bind="loadingIconProps" />
      </slot>
      <slot v-else name="leading">
        <Icon v-if="icon" data-ui="button-icon" v-bind="iconProps" />
      </slot>
    </span>
    <span v-if="hasLabel()" data-ui="button-label" v-bind="labelProps">
      <slot>{{ label }}</slot>
    </span>
    <span v-if="hasTrailing()" data-ui="button-trailing" v-bind="trailingProps">
      <slot name="trailing">
        <Icon v-if="trailingIcon" data-ui="button-trailing-icon" v-bind="trailingIconProps" />
      </slot>
    </span>
  </ButtonRoot>
</template>
