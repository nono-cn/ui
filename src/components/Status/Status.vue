<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { StatusPing, StatusRoot } from '@/components/Status/anatomy'
import { statusDefaults, statusSizes } from '@/components/Status/constants'
import { statusUiExclude } from '@/components/Status/exclude'
import type { StatusProps, StatusSlots } from '@/components/Status/types'
import {
  statusIconVariants,
  statusPingVariants,
  statusVariants,
} from '@/components/Status/variants'
import Icon from '@/components/Icon/Icon.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<StatusProps>(), {
  color: statusDefaults.color,
  size: statusDefaults.size,
  pulse: statusDefaults.pulse,
})

defineSlots<StatusSlots>()
const attrs = useAttrs()

const rootProps = computed(() => {
  const ui = useUi({
    base: [
      {
        class: statusVariants({ size: oneOf(props.size, statusSizes, statusDefaults.size) }),
        style: getColorVariables(props.color, 'status', statusDefaults.color),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: statusUiExclude.root,
  })
  const labelled = ui['aria-label'] != null || ui['aria-labelledby'] != null

  return {
    ...(labelled ? { role: 'img' } : { 'aria-hidden': 'true' as const }),
    ...ui,
  }
})

const pingProps = computed(() =>
  useUi({
    base: { class: statusPingVariants() },
    ui: props.ui?.ping?.(),
    exclude: statusUiExclude.ping,
  }),
)

const iconProps = computed(() => ({
  ...useUi({
    base: { class: statusIconVariants() },
    ui: props.ui?.icon?.(),
    exclude: statusUiExclude.icon,
  }),
  name: props.icon!,
}))
</script>

<template>
  <StatusRoot data-ui="status-root" v-bind="rootProps">
    <StatusPing v-if="pulse" data-ui="status-ping" v-bind="pingProps" />
    <slot>
      <Icon v-if="icon" data-ui="status-icon" v-bind="iconProps" />
    </slot>
  </StatusRoot>
</template>
