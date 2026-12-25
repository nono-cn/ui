<script setup lang="ts">
import { Comment, computed, Fragment, Text, useAttrs, type VNode } from 'vue'
import { oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { AvatarGroupRoot } from '@/components/AvatarGroup/anatomy'
import { avatarGroupDefaults, avatarGroupSizes } from '@/components/AvatarGroup/constants'
import { provideAvatarGroup } from '@/components/AvatarGroup/context'
import { avatarGroupUiExclude } from '@/components/AvatarGroup/exclude'
import type {
  AvatarGroupOverflowContext,
  AvatarGroupProps,
  AvatarGroupSlots,
} from '@/components/AvatarGroup/types'
import { avatarGroupVariants } from '@/components/AvatarGroup/variants'
import { avatarVariantNames } from '@/components/Avatar/constants'
import Avatar from '@/components/Avatar/Avatar.vue'
import { useLocale } from '@/i18n/useLocale'

type Entry =
  | { type: 'node'; key: string; node: VNode }
  | { type: 'overflow'; key: symbol; context: AvatarGroupOverflowContext }

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<AvatarGroupProps>(), {
  variant: avatarGroupDefaults.variant,
  color: avatarGroupDefaults.color,
  size: avatarGroupDefaults.size,
})

const slots = defineSlots<AvatarGroupSlots>()
const attrs = useAttrs()
const { t } = useLocale()

const size = computed(() => oneOf(props.size, avatarGroupSizes, avatarGroupDefaults.size))
const limit = computed(() =>
  Number.isFinite(props.max) ? Math.max(0, Math.floor(props.max!)) : Infinity,
)
const overflowKey = Symbol('overflow')

provideAvatarGroup({
  variant: () => oneOf(props.variant, avatarVariantNames, avatarGroupDefaults.variant),
  color: () => props.color || avatarGroupDefaults.color,
  size: () => size.value,
})

function avatarNodes(nodes: VNode[], prefix = ''): Entry[] {
  return nodes.flatMap((node, index): Entry[] => {
    const key = `${prefix}${String(node.key ?? index)}`
    if (node.type === Fragment) return avatarNodes(node.children as VNode[], `${key}/`)
    if (node.type === Comment || node.type === Text) return []
    return [{ type: 'node', key, node }]
  })
}

function entries(): Entry[] {
  const avatars = avatarNodes((slots.default?.() ?? []) as VNode[])
  const count = avatars.length - limit.value
  if (count <= 0) return avatars

  return [
    ...avatars.slice(0, limit.value),
    { type: 'overflow', key: overflowKey, context: { count } },
  ]
}

const rootProps = computed(() =>
  useUi({
    base: [{ role: 'group', class: avatarGroupVariants({ size: size.value }) }, attrs],
    ui: props.ui?.root?.(),
    exclude: avatarGroupUiExclude.root,
  }),
)

function overflowProps(context: AvatarGroupOverflowContext) {
  return {
    ...useUi({
      base: { 'aria-label': t('moreCount', { count: context.count }) },
      ui: props.ui?.overflow?.(context),
      exclude: avatarGroupUiExclude.overflow,
    }),
    text: `+${context.count}`,
  }
}
</script>

<template>
  <AvatarGroupRoot data-ui="avatar-group-root" v-bind="rootProps">
    <template v-for="entry in entries()" :key="entry.key">
      <component :is="entry.node" v-if="entry.type === 'node'" />
      <slot v-else name="overflow" v-bind="entry.context">
        <Avatar data-ui="avatar-group-overflow" v-bind="overflowProps(entry.context)" />
      </slot>
    </template>
  </AvatarGroupRoot>
</template>
