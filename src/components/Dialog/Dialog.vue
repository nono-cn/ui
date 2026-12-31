<script setup lang="ts">
import { createDialogController } from '@ui-sdk/core/dialog'
import {
  Dialog as DialogRoot,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from '@ui-sdk/vue/dialog'
import { computed, nextTick } from 'vue'
import Primitive from '@/components/Primitive/Primitive'
import { useShortcutHint } from '@/composables/useShortcut'
import { useUi } from '@/composables/useUi'
import { dialogDefaults, dialogPresentations } from '@/components/Dialog/constants'
import { dialogUiExclude } from '@/components/Dialog/exclude'
import type {
  DialogBackdropContext,
  DialogContext,
  DialogDismissAttemptDetails,
  DialogEmits,
  DialogExpose,
  DialogOpenChangeDetails,
  DialogPayloadChangeDetails,
  DialogProps,
  DialogSlots,
  DialogTriggerContext,
} from '@/components/Dialog/types'
import {
  dialogBackdropVariants,
  dialogBodyVariants,
  dialogCloseButtonVariants,
  dialogContentVariants,
  dialogDescriptionVariants,
  dialogFooterVariants,
  dialogHeaderVariants,
  dialogLabelVariants,
  dialogMediaVariants,
} from '@/components/Dialog/variants'
import Button from '@/components/Button/Button.vue'
import type { ButtonProps } from '@/components/Button/types'
import Icon from '@/components/Icon/Icon.vue'
import { oneOf } from '@/composables/useTheme'
import { useLocale } from '@/i18n/useLocale'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<DialogProps>(), {
  closeButton: undefined,
  presentation: dialogDefaults.presentation,
  fullscreen: dialogDefaults.fullscreen,
  open: undefined,
  defaultOpen: undefined,
  dismissible: dialogDefaults.dismissible,
  pending: dialogDefaults.pending,
  modal: dialogDefaults.modal,
  closeOnOutsidePress: undefined,
  disabled: false,
  container: undefined,
  keepMounted: false,
  persistentElements: undefined,
})

const emit = defineEmits<DialogEmits>()
const slots = defineSlots<DialogSlots>()
const { t } = useLocale()

const controller = createDialogController()

type ContentState = Omit<DialogContext, 'close'>

const hasMedia = computed(() => Boolean(props.icon || slots.icon))
const hasLabel = computed(() => Boolean(props.label || slots.label))
const hasDescription = computed(() => Boolean(props.description || slots.description))
const hasClose = computed(() => props.dismissible)
const hasHeader = computed(() => hasMedia.value || hasLabel.value || hasDescription.value)
const { text: shortcutText } = useShortcutHint(() => props.shortcut)

const rootProps = computed(() => ({
  open: props.open,
  defaultOpen: props.defaultOpen,
  dismissible: props.dismissible && !props.pending,
  modal: props.modal,
  closeOnOutsidePress: props.closeOnOutsidePress,
  presentation: oneOf(props.presentation, dialogPresentations, dialogDefaults.presentation),
  container: props.container,
  persistentElements: props.persistentElements,
  controller,
  'onUpdate:open': (open: boolean) => emit('update:open', open),
  onOpenChange: (open: boolean, details: DialogOpenChangeDetails) =>
    emit('openChange', open, details),
  onOpenChangeComplete: (open: boolean) => emit('openChangeComplete', open),
  onPayloadChange: (payload: unknown, details: DialogPayloadChangeDetails) =>
    emit('payloadChange', payload, details),
  onDismissAttempt: (details: DialogDismissAttemptDetails) => emit('dismissAttempt', details),
}))

const triggerPartProps = computed(() => ({
  disabled: props.disabled,
  shortcut: props.shortcut || undefined,
}))

const contentPartProps = computed(() => ({
  initialFocus: props.initialFocus,
  finalFocus: props.finalFocus,
  keepMounted: props.keepMounted,
}))

const closeButton = computed<ButtonProps & { class: string }>(() => ({
  class: dialogCloseButtonVariants(),
  ...(props.closeButton?.label ? {} : { 'aria-label': t('close') }),
  variant: 'plain',
  color: 'primary',
  size: 'sm',
  icon: 'x',
  ...props.closeButton,
  disabled: props.pending || props.closeButton?.disabled,
}))

function triggerProps(attrs: Record<string, unknown>) {
  return { ...attrs, type: undefined }
}

function triggerContext(state: { open: boolean; disabled: boolean }): DialogTriggerContext {
  return { open: state.open, disabled: state.disabled, shortcut: shortcutText.value }
}

function backdropContext(state: DialogBackdropContext): DialogBackdropContext {
  return { open: state.open, nested: state.nested, nestedOpen: state.nestedOpen }
}

function dialogContext(state: ContentState): DialogContext {
  return {
    ...backdropContext(state),
    stack: state.stack,
    payload: state.payload,
    pending: props.pending,
    presentation: state.presentation,
    close,
  }
}

function backdropProps(attrs: Record<string, unknown>, state: DialogBackdropContext) {
  return useUi({
    base: [{ class: dialogBackdropVariants() }, attrs],
    ui: props.ui?.backdrop?.(backdropContext(state)),
    exclude: dialogUiExclude.backdrop,
  })
}

