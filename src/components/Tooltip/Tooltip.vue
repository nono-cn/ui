<script setup lang="ts">
import { TooltipContent, Tooltip as TooltipRoot, TooltipTrigger } from '@ui-sdk/vue/tooltip'
import { useUi } from '@/composables/useUi'
import { tooltipUiExclude } from '@/components/Tooltip/exclude'
import type { TooltipContentState, TooltipProps } from '@/components/Tooltip/types'
import { tooltipContentVariants } from '@/components/Tooltip/variants'
import Primitive from '@/components/Primitive/Primitive'

defineOptions({ inheritAttrs: false })

const props = defineProps<TooltipProps>()

function contentProps(attrs: Record<string, unknown>, state: TooltipContentState) {
  return useUi({
    base: [{ class: tooltipContentVariants() }, attrs],
    ui: props.ui?.content?.(state),
    exclude: tooltipUiExclude.content,
  })
}
</script>

<template>
  <TooltipRoot>
    <TooltipTrigger>
      <template #render="{ props: attrs }">
        <Primitive as-child v-bind="attrs">
          <slot />
        </Primitive>
      </template>
    </TooltipTrigger>
    <TooltipContent>
      <template #render="{ props: attrs, state, children }">
        <div data-ui="tooltip-content" v-bind="contentProps(attrs, state)">
          <component :is="children" />
        </div>
      </template>
      <template #default>{{ text }}</template>
    </TooltipContent>
  </TooltipRoot>
</template>
