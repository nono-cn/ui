<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { getColorToken, getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import {
  iconTileDefaults,
  iconTileSizes,
  iconTileVariantNames,
} from '@/components/IconTile/constants'
import { iconTileUiExclude } from '@/components/IconTile/exclude'
import type { IconTileProps, IconTileSlots } from '@/components/IconTile/types'
import { iconTileVariants } from '@/components/IconTile/variants'
import { IconTileRoot } from '@/components/IconTile/anatomy'
import Icon from '@/components/Icon/Icon.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<IconTileProps>(), {
  variant: iconTileDefaults.variant,
  color: iconTileDefaults.color,
  size: iconTileDefaults.size,
})

defineSlots<IconTileSlots>()
const attrs = useAttrs()

const size = computed(() => oneOf(props.size, iconTileSizes, iconTileDefaults.size))

const iconProps = computed(() => ({
  ...useUi({
    base: {},
    ui: props.ui?.icon?.(),
    exclude: iconTileUiExclude.icon,
  }),
  name: props.icon!,
}))

const rootProps = computed(() =>
  useUi({
    base: [
      {
        class: iconTileVariants({
          size: size.value,
          variant: oneOf(props.variant, iconTileVariantNames, iconTileDefaults.variant),
          neutral: getColorToken(props.color, iconTileDefaults.color) === 'neutral',
        }),
        style: getColorVariables(props.color, 'icon-tile', iconTileDefaults.color),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: iconTileUiExclude.root,
  }),
)
</script>

<template>
  <IconTileRoot data-ui="icon-tile-root" v-bind="rootProps">
    <slot>
      <Icon v-if="icon" data-ui="icon-tile-icon" v-bind="iconProps" />
    </slot>
  </IconTileRoot>
</template>
