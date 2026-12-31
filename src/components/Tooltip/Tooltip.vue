<script setup lang="ts">
import {
  createTooltipController,
  Tooltip as TooltipRoot,
  TooltipArrow,
  TooltipContent,
  TooltipShortcut,
  TooltipTrigger,
} from '@ui-sdk/vue/tooltip'
import { computed } from 'vue'
import { oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { tooltipAligns, tooltipDefaults, tooltipSides } from '@/components/Tooltip/constants'
import { tooltipUiExclude } from '@/components/Tooltip/exclude'
import type {
  TooltipContentState,
  TooltipEmits,
  TooltipExpose,
  TooltipOpenChangeDetails,
  TooltipProps,
  TooltipSlots,
} from '@/components/Tooltip/types'
import { tooltipArrowVariants, tooltipContentVariants } from '@/components/Tooltip/variants'
import Children from '@/components/Children/Children'
import Kbd from '@/components/Kbd/Kbd.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<TooltipProps>(), {
  open: undefined,
  closeOnPress: undefined,
  side: tooltipDefaults.side,
  align: tooltipDefaults.align,
})

const emit = defineEmits<TooltipEmits>()
defineSlots<TooltipSlots>()

const controller = createTooltipController()

const rootProps = computed(() => ({
  open: props.open,
  defaultOpen: props.defaultOpen,
  delay: props.delay,
  closeDelay: props.closeDelay,
  disabled: props.disabled,
  toggleable: props.toggleable,
  closeOnPress: props.closeOnPress,
  type: props.type,
  shortcut: props.shortcut,
  container: props.container,
  controller,
  'onUpdate:open': (open: boolean) => emit('update:open', open),
  onOpenChange: (open: boolean, details: TooltipOpenChangeDetails) =>
    emit('openChange', open, details),
  onOpenChangeComplete: (open: boolean) => emit('openChangeComplete', open),
}))

function triggerProps(attrs: Record<string, unknown>) {
  return Object.fromEntries(Object.entries(attrs).filter(([key]) => key !== 'type'))
}

const positionProps = computed(() => ({
  side: oneOf(props.side, tooltipSides, tooltipDefaults.side),
  align: oneOf(props.align, tooltipAligns, tooltipDefaults.align),
  sideOffset: props.sideOffset ?? (props.arrow ? 8 : undefined),
  alignOffset: props.alignOffset,
  collisionPadding: props.collisionPadding,
  arrowPadding: props.arrowPadding,
  anchor: props.anchor,
}))

function contentProps(attrs: Record<string, unknown>, state: TooltipContentState) {
  return useUi({
    base: [{ class: tooltipContentVariants() }, attrs],
    ui: props.ui?.content?.(state),
    exclude: tooltipUiExclude.content,
  })
}

function shortcutProps(attrs: Record<string, unknown>, state: TooltipContentState) {
  return useUi({ base: attrs, ui: props.ui?.shortcut?.(state), exclude: tooltipUiExclude.shortcut })
}

function arrowProps(state: TooltipContentState) {
  return useUi({
    base: { class: tooltipArrowVariants() },
    ui: props.ui?.arrow?.(state),
    exclude: tooltipUiExclude.arrow,
  })
}

defineExpose<TooltipExpose>({
  setOpen: (open, options) => controller.setOpen(open, options),
  close: (options) => controller.close(options),
  toggle: (options) => controller.toggle(options),
  isOpen: () => controller.isOpen(),
  focus: () => controller.focus(),
})
</script>

<template>
  <TooltipRoot v-bind="rootProps">
    <TooltipTrigger>
      <template #render="{ props: attrs, state }">
        <Children as-child v-bind="triggerProps(attrs)">
          <slot :open="state.open" />
        </Children>
      </template>
    </TooltipTrigger>
    <TooltipContent v-bind="positionProps">
      <template #render="{ props: attrs, state, children }">
        <div data-ui="tooltip-content" v-bind="contentProps(attrs, state)">
          <component :is="children" />
        </div>
      </template>
      <template #default="{ state }">
        <slot name="content" :open="state.open">{{ text }}</slot>
        <TooltipShortcut v-if="shortcut">
          <template #render="{ props: attrs, state: shortcutState }">
            <Children as-child data-ui="tooltip-shortcut" v-bind="shortcutProps(attrs, state)">
              <slot name="shortcut" :text="shortcutState.text">
                <Kbd size="sm" :shortcut="shortcut" />
              </slot>
            </Children>
          </template>
        </TooltipShortcut>
        <TooltipArrow v-if="arrow" data-ui="tooltip-arrow" v-bind="arrowProps(state)" />
      </template>
    </TooltipContent>
  </TooltipRoot>
</template>
