<script setup lang="ts">
import type { StepperState } from '@ui-sdk/core/stepper'
import {
  createStepperController,
  StepperDescription,
  StepperIndicator,
  StepperItem,
  StepperList,
  StepperNext,
  StepperPanel,
  StepperPrevious,
  Stepper as StepperRoot,
  StepperSeparator,
  StepperTitle,
  StepperTrigger,
} from '@ui-sdk/vue/stepper'
import { computed, useAttrs } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { stepperDefaults, stepperOrientations, stepperSizes } from '@/components/Stepper/constants'
import { stepperUiExclude } from '@/components/Stepper/exclude'
import type {
  StepperEmits,
  StepperExpose,
  StepperItemContext,
  StepperProps,
  StepperSlots,
  StepperStatus,
  StepperValueChangeDetails,
} from '@/components/Stepper/types'
import {
  stepperDescriptionVariants,
  stepperFooterVariants,
  stepperIconVariants,
  stepperIndicatorVariants,
  stepperItemVariants,
  stepperLabelVariants,
  stepperListVariants,
  stepperNextButtonVariants,
  stepperPanelVariants,
  stepperSeparatorVariants,
  stepperTextVariants,
  stepperTriggerVariants,
  stepperVariants,
} from '@/components/Stepper/variants'
import Button from '@/components/Button/Button.vue'
import type { ButtonProps } from '@/components/Button/types'
import Children from '@/components/Children/Children'
import Icon from '@/components/Icon/Icon.vue'
import { useLocale } from '@/i18n/useLocale'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<StepperProps>(), {
  items: () => [],
  modelValue: undefined,
  defaultValue: undefined,
  orientation: stepperDefaults.orientation,
  linear: stepperDefaults.linear,
  loop: undefined,
  keepMounted: stepperDefaults.keepMounted,
  previousButton: false,
  nextButton: false,
  color: stepperDefaults.color,
  size: stepperDefaults.size,
})

const emit = defineEmits<StepperEmits>()
const slots = defineSlots<StepperSlots>()
const attrs = useAttrs()
const { t } = useLocale()
const controller = createStepperController()

const orientation = computed(() =>
  oneOf(props.orientation, stepperOrientations, stepperDefaults.orientation),
)
const size = computed(() => oneOf(props.size, stepperSizes, stepperDefaults.size))

const firstEnabled = computed(() => props.items.find((item) => !item.disabled)?.value ?? null)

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
  value: props.modelValue,
  defaultValue:
    props.modelValue !== undefined || props.defaultValue !== undefined
      ? props.defaultValue
      : firstEnabled.value,
  'onUpdate:value': (value: string | null) => emit('update:modelValue', value),
  onValueChange: (value: string | null, details: StepperValueChangeDetails) =>
    emit('valueChange', value, details),
  orientation: orientation.value,
  linear: props.linear,
  loop: props.loop,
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

const hasFooter = computed(() => Boolean(props.previousButton || props.nextButton))

const footerProps = computed(() =>
  useUi({
    base: { class: stepperFooterVariants({ orientation: orientation.value }) },
    ui: props.ui?.footer?.(),
    exclude: stepperUiExclude.footer,
  }),
)

const previousButtonProps = computed<ButtonProps>(() => ({
  label: t('previous'),
  variant: 'outline',
  color: 'neutral',
  ...(typeof props.previousButton === 'object' ? props.previousButton : {}),
}))

const nextButtonProps = computed<ButtonProps & { class: string }>(() => ({
  class: stepperNextButtonVariants(),
  label: t('next'),
  color: props.color,
  ...(typeof props.nextButton === 'object' ? props.nextButton : {}),
}))

function currentIndex(value: string | null) {
  return Math.max(
    props.items.findIndex((item) => item.value === value),
    0,
  )
}

function statusOf(index: number, current: number): StepperStatus {
  if (index === current) return 'current'
  if (props.items[index]?.completed || index < current) return 'complete'
  return 'upcoming'
}

function hasStep(by: 1 | -1) {
  const { items } = props
  for (let at = currentIndex(controller.getValue()) + by; at >= 0 && at < items.length; at += by) {
    if (!items[at]!.disabled) return true
  }
  return false
}

function itemContexts(state: StepperState): StepperItemContext[] {
  const current = currentIndex(state.value)
  return props.items.map((item, index) => ({
    item,
    index,
    status: statusOf(index, current),
    disabled: Boolean(item.disabled),
    next,
    previous,
    hasNext: state.hasNext,
    hasPrevious: state.hasPrevious,
  }))
}

function next() {
  return controller.next()
}

function previous() {
  return controller.previous()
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
    disabled: context.item.disabled,
    completed: context.item.completed,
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

function indicatorIcon({ item, status }: StepperItemContext) {
  return item.icon ?? (status === 'complete' ? 'check' : undefined)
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

function labelProps(context: StepperItemContext, partAttrs: Record<string, unknown>) {
  return useUi({
    base: [{ class: stepperLabelVariants({ size: size.value }) }, partAttrs],
    ui: props.ui?.label?.(context),
    exclude: stepperUiExclude.label,
  })
}

function descriptionProps(context: StepperItemContext, partAttrs: Record<string, unknown>) {
  return useUi({
    base: [{ class: stepperDescriptionVariants({ size: size.value }) }, partAttrs],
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
  setValue: (value, options) => controller.setValue(value, options),
  next: (options) => controller.next(options),
  previous: (options) => controller.previous(options),
  hasNext: () => hasStep(1),
  hasPrevious: () => hasStep(-1),
  focus: () => controller.focus(),
})
</script>

<template>
  <StepperRoot data-ui="stepper-root" v-bind="rootProps">
    <template #default="{ state }">
      <StepperList data-ui="stepper-list" v-bind="listProps">
        <StepperItem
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
              <StepperTitle v-if="hasLabel(context)">
                <template #render="{ props: partAttrs }">
                  <span data-ui="stepper-label" v-bind="labelProps(context, partAttrs)">
                    <slot name="label" v-bind="context">{{ context.item.label }}</slot>
                  </span>
                </template>
              </StepperTitle>
              <StepperDescription v-if="hasDescription(context)">
                <template #render="{ props: partAttrs }">
                  <span data-ui="stepper-description" v-bind="descriptionProps(context, partAttrs)">
                    <slot name="description" v-bind="context">{{ context.item.description }}</slot>
                  </span>
                </template>
              </StepperDescription>
            </span>
          </StepperTrigger>

          <StepperSeparator
            v-if="!isLast(context)"
            data-ui="stepper-separator"
            v-bind="separatorProps(context)"
          />
        </StepperItem>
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
      <div v-if="hasFooter" data-ui="stepper-footer" v-bind="footerProps">
        <StepperPrevious v-if="previousButton">
          <template #render="{ props: partAttrs }">
            <Children as-child v-bind="partAttrs">
              <Button data-ui="stepper-previous-button" v-bind="previousButtonProps" />
            </Children>
          </template>
        </StepperPrevious>
        <StepperNext v-if="nextButton">
          <template #render="{ props: partAttrs }">
            <Children as-child v-bind="partAttrs">
              <Button data-ui="stepper-next-button" v-bind="nextButtonProps" />
            </Children>
          </template>
        </StepperNext>
      </div>
    </template>
  </StepperRoot>
</template>
