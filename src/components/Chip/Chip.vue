<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { ChipContent, ChipIndicator, ChipRoot } from '@/components/Chip/anatomy'
import { chipDefaults, chipPositions, chipSizes } from '@/components/Chip/constants'
import { chipUiExclude } from '@/components/Chip/exclude'
import type { ChipProps, ChipSlots } from '@/components/Chip/types'
import {
  chipContentVariants,
  chipDotVariants,
  chipFilledVariants,
  chipIndicatorVariants,
  chipVariants,
} from '@/components/Chip/variants'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<ChipProps>(), {
  color: chipDefaults.color,
  size: chipDefaults.size,
  position: chipDefaults.position,
  show: chipDefaults.show,
  inset: chipDefaults.inset,
})

const slots = defineSlots<ChipSlots>()
const attrs = useAttrs()

const size = computed(() => oneOf(props.size, chipSizes, chipDefaults.size))
const filled = computed(() => Boolean(props.text || props.text === 0 || slots.indicator))

const rootProps = computed(() => ({
  ...useUi({
    base: [
      {
        class: chipVariants(),
        style: getColorVariables(props.color, 'chip', chipDefaults.color),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: chipUiExclude.root,
  }),
  show: props.show,
}))

const contentProps = computed(() =>
  useUi({
    base: { class: chipContentVariants() },
    ui: props.ui?.content?.(),
    exclude: chipUiExclude.content,
  }),
)

const indicatorProps = computed(() =>
  useUi({
    base: {
      class: [
        chipIndicatorVariants({
          size: size.value,
          position: oneOf(props.position, chipPositions, chipDefaults.position),
          inset: props.inset,
        }),
        filled.value ? chipFilledVariants({ size: size.value }) : chipDotVariants(),
      ],
    },
    ui: props.ui?.indicator?.(),
    exclude: chipUiExclude.indicator,
  }),
)
</script>

<template>
  <ChipRoot data-ui="chip-root" v-bind="rootProps">
    <ChipContent v-if="slots.default" data-ui="chip-content" v-bind="contentProps">
      <slot />
    </ChipContent>
    <ChipIndicator data-ui="chip-indicator" v-bind="indicatorProps">
      <slot name="indicator">{{ text }}</slot>
    </ChipIndicator>
  </ChipRoot>
</template>
