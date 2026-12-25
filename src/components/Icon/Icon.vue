<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { getColorToken, getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { IconRoot } from '@/components/Icon/anatomy'
import { iconDefaults, iconSizes } from '@/components/Icon/constants'
import { iconUiExclude } from '@/components/Icon/exclude'
import type { IconProps } from '@/components/Icon/types'
import { iconVariants } from '@/components/Icon/variants'
import { icons } from '@/icons'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<IconProps>(), {
  size: iconDefaults.size,
  color: iconDefaults.color,
  stroke: iconDefaults.stroke,
})

const attrs = useAttrs()

const node = computed(() => icons[props.name] ?? [])

const rootAttrs = computed(() => {
  const color = getColorToken(props.color, iconDefaults.color)
  const inherit = color === 'currentColor'
  const stroke = Number(props.stroke)

  return {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    'stroke-width': Number.isFinite(stroke) && stroke > 0 ? stroke : iconDefaults.stroke,
    'stroke-linecap': 'round' as const,
    'stroke-linejoin': 'round' as const,
    ...useUi({
      base: [
        {
          class: iconVariants({ size: oneOf(props.size, iconSizes, iconDefaults.size), inherit }),
          // No other fallback: a token the theme lacks leaves the text color.
          style: inherit ? {} : getColorVariables(color, 'icon', color),
        },
        attrs,
      ],
      ui: props.ui?.root?.(),
      exclude: iconUiExclude.root,
    }),
  }
})
</script>

<template>
  <IconRoot data-ui="icon-root" v-bind="rootAttrs">
    <component
      :is="tag"
      v-for="([tag, nodeAttrs], index) in node"
      :key="index"
      v-bind="nodeAttrs"
    />
  </IconRoot>
</template>
