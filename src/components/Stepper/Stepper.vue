<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import {
  createStepperController,
  StepperDescription,
  StepperIndicator,
  StepperItemPart,
  StepperList,
  StepperPanel,
  StepperRoot,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from '@/components/Stepper/anatomy'
import { stepperDefaults, stepperOrientations, stepperSizes } from '@/components/Stepper/constants'
import { stepperUiExclude } from '@/components/Stepper/exclude'
import type {
  StepperEmits,
  StepperExpose,
  StepperItemContext,
  StepperProps,
  StepperSlots,
  StepperStepState,
  StepperValueChangeDetails,
} from '@/components/Stepper/types'
import {
  stepperDescriptionVariants,
  stepperIconVariants,
  stepperIndicatorVariants,
  stepperItemVariants,
  stepperLabelVariants,
  stepperListVariants,
  stepperPanelVariants,
  stepperSeparatorVariants,
  stepperTextVariants,
  stepperTriggerVariants,
  stepperVariants,
} from '@/components/Stepper/variants'
import Icon from '@/components/Icon/Icon.vue'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<StepperProps>(), {
  items: () => [],
  modelValue: undefined,
  defaultValue: undefined,
  orientation: stepperDefaults.orientation,
  linear: stepperDefaults.linear,
  keepMounted: stepperDefaults.keepMounted,
  color: stepperDefaults.color,
  size: stepperDefaults.size,
})

const emit = defineEmits<StepperEmits>()
const slots = defineSlots<StepperSlots>()
const attrs = useAttrs()
const controller = createStepperController()

const orientation = computed(() =>
  oneOf(props.orientation, stepperOrientations, stepperDefaults.orientation),
)
const size = computed(() => oneOf(props.size, stepperSizes, stepperDefaults.size))

type RootState = { states: StepperStepState[]; hasNext: boolean; hasPrev: boolean }

