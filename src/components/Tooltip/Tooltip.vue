<script setup lang="ts">
import { TooltipContent, Tooltip as TooltipRoot, TooltipTrigger } from '@ui-sdk/vue/tooltip'
import { useUi } from '@/composables/useUi'
import { tooltipUiExclude } from '@/components/Tooltip/exclude'
import type { TooltipContentState, TooltipProps, TooltipSlots } from '@/components/Tooltip/types'
import { tooltipContentVariants } from '@/components/Tooltip/variants'
import Primitive from '@/components/Primitive/Primitive'
import { mergeProps } from 'vue'

defineOptions({ inheritAttrs: false })

const props = defineProps<TooltipProps>()
defineSlots<TooltipSlots>()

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
      <template #render="{ props: partAttrs, state }">
        <Primitive as-child v-bind="mergeProps(partAttrs, $attrs)">
          <slot :state="state" :props="partAttrs"></slot>
        </Primitive>
      </template>
    </TooltipTrigger>
    <TooltipContent>
      <template #render="{ props: partAttrs, state, children }">
        <div data-ui="tooltip-content" v-bind="contentProps(partAttrs, state)">
          <component :is="children" />
        </div>
      </template>
      <template #default="{ state }">
        <slot name="content" :state="state">{{ text }}</slot>
      </template>
    </TooltipContent>
  </TooltipRoot>
</template>