function contentProps(attrs: Record<string, unknown>, state: ContentState) {
  return useUi({
    base: [
      {
        class: dialogContentVariants({ fullscreen: props.fullscreen }),
        'aria-busy': props.pending ? 'true' : undefined,
      },
      attrs,
    ],
    ui: props.ui?.content?.(dialogContext(state)),
    exclude: dialogUiExclude.content,
  })
}

function headerProps(state: ContentState) {
  return useUi({
    base: { class: dialogHeaderVariants({ media: hasMedia.value, close: hasClose.value }) },
    ui: props.ui?.header?.(dialogContext(state)),
    exclude: dialogUiExclude.header,
  })
}

function mediaProps(state: ContentState) {
  return useUi({
    base: { class: dialogMediaVariants() },
    ui: props.ui?.media?.(dialogContext(state)),
    exclude: dialogUiExclude.media,
  })
}

function iconProps(state: ContentState) {
  return {
    ...useUi({
      base: {},
      ui: props.ui?.icon?.(dialogContext(state)),
      exclude: dialogUiExclude.icon,
    }),
    name: props.icon!,
  }
}

function labelProps(state: ContentState) {
  return useUi({
    base: { class: dialogLabelVariants({ media: hasMedia.value }) },
    ui: props.ui?.label?.(dialogContext(state)),
    exclude: dialogUiExclude.label,
  })
}

function descriptionProps(state: ContentState) {
  return useUi({
    base: { class: dialogDescriptionVariants({ media: hasMedia.value }) },
    ui: props.ui?.description?.(dialogContext(state)),
    exclude: dialogUiExclude.description,
  })
}

function bodyProps(state: ContentState) {
  return useUi({
    base: { class: dialogBodyVariants() },
    ui: props.ui?.body?.(dialogContext(state)),
    exclude: dialogUiExclude.body,
  })
}

function footerProps(state: ContentState) {
  return useUi({
    base: { class: dialogFooterVariants() },
    ui: props.ui?.footer?.(dialogContext(state)),
    exclude: dialogUiExclude.footer,
  })
}

async function close(value?: string) {
  /* Waits a tick so `pending = false; close()` sees the new prop. */
  await nextTick()
  if (!props.pending) controller.close({ returnValue: value })
}

defineExpose<DialogExpose>({
  open: (options) => controller.open(options),
  setOpen: (open, options) => controller.setOpen(open, options),
  close: (options) => controller.close(options),
  toggle: (options) => controller.toggle(options),
  isOpen: () => controller.isOpen(),
  focus: () => controller.focus(),
  getPayload: () => controller.getPayload(),
})
</script>

<template>
  <DialogRoot v-bind="rootProps">
    <DialogTrigger v-if="slots.default" v-bind="triggerPartProps">
      <template #render="{ props: attrs, state }">
        <Primitive as-child v-bind="triggerProps(attrs)">
          <slot v-bind="triggerContext(state)" />
        </Primitive>
      </template>
    </DialogTrigger>
    <DialogBackdrop v-if="modal === true">
      <template #render="{ props: attrs, state }">
        <div data-ui="dialog-backdrop" v-bind="backdropProps(attrs, state)" />
      </template>
    </DialogBackdrop>
    <DialogContent v-bind="contentPartProps">
      <template #render="{ props: attrs, state, children }">
        <div data-ui="dialog-content" v-bind="contentProps(attrs, state)">
          <component :is="children" />
        </div>
      </template>
      <template #default="{ state }">
        <div v-if="hasHeader" data-ui="dialog-header" v-bind="headerProps(state)">
          <div v-if="hasMedia" data-ui="dialog-media" v-bind="mediaProps(state)">
            <slot name="icon" v-bind="dialogContext(state)">
              <Icon v-if="icon" data-ui="dialog-icon" v-bind="iconProps(state)" />
            </slot>
          </div>
          <DialogTitle v-if="hasLabel" data-ui="dialog-label" v-bind="labelProps(state)">
            <slot name="label" v-bind="dialogContext(state)">{{ label }}</slot>
          </DialogTitle>
          <DialogDescription
            v-if="hasDescription"
            data-ui="dialog-description"
            v-bind="descriptionProps(state)"
          >
            <slot name="description" v-bind="dialogContext(state)">{{ description }}</slot>
          </DialogDescription>
        </div>
        <div v-if="slots.content" data-ui="dialog-body" v-bind="bodyProps(state)">
          <slot name="content" v-bind="dialogContext(state)" />
        </div>
        <div v-if="slots.footer" data-ui="dialog-footer" v-bind="footerProps(state)">
          <slot name="footer" v-bind="dialogContext(state)" />
        </div>
        <DialogClose v-if="hasClose">
          <template #render="{ props: attrs }">
            <Primitive as-child v-bind="attrs">
              <slot name="close" v-bind="dialogContext(state)">
                <Button data-ui="dialog-close-button" v-bind="closeButton" />
              </slot>
            </Primitive>
          </template>
        </DialogClose>
      </template>
    </DialogContent>
  </DialogRoot>
</template>
