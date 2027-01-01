<script setup lang="ts">
import { TooltipContent, Tooltip as TooltipRoot, TooltipTrigger } from '@ui-sdk/vue/tooltip'
import { useUi } from '@/composables/useUi'
import { tooltipTypes } from '@/components/Tooltip/constants'
import { tooltipUiExclude } from '@/components/Tooltip/exclude'
import type {
  TooltipContentState,
  TooltipEmits,
  TooltipOpenChangeDetails,
  TooltipProps,
  TooltipSlots,
} from '@/components/Tooltip/types'
import { tooltipContentVariants } from '@/components/Tooltip/variants'
import Primitive from '@/components/Primitive/Primitive'
import { mergeProps } from 'vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<TooltipProps>(), {
  open: undefined,
  defaultOpen: undefined,
  closeOnPress: undefined,
})
const emit = defineEmits<TooltipEmits>()
defineSlots<TooltipSlots>()

const rootProps = () => ({
  open: props.open,
  defaultOpen: props.defaultOpen,
  delay: props.delay,
  closeDelay: props.closeDelay,
  disabled: props.disabled,
  toggleable: props.toggleable,
  closeOnPress: props.closeOnPress,
  type: tooltipTypes.find((type) => type === props.type),
  'onUpdate:open': (open: boolean) => emit('update:open', open),
  onOpenChange: (open: boolean, details: TooltipOpenChangeDetails) =>
    emit('openChange', open, details),
  onOpenChangeComplete: (open: boolean) => emit('openChangeComplete', open),
})

function contentProps(attrs: Record<string, unknown>, state: TooltipContentState) {
  return useUi({
    base: [{ class: tooltipContentVariants() }, attrs],
    ui: props.ui?.content?.(state),
    exclude: tooltipUiExclude.content,
  })
}
</script>

<template>
  <TooltipRoot v-bind="rootProps()">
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