const rootProps = computed(() => ({
  ...useUi({
    base: [
      {
        class: stepperVariants({ orientation: orientation.value, size: size.value }),
        style: getColorVariables(props.color, 'stepper', stepperDefaults.color),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: stepperUiExclude.root,
  }),
  steps: props.items.map(({ value, disabled }) => ({ value, disabled })),
  value: props.modelValue,
  defaultValue: props.defaultValue,
  'onUpdate:value': (value: string) => emit('update:modelValue', value),
  onValueChange: (value: string, details: StepperValueChangeDetails) =>
    emit('valueChange', value, details),
  orientation: orientation.value,
  linear: props.linear,
  controller,
}))

const listProps = computed(() =>
  useUi({
    base: { class: stepperListVariants({ orientation: orientation.value }) },
    ui: props.ui?.list?.(),
    exclude: stepperUiExclude.list,
  }),
)

const textProps = computed(() => ({
  class: stepperTextVariants({ orientation: orientation.value }),
}))

function itemContexts(state: RootState): StepperItemContext[] {
  return props.items.map((item, index) => ({
    item,
    index,
    state: state.states[index] ?? 'upcoming',
    disabled: Boolean(item.disabled),
    next,
    prev,
    hasNext: state.hasNext,
    hasPrev: state.hasPrev,
  }))
}

function next() {
  return controller.next()
}

function prev() {
  return controller.prev()
}

function isLast({ index }: StepperItemContext) {
  return index === props.items.length - 1
}

function hasLabel({ item }: StepperItemContext) {
  return Boolean(item.label || slots.label)
}

function hasDescription({ item }: StepperItemContext) {
  return Boolean(item.description || slots.description)
}

function hasPanel() {
  return Boolean(slots.panel)
}

function itemProps(context: StepperItemContext) {
  return {
    ...useUi({
      base: { class: stepperItemVariants({ orientation: orientation.value }) },
      ui: props.ui?.item?.(context),
      exclude: stepperUiExclude.item,
    }),
    value: context.item.value,
  }
}

function triggerProps(context: StepperItemContext) {
  return useUi({
    base: {
      class: stepperTriggerVariants({
        orientation: orientation.value,
        disabled: context.disabled,
      }),
    },
    ui: props.ui?.trigger?.(context),
    exclude: stepperUiExclude.trigger,
  })
}

function indicatorProps(context: StepperItemContext) {
  return useUi({
    base: { class: stepperIndicatorVariants({ size: size.value }) },
    ui: props.ui?.indicator?.(context),
    exclude: stepperUiExclude.indicator,
  })
}

function indicatorIcon({ item, state }: StepperItemContext) {
  return item.icon ?? (state === 'complete' ? 'check' : undefined)
}

function iconProps(context: StepperItemContext) {
  return {
    ...useUi({
      base: { class: stepperIconVariants() },
      ui: props.ui?.icon?.(context),
      exclude: stepperUiExclude.icon,
    }),
    name: indicatorIcon(context)!,
  }
}

function labelProps(context: StepperItemContext) {
  return useUi({
    base: { class: stepperLabelVariants({ size: size.value }) },
    ui: props.ui?.label?.(context),
    exclude: stepperUiExclude.label,
  })
}

function descriptionProps(context: StepperItemContext) {
  return useUi({
    base: { class: stepperDescriptionVariants({ size: size.value }) },
    ui: props.ui?.description?.(context),
    exclude: stepperUiExclude.description,
  })
}

function separatorProps(context: StepperItemContext) {
  return useUi({
    base: { class: stepperSeparatorVariants({ orientation: orientation.value }) },
    ui: props.ui?.separator?.(context),
    exclude: stepperUiExclude.separator,
  })
}

function panelProps(context: StepperItemContext) {
  return {
    ...useUi({
      base: { class: stepperPanelVariants({ orientation: orientation.value }) },
      ui: props.ui?.panel?.(context),
      exclude: stepperUiExclude.panel,
    }),
    value: context.item.value,
    keepMounted: props.keepMounted,
  }
}

defineExpose<StepperExpose>({
  getValue: () => controller.getValue(),
  setValue: (value, cause) => controller.setValue(value, cause),
  next: (cause) => controller.next(cause),
  prev: (cause) => controller.prev(cause),
  hasNext: () => controller.hasNext(),
  hasPrev: () => controller.hasPrev(),
  focus: () => controller.focus(),
})
</script>

<template>
  <StepperRoot data-ui="stepper-root" v-bind="rootProps">
    <template #default="{ state }">
      <StepperList data-ui="stepper-list" v-bind="listProps">
        <StepperItemPart
          v-for="context in itemContexts(state)"
          :key="context.item.value"
          data-ui="stepper-item"
          v-bind="itemProps(context)"
        >
          <StepperTrigger data-ui="stepper-trigger" v-bind="triggerProps(context)">
            <StepperIndicator data-ui="stepper-indicator" v-bind="indicatorProps(context)">
              <slot name="indicator" v-bind="context">
                <Icon
                  v-if="indicatorIcon(context)"
                  data-ui="stepper-icon"
                  v-bind="iconProps(context)"
                />
                <template v-else>{{ context.index + 1 }}</template>
              </slot>
            </StepperIndicator>
            <span
              v-if="hasLabel(context) || hasDescription(context)"
              data-ui="stepper-text"
              v-bind="textProps"
            >
              <StepperTitle
                v-if="hasLabel(context)"
                data-ui="stepper-label"
                v-bind="labelProps(context)"
              >
                <slot name="label" v-bind="context">{{ context.item.label }}</slot>
              </StepperTitle>
              <StepperDescription
                v-if="hasDescription(context)"
                data-ui="stepper-description"
                v-bind="descriptionProps(context)"
              >
                <slot name="description" v-bind="context">{{ context.item.description }}</slot>
              </StepperDescription>
            </span>
          </StepperTrigger>

          <StepperSeparator
            v-if="!isLast(context)"
            data-ui="stepper-separator"
            v-bind="separatorProps(context)"
          />
        </StepperItemPart>
      </StepperList>
      <template v-if="hasPanel()">
        <StepperPanel
          v-for="context in itemContexts(state)"
          :key="context.item.value"
          data-ui="stepper-panel"
          v-bind="panelProps(context)"
        >
          <slot name="panel" v-bind="context" />
        </StepperPanel>
      </template>
    </template>
  </StepperRoot>
</template>
