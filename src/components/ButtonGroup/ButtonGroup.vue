<script setup lang="ts">
import { computed, Fragment, isVNode, useAttrs, type VNode } from 'vue'
import { oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import Button from '@/components/Button/Button.vue'
import { ButtonGroupRoot } from '@/components/ButtonGroup/anatomy'
import {
  buttonGroupDefaults,
  buttonGroupOrientations,
  buttonGroupSizes,
} from '@/components/ButtonGroup/constants'
import { provideButtonGroup } from '@/components/ButtonGroup/context'
import { buttonGroupUiExclude } from '@/components/ButtonGroup/exclude'
import type { ButtonGroupProps, ButtonGroupSlots } from '@/components/ButtonGroup/types'
import { buttonGroupVariants } from '@/components/ButtonGroup/variants'

interface Entry {
  key: string
  node: VNode
}

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<ButtonGroupProps>(), {
  size: buttonGroupDefaults.size,
  orientation: buttonGroupDefaults.orientation,
})

const slots = defineSlots<ButtonGroupSlots>()
const attrs = useAttrs()

const orientation = computed(() =>
  oneOf(props.orientation, buttonGroupOrientations, buttonGroupDefaults.orientation),
)

provideButtonGroup({
  size: () => oneOf(props.size, buttonGroupSizes, buttonGroupDefaults.size),
})

function buttonEntries(child: unknown, key = ''): Entry[] {
  if (Array.isArray(child)) {
    return child.flatMap((item, index) => {
      const itemKey = isVNode(item) && item.key != null ? `:${String(item.key)}` : `#${index}`
      return buttonEntries(item, key + itemKey)
    })
  }
  if (!isVNode(child)) return []
  if (child.type === Fragment) return buttonEntries(child.children, key)
  return child.type === Button ? [{ key, node: child }] : []
}

const rootProps = computed(() => ({
  ...useUi({
    base: [{ class: buttonGroupVariants({ orientation: orientation.value }) }, attrs],
    ui: props.ui?.root?.(),
    exclude: buttonGroupUiExclude.root,
  }),
  orientation: orientation.value,
}))
</script>

<template>
  <ButtonGroupRoot data-ui="button-group-root" v-bind="rootProps">
    <component
      :is="entry.node"
      v-for="entry in buttonEntries(slots.default?.())"
      :key="entry.key"
    />
  </ButtonGroupRoot>
</template>
