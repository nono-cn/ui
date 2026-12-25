<script setup lang="ts">
import { AvatarFallback, Avatar as AvatarRoot, AvatarImage } from '@ui-sdk/vue/avatar'
import { computed, useAttrs } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { avatarDefaults, avatarSizes, avatarVariantNames } from '@/components/Avatar/constants'
import { avatarUiExclude } from '@/components/Avatar/exclude'
import type {
  AvatarEmits,
  AvatarLoadingStatus,
  AvatarLoadingStatusChangeDetails,
  AvatarProps,
  AvatarSlots,
} from '@/components/Avatar/types'
import {
  avatarFallbackVariants,
  avatarIconVariants,
  avatarImageVariants,
  avatarVariants,
} from '@/components/Avatar/variants'
import { useAvatarGroup } from '@/components/AvatarGroup/context'
import Children from '@/components/Children/Children'
import Icon from '@/components/Icon/Icon.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<AvatarProps>(), {
  variant: undefined,
  color: undefined,
  size: avatarDefaults.size,
  icon: avatarDefaults.icon,
  delay: avatarDefaults.delay,
  as: avatarDefaults.as,
})

const emit = defineEmits<AvatarEmits>()
defineSlots<AvatarSlots>()
const attrs = useAttrs()
const avatarGroup = useAvatarGroup()

const initials = computed(() => props.text?.trim())
const variant = computed(() =>
  oneOf(props.variant ?? avatarGroup?.variant(), avatarVariantNames, avatarDefaults.variant),
)
const color = computed(() => props.color || avatarGroup?.color() || avatarDefaults.color)

const imageProps = computed(() =>
  useUi({
    base: { class: avatarImageVariants(), alt: '', src: props.image },
    ui: props.ui?.image?.(),
    exclude: avatarUiExclude.image,
  }),
)

const fallbackProps = computed(() => ({
  ...useUi({
    base: {
      class: avatarFallbackVariants({
        variant: variant.value,
      }),
    },
    ui: props.ui?.fallback?.(),
    exclude: avatarUiExclude.fallback,
  }),
  delay: props.delay,
}))

const textProps = computed(() =>
  useUi({ base: { 'aria-hidden': 'true' }, ui: props.ui?.text?.(), exclude: avatarUiExclude.text }),
)

const iconProps = computed(() => ({
  ...useUi({
    base: { class: avatarIconVariants() },
    ui: props.ui?.icon?.(),
    exclude: avatarUiExclude.icon,
  }),
  name: props.icon || avatarDefaults.icon,
}))

const rootAttrs = computed(() =>
  useUi({
    base: [
      {
        class: avatarVariants({
          size: avatarGroup
            ? avatarGroup.size()
            : oneOf(props.size, avatarSizes, avatarDefaults.size),
        }),
        style: getColorVariables(color.value, 'avatar', avatarDefaults.color),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: avatarUiExclude.root,
  }),
)

const hasOwnRole = computed(
  () => typeof props.as !== 'string' || ['a', 'button'].includes(props.as),
)

const isNamed = computed(() =>
  Boolean(rootAttrs.value['aria-label'] || rootAttrs.value['aria-labelledby']),
)

const rootProps = computed(() => ({
  ...rootAttrs.value,
  role:
    (rootAttrs.value.role as string | undefined) ??
    (isNamed.value && !hasOwnRole.value ? 'img' : undefined),
  onLoadingStatusChange: (status: AvatarLoadingStatus, details: AvatarLoadingStatusChangeDetails) =>
    emit('loadingStatusChange', status, details),
}))
</script>

<template>
  <AvatarRoot data-ui="avatar-root" v-bind="rootProps">
    <template #render="{ props: partAttrs, children }">
      <Children :as="as" :children="children" v-bind="partAttrs" />
    </template>
    <AvatarImage v-if="image" data-ui="avatar-image" v-bind="imageProps" />
    <AvatarFallback data-ui="avatar-fallback" v-bind="fallbackProps">
      <slot>
        <span v-if="initials" data-ui="avatar-text" v-bind="textProps">{{ initials }}</span>
        <Icon v-else data-ui="avatar-icon" v-bind="iconProps" />
      </slot>
    </AvatarFallback>
  </AvatarRoot>
</template>
