<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { alertDefaults, alertVariantNames } from '@/components/Alert/constants'
import { alertUiExclude } from '@/components/Alert/exclude'
import type {
  AlertCloseDetails,
  AlertEmits,
  AlertExpose,
  AlertProps,
  AlertSlots,
} from '@/components/Alert/types'
import {
  alertActionVariants,
  alertDescriptionVariants,
  alertLabelVariants,
  alertLeadingVariants,
  alertVariants,
} from '@/components/Alert/variants'
import Button from '@/components/Button/Button.vue'
import {
  AlertAction,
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
})

const open = defineModel<boolean>('open', { default: true })
const emit = defineEmits<AlertEmits>()
const slots = defineSlots<AlertSlots>()
const attrs = useAttrs()
const { t } = useLocale()

const variant = computed(() => oneOf(props.variant, alertVariantNames, alertDefaults.variant))
const hasIcon = computed(() => Boolean(props.icon || slots.icon))
const hasLabel = computed(() => Boolean(props.label || slots.label))
const hasDescription = computed(() => Boolean(props.description || slots.description))

const controller = createAlertController()

const rootProps = computed(() => ({
  ...useUi({
    base: [
      {
        class: alertVariants({ variant: variant.value, icon: hasIcon.value }),
        style: getColorVariables(props.color, 'alert', alertDefaults.color),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: alertUiExclude.root,
  }),
  open: open.value,
  finalFocus: props.finalFocus,
  controller,
  'onUpdate:open': (value: boolean) => (open.value = value),
  onOpenChange: (value: boolean, { reason, event }: AlertCloseDetails) => {
    if (!value) emit('close', { reason, event })
  },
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

const actionProps = computed(() =>
  useUi({
    base: { class: alertActionVariants() },
    ui: props.ui?.action?.(),
    exclude: alertUiExclude.action,
  }),
)

const closeButtonProps = computed(() => ({
  'aria-label': t('close'),
  class: 'rounded-full',
  size: 'xs' as const,
  variant: variant.value,
  color: props.color,
  icon: 'x' as const,
  ...props.closeButton,
  onClick: close,
}))

function close(event?: Event) {
  controller.close({ reason: 'close-press', event })
}

defineExpose<AlertExpose>({
  open: (cause) => controller.open(cause),
  close: (cause) => controller.close(cause),
  setOpen: (open, cause) => controller.setOpen(open, cause),
  isOpen: () => controller.isOpen(),
})
</script>

<template>
  <AlertRoot data-ui="alert-root" v-bind="rootProps">
    <span v-if="hasIcon" data-ui="alert-leading" v-bind="leadingProps">
      <slot name="icon">
        <Icon v-if="icon" data-ui="alert-icon" v-bind="iconProps" />
      </slot>
    </span>
    <AlertTitle v-if="hasLabel" data-ui="alert-label" v-bind="labelProps">
      <slot name="label">{{ label }}</slot>
    </AlertTitle>
    <AlertDescription v-if="hasDescription" data-ui="alert-description" v-bind="descriptionProps">
      <slot name="description">{{ description }}</slot>
    </AlertDescription>
    <AlertAction v-if="closable" data-ui="alert-action" v-bind="actionProps">
      <slot name="close" :close="close">
        <Button data-ui="alert-close-button" v-bind="closeButtonProps" />
      </slot>
    </AlertAction>
  </AlertRoot>
</template>
