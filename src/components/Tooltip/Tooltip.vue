<script setup lang="ts">
import {
  createTooltipController,
  TooltipArrow,
  TooltipContent,
  Tooltip as TooltipRoot,
  TooltipShortcut,
  TooltipTrigger,
} from '@ui-sdk/vue/tooltip'
import { oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import {
  tooltipAligns,
  tooltipDefaults,
  tooltipSides,
  tooltipTypes,
} from '@/components/Tooltip/constants'
import { tooltipUiExclude } from '@/components/Tooltip/exclude'
import type {
  TooltipArrowState,
  TooltipContentState,
  TooltipEmits,
  TooltipExpose,
  TooltipOpenChangeDetails,
  TooltipProps,
  TooltipShortcutState,
  TooltipSlots,
} from '@/components/Tooltip/types'
import { tooltipArrowVariants, tooltipContentVariants } from '@/components/Tooltip/variants'
import Kbd from '@/components/Kbd/Kbd.vue'
import Primitive from '@/components/Primitive/Primitive'
import { mergeProps } from 'vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<TooltipProps>(), {
  open: undefined,
  defaultOpen: undefined,
  closeOnPress: undefined,
  side: tooltipDefaults.side,
  align: tooltipDefaults.align,
})
const emit = defineEmits<TooltipEmits>()
defineSlots<TooltipSlots>()

const controller = createTooltipController()

const rootProps = () => ({
  open: props.open,
  defaultOpen: props.defaultOpen,
  delay: props.delay,
  closeDelay: props.closeDelay,
  disabled: props.disabled,
  toggleable: props.toggleable,
  closeOnPress: props.closeOnPress,
  type: tooltipTypes.find((type) => type === props.type),
  shortcut: props.shortcut,
  container: props.container,
  controller,
  'onUpdate:open': (open: boolean) => emit('update:open', open),
  onOpenChange: (open: boolean, details: TooltipOpenChangeDetails) =>
    emit('openChange', open, details),
  onOpenChangeComplete: (open: boolean) => emit('openChangeComplete', open),
})

const positionProps = () => ({
  side: oneOf(props.side, tooltipSides, tooltipDefaults.side),
  align: oneOf(props.align, tooltipAligns, tooltipDefaults.align),
  sideOffset: props.sideOffset ?? (props.arrow ? 8 : undefined),
  alignOffset: props.alignOffset,
  collisionPadding: props.collisionPadding,
  arrowPadding: props.arrowPadding,
  anchor: props.anchor,
})

function contentProps(attrs: Record<string, unknown>, state: TooltipContentState) {
  return useUi({
    base: [{ class: tooltipContentVariants() }, attrs],
    ui: props.ui?.content?.(state),
    exclude: tooltipUiExclude.content,
  })
}

function shortcutProps(attrs: Record<string, unknown>, state: TooltipShortcutState) {
  return useUi({
    base: attrs,
    ui: props.ui?.shortcut?.(state),
    exclude: tooltipUiExclude.shortcut,
  })
}

function arrowProps(attrs: Record<string, unknown>, state: TooltipArrowState) {
  return useUi({
    base: [{ class: tooltipArrowVariants() }, attrs],
    ui: props.ui?.arrow?.(state),
    exclude: tooltipUiExclude.arrow,
  })
}

defineExpose<TooltipExpose>({
  setOpen: controller.setOpen,
  close: controller.close,
  toggle: controller.toggle,
  isOpen: controller.isOpen,
  focus: controller.focus,
})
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
    <TooltipContent v-bind="positionProps()">
      <template #render="{ props: partAttrs, state, children }">
        <div data-ui="tooltip-content" v-bind="contentProps(partAttrs, state)">
          <component :is="children" />
        </div>
      </template>
      <template #default="{ state }">
        <slot name="content" :state="state">{{ text }}</slot>
        <TooltipShortcut v-if="shortcut">
          <template #render="{ props: partAttrs, state: shortcutState }">
            <Primitive
              as-child
              data-ui="tooltip-shortcut"
              v-bind="shortcutProps(partAttrs, shortcutState)"
            >
              <slot name="shortcut" :state="shortcutState" :props="partAttrs">
                <Kbd size="sm" :shortcut="shortcut" />
              </slot>
            </Primitive>
          </template>
        </TooltipShortcut>
        <TooltipArrow v-if="arrow">
          <template #render="{ props: partAttrs, state: arrowState }">
            <div data-ui="tooltip-arrow" v-bind="arrowProps(partAttrs, arrowState)" />
          </template>
        </TooltipArrow>
      </template>
    </TooltipContent>
  </TooltipRoot>
</template>
