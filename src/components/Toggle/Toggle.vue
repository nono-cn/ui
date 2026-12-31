<script setup lang="ts">
import { createToggleController, Toggle as ToggleRoot } from '@ui-sdk/vue/toggle'
import { useAttrs } from 'vue'
import { oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { toggleDefaults, toggleVariantNames } from '@/components/Toggle/constants'
import { toggleUiExclude } from '@/components/Toggle/exclude'
import type {
  ToggleEmits,
  ToggleExpose,
  TogglePressedChangeDetails,
  ToggleProps,
  ToggleSlots,
} from '@/components/Toggle/types'
import Button from '@/components/Button/Button.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<ToggleProps>(), {
  modelValue: undefined,
  defaultValue: undefined,
  variant: toggleDefaults.variant,
  activeVariant: toggleDefaults.activeVariant,
  color: toggleDefaults.color,
  activeColor: toggleDefaults.activeColor,
  size: toggleDefaults.size,
  square: undefined,
})

const emit = defineEmits<ToggleEmits>()
const slots = defineSlots<ToggleSlots>()
const attrs = useAttrs()

const controller = createToggleController()

const rootProps = () => ({
  ...useUi({ base: attrs, ui: props.ui?.root?.(), exclude: toggleUiExclude.root }),
  pressed: props.modelValue,
  defaultPressed: props.defaultValue,
  value: props.value,
  'onUpdate:pressed': (value: boolean) => emit('update:modelValue', value),
  onPressedChange: (value: boolean, details: TogglePressedChangeDetails) =>
    emit('pressedChange', value, details),
  disabled: props.disabled,
  focusableWhenDisabled: props.focusableWhenDisabled,
  controller,
})

const buttonProps = (pressed: boolean) => ({
  label: props.label,
  variant: pressed
    ? oneOf(props.activeVariant, toggleVariantNames, toggleDefaults.activeVariant)
    : oneOf(props.variant, toggleVariantNames, toggleDefaults.variant),
  color: pressed ? props.activeColor : props.color,
  size: props.size,
  icon: props.icon,
  trailingIcon: props.trailingIcon,
  square: props.square,
  // Not a prop of Toggle: as an attr, it would reach Button.
  block: false,
  ui: { ...props.ui, root: undefined },
})

defineExpose<ToggleExpose>({
  toggle: (options) => controller.toggle(options),
  setPressed: (value, options) => controller.setPressed(value, options),
  isPressed: () => controller.isPressed(),
  focus: () => controller.focus(),
})
</script>

<template>
  <ToggleRoot data-ui="toggle-root" v-bind="rootProps()">
    <template #render="{ props: rootAttrs, state }">
      <Button v-bind="{ ...rootAttrs, ...buttonProps(state.pressed) }">
        <template v-if="slots.leading" #leading>
          <slot name="leading" :pressed="state.pressed" />
        </template>
        <template v-if="slots.default" #default>
          <slot :pressed="state.pressed" />
        </template>
        <template v-if="slots.trailing" #trailing>
          <slot name="trailing" :pressed="state.pressed" />
        </template>
      </Button>
    </template>
  </ToggleRoot>
</template>
