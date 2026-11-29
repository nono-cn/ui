<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { cn } from '@/composables/cn'
import { getRadiusVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import {
  attachmentDefaults,
  attachmentOrientations,
  attachmentSizes,
  attachmentStatuses,
  attachmentVariantNames,
} from '@/components/Attachment/constants'
import { attachmentUiExclude } from '@/components/Attachment/exclude'
import type {
  AttachmentEmits,
  AttachmentProps,
  AttachmentSize,
  AttachmentSlots,
} from '@/components/Attachment/types'
import {
  attachmentActionsVariants,
  attachmentBodyVariants,
  attachmentDescriptionVariants,
  attachmentIconVariants,
  attachmentImageVariants,
  attachmentLabelVariants,
  attachmentMediaVariants,
  attachmentStatusVariants,
  attachmentVariants,
} from '@/components/Attachment/variants'
import Button from '@/components/Button/Button.vue'
import type { ButtonSize } from '@/components/Button/types'
import Icon from '@/components/Icon/Icon.vue'
import { useLocale } from '@/i18n/useLocale'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<AttachmentProps>(), {
  variant: attachmentDefaults.variant,
  size: attachmentDefaults.size,
  radius: attachmentDefaults.radius,
  orientation: attachmentDefaults.orientation,
  status: attachmentDefaults.status,
  icon: attachmentDefaults.icon,
  closable: attachmentDefaults.closable,
  closeButton: undefined,
  loadingIcon: attachmentDefaults.loadingIcon,
  errorIcon: attachmentDefaults.errorIcon,
})

const emit = defineEmits<AttachmentEmits>()
const slots = defineSlots<AttachmentSlots>()
const attrs = useAttrs()
const { t } = useLocale()

const closeButtonSizes = {
  xs: 'xs',
  sm: 'xs',
  md: 'xs',
  lg: 'sm',
  xl: 'sm',
} satisfies Record<AttachmentSize, ButtonSize>

const variant = computed(() =>
  oneOf(props.variant, attachmentVariantNames, attachmentDefaults.variant),
)
const size = computed(() => oneOf(props.size, attachmentSizes, attachmentDefaults.size))
const orientation = computed(() =>
  oneOf(props.orientation, attachmentOrientations, attachmentDefaults.orientation),
)
const status = computed(() => oneOf(props.status, attachmentStatuses, attachmentDefaults.status))

const hasLabel = computed(() => Boolean(props.label || slots.label))
const hasDescription = computed(() => Boolean(props.description || slots.description))
const hasActions = computed(() => Boolean(props.closable || slots.actions))

const mediaProps = computed(() =>
  useUi({
    base: {
      class: attachmentMediaVariants({
        variant: variant.value,
        size: size.value,
        orientation: orientation.value,
        status: status.value,
      }),
    },
    ui: props.ui?.media?.(),
    exclude: attachmentUiExclude.media,
  }),
)

const imageProps = computed(() => ({
  ...useUi({
    base: { class: attachmentImageVariants({ status: status.value }), alt: '' },
    ui: props.ui?.image?.(),
    exclude: attachmentUiExclude.image,
  }),
  src: props.image,
}))

const statusProps = computed(() =>
  useUi({
    base: { class: attachmentStatusVariants() },
    ui: props.ui?.status?.(),
    exclude: attachmentUiExclude.status,
  }),
)

const iconClass = computed(() =>
  attachmentIconVariants({
    variant: variant.value,
    size: size.value,
    orientation: orientation.value,
  }),
)

const iconProps = computed(() => ({
  ...useUi({
    base: { class: iconClass.value },
    ui: props.ui?.icon?.(),
    exclude: attachmentUiExclude.icon,
  }),
  name: props.icon,
}))

const loadingIconProps = computed(() => ({
  ...useUi({
    base: { class: cn(iconClass.value, 'animate-spin') },
    ui: props.ui?.loadingIcon?.(),
    exclude: attachmentUiExclude.loadingIcon,
  }),
  name: props.loadingIcon,
}))

const errorIconProps = computed(() => ({
  ...useUi({
    base: { class: iconClass.value },
    ui: props.ui?.errorIcon?.(),
    exclude: attachmentUiExclude.errorIcon,
  }),
  name: props.errorIcon,
}))

const bodyProps = computed(() =>
  useUi({
    base: {
      class: attachmentBodyVariants({ variant: variant.value, orientation: orientation.value }),
    },
    ui: props.ui?.body?.(),
    exclude: attachmentUiExclude.body,
  }),
)

const labelProps = computed(() =>
  useUi({
    base: { class: attachmentLabelVariants({ status: status.value }) },
    ui: props.ui?.label?.(),
    exclude: attachmentUiExclude.label,
  }),
)

const descriptionProps = computed(() =>
  useUi({
    base: {
      class: attachmentDescriptionVariants({ size: size.value, status: status.value }),
    },
    ui: props.ui?.description?.(),
    exclude: attachmentUiExclude.description,
  }),
)

const actionsProps = computed(() =>
  useUi({
    base: {
      class: attachmentActionsVariants({ variant: variant.value, orientation: orientation.value }),
    },
    ui: props.ui?.actions?.(),
    exclude: attachmentUiExclude.actions,
  }),
)

const closeButtonProps = computed(() => ({
  ...(props.closeButton?.label
    ? {}
    : { 'aria-label': props.label ? t('removeFile', { name: props.label }) : t('remove') }),
  type: 'button' as const,
  size: variant.value === 'thumbnail' ? ('xs' as const) : closeButtonSizes[size.value],
  radius: 'full' as const,
  variant: 'plain' as const,
  color: 'neutral',
  icon: 'x' as const,
  ...props.closeButton,
  onClick: close,
}))

const rootProps = computed(() =>
  useUi({
    base: [
      {
        class: attachmentVariants({
          variant: variant.value,
          size: size.value,
          orientation: orientation.value,
          status: status.value,
        }),
        style: getRadiusVariables(props.radius, 'attachment', attachmentDefaults.radius),
        ...(status.value === 'uploading' && { 'aria-busy': 'true' }),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: attachmentUiExclude.root,
  }),
)

function close() {
  emit('close')
}
</script>

<template>
  <div data-ui="attachment-root" v-bind="rootProps">
    <div data-ui="attachment-media" v-bind="mediaProps">
      <slot name="media">
        <img v-if="image" data-ui="attachment-image" v-bind="imageProps" />
        <Icon v-else-if="status === 'idle'" data-ui="attachment-icon" v-bind="iconProps" />
      </slot>
      <div v-if="status !== 'idle'" data-ui="attachment-status" v-bind="statusProps">
        <slot name="status" :status="status">
          <Icon
            v-if="status === 'uploading'"
            data-ui="attachment-loading-icon"
            v-bind="loadingIconProps"
          />
          <Icon v-else data-ui="attachment-error-icon" v-bind="errorIconProps" />
        </slot>
      </div>
    </div>
    <div data-ui="attachment-body" v-bind="bodyProps">
      <span v-if="hasLabel" data-ui="attachment-label" v-bind="labelProps">
        <slot name="label">{{ label }}</slot>
      </span>
      <span v-if="hasDescription" data-ui="attachment-description" v-bind="descriptionProps">
        <slot name="description">{{ description }}</slot>
      </span>
      <slot name="content" />
    </div>
    <div v-if="hasActions" data-ui="attachment-actions" v-bind="actionsProps">
      <slot name="actions" />
      <slot v-if="closable" name="close" :close="close">
        <Button data-ui="attachment-close-button" v-bind="closeButtonProps" />
      </slot>
    </div>
  </div>
</template>
