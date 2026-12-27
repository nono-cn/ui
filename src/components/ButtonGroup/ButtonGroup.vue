<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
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

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<ButtonGroupProps>(), {
  size: buttonGroupDefaults.size,
  orientation: buttonGroupDefaults.orientation,
})

defineSlots<ButtonGroupSlots>()
const attrs = useAttrs()

const orientation = computed(() =>
  oneOf(props.orientation, buttonGroupOrientations, buttonGroupDefaults.orientation),
)

provideButtonGroup({
  size: () => oneOf(props.size, buttonGroupSizes, buttonGroupDefaults.size),
})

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
    <slot />
  </ButtonGroupRoot>
</template>
