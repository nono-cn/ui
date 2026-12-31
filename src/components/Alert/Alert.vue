<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { alertDefaults, alertVariantNames } from '@/components/Alert/constants'
import { alertUiExclude } from '@/components/Alert/exclude'
import type {
  AlertEmits,
  AlertExpose,
  AlertOpenChangeDetails,
  AlertProps,
  AlertSlots,
} from '@/components/Alert/types'
import {
  alertCloseButtonVariants,
  alertCloseVariants,
  alertDescriptionVariants,
  alertLabelVariants,
  alertLeadingVariants,
  alertVariants,
} from '@/components/Alert/variants'
import Button from '@/components/Button/Button.vue'
import Primitive from '@/components/Primitive/Primitive'
import {
  AlertClose,
  AlertDescription,
  AlertRoot,
  AlertTitle,
  createAlertController,
} from '@/components/Alert/anatomy'
import Icon from '@/components/Icon/Icon.vue'
import { useLocale } from '@/i18n/useLocale'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<AlertProps>(), {
  variant: alertDefaults.variant,
  color: alertDefaults.color,
  closable: alertDefaults.closable,
  closeButton: undefined,
  defaultOpen: undefined,
})

const emit = defineEmits<AlertEmits>()
const slots = defineSlots<AlertSlots>()
const attrs = useAttrs()
const { t } = useLocale()

const variant = computed(() => oneOf(props.variant, alertVariantNames, alertDefaults.variant))
const hasLeading = () => Boolean(props.icon || slots.leading)
const hasLabel = () => Boolean(props.label || slots.label)
const hasDescription = () => Boolean(props.description || slots.description)

const controller = createAlertController()

const rootProps = computed(() => ({
  ...useUi({
    base: [
      {
        class: alertVariants({ variant: variant.value }),
        style: getColorVariables(props.color, 'alert', alertDefaults.color),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: alertUiExclude.root,
  }),
  defaultOpen: props.defaultOpen,
  finalFocus: props.finalFocus,
  controller,
  onOpenChange: (open: boolean, details: AlertOpenChangeDetails) =>
    emit('openChange', open, details),
}))

const leadingProps = computed(() =>
  useUi({
    base: { class: alertLeadingVariants() },
    ui: props.ui?.leading?.(),
    exclude: alertUiExclude.leading,
  }),
)

const iconProps = computed(() => ({
  ...useUi({ base: {}, ui: props.ui?.icon?.(), exclude: alertUiExclude.icon }),
  name: props.icon!,
}))

const labelProps = computed(() =>
  useUi({
    base: { class: alertLabelVariants() },
    ui: props.ui?.label?.(),
    exclude: alertUiExclude.label,
  }),
)

const descriptionProps = computed(() =>
  useUi({
    base: { class: alertDescriptionVariants() },
    ui: props.ui?.description?.(),
    exclude: alertUiExclude.description,
  }),
)

const closeProps = () =>
  useUi({
    base: { class: alertCloseVariants({ twoRows: hasLabel() && hasDescription() }) },
    ui: props.ui?.close?.(),
    exclude: alertUiExclude.close,
  })

const closeButtonProps = computed(() => ({
  class: alertCloseButtonVariants(),
  ...(props.closeButton?.label ? {} : { 'aria-label': t('close') }),
  size: 'xs' as const,
  variant: variant.value,
  color: props.color,
  icon: 'x' as const,
  ...props.closeButton,
}))

defineExpose<AlertExpose>({
  open: (cause) => controller.open(cause),
  close: (cause) => controller.close(cause),
  toggle: (cause) => controller.toggle(cause),
  focus: () => controller.focus(),
})
</script>

<template>
  <AlertRoot data-ui="alert-root" v-bind="rootProps">
    <span v-if="hasLeading()" data-ui="alert-leading" v-bind="leadingProps">
      <slot name="leading">
        <Icon v-if="icon" data-ui="alert-icon" v-bind="iconProps" />
      </slot>
    </span>
    <AlertTitle v-if="hasLabel()" data-ui="alert-label" v-bind="labelProps">
      <slot name="label">{{ label }}</slot>
    </AlertTitle>
    <AlertDescription v-if="hasDescription()" data-ui="alert-description" v-bind="descriptionProps">
      <slot name="description">{{ description }}</slot>
    </AlertDescription>
    <span v-if="closable" data-ui="alert-close" v-bind="closeProps()">
      <AlertClose>
        <template #render="{ props: partAttrs }">
          <Primitive as-child v-bind="partAttrs">
            <slot name="close">
              <Button data-ui="alert-close-button" v-bind="closeButtonProps" />
            </slot>
          </Primitive>
        </template>
      </AlertClose>
    </span>
  </AlertRoot>
</template>
