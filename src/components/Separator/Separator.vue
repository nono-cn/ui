<script setup lang="ts">
import { Separator as SeparatorRoot } from '@ui-sdk/vue/separator'
import { computed, useAttrs } from 'vue'
import { getColorToken, getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import {
  separatorDefaults,
  separatorOrientations,
  separatorPositions,
  separatorSizes,
  separatorTypes,
} from '@/components/Separator/constants'
import { separatorUiExclude } from '@/components/Separator/exclude'
import type { SeparatorProps, SeparatorSlots } from '@/components/Separator/types'
import { separatorLabelVariants, separatorVariants } from '@/components/Separator/variants'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<SeparatorProps>(), {
  orientation: separatorDefaults.orientation,
  decorative: separatorDefaults.decorative,
  type: separatorDefaults.type,
  size: separatorDefaults.size,
  position: separatorDefaults.position,
})

const slots = defineSlots<SeparatorSlots>()
const attrs = useAttrs()

const orientation = computed(() =>
  oneOf(props.orientation, separatorOrientations, separatorDefaults.orientation),
)
const size = computed(() => oneOf(props.size, separatorSizes, separatorDefaults.size))
const hasLabel = () => Boolean(props.label || slots.default)

const color = computed(() => getColorToken(props.color, ''))

const labelProps = computed(() =>
  useUi({
    base: {
      class: separatorLabelVariants({ orientation: orientation.value, size: size.value }),
    },
    ui: props.ui?.label?.(),
    exclude: separatorUiExclude.label,
  }),
)

const rootProps = computed(() => ({
  ...useUi({
    base: [
      {
        class: separatorVariants({
          orientation: orientation.value,
          type: oneOf(props.type, separatorTypes, separatorDefaults.type),
          size: size.value,
          position: oneOf(props.position, separatorPositions, separatorDefaults.position),
        }),
        style: color.value ? getColorVariables(color.value, 'separator', color.value) : {},
        'aria-label': props.decorative ? undefined : props.label || undefined,
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: separatorUiExclude.root,
  }),
  orientation: orientation.value,
  decorative: props.decorative,
}))
</script>

<template>
  <SeparatorRoot data-ui="separator-root" v-bind="rootProps">
    <span v-if="hasLabel()" data-ui="separator-label" v-bind="labelProps">
      <slot>{{ label }}</slot>
    </span>
  </SeparatorRoot>
</template>
