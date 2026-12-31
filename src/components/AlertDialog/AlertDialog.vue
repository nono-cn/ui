<script setup lang="ts">
import { createAlertDialogController } from '@ui-sdk/core/alert-dialog'
import {
  AlertDialog as AlertDialogRoot,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@ui-sdk/vue/alert-dialog'
import { computed } from 'vue'
import Primitive from '@/components/Primitive/Primitive'
import { useShortcutHint } from '@/composables/useShortcut'
import { useUi } from '@/composables/useUi'
import { alertDialogDefaults } from '@/components/AlertDialog/constants'
import { alertDialogUiExclude } from '@/components/AlertDialog/exclude'
import type {
  AlertDialogBackdropContext,
  AlertDialogContext,
  AlertDialogTriggerContext,
  AlertDialogDismissAttemptDetails,
  AlertDialogEmits,
  AlertDialogExpose,
  AlertDialogOpenChangeDetails,
  AlertDialogProps,
  AlertDialogRootOpenChangeDetails,
  AlertDialogSlots,
} from '@/components/AlertDialog/types'
import {
  alertDialogBackdropVariants,
  alertDialogBodyVariants,
  alertDialogContentVariants,
  alertDialogDescriptionVariants,
  alertDialogFooterVariants,
  alertDialogHeaderVariants,
  alertDialogLabelVariants,
  alertDialogLoadingIconVariants,
  alertDialogMediaVariants,
} from '@/components/AlertDialog/variants'
import Button from '@/components/Button/Button.vue'
import type { ButtonProps } from '@/components/Button/types'
import Icon from '@/components/Icon/Icon.vue'
import { useLocale } from '@/i18n/useLocale'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<AlertDialogProps>(), {
  cancelButton: undefined,
  open: undefined,
  defaultOpen: undefined,
  dismissible: alertDialogDefaults.dismissible,
  disabled: false,
  container: undefined,
  keepMounted: false,
  inline: alertDialogDefaults.inline,
  pendingAnnouncement: undefined,
  onConfirm: undefined,
  loadingIcon: alertDialogDefaults.loadingIcon,
})

const emit = defineEmits<AlertDialogEmits>()
const slots = defineSlots<AlertDialogSlots>()
const { t } = useLocale()

const controller = createAlertDialogController()

const hasMedia = () => Boolean(props.icon || slots.icon)
const hasLabel = () => Boolean(props.label || slots.label)
const hasDescription = () => Boolean(props.description || slots.description)
const hasHeader = () => hasMedia() || hasLabel() || hasDescription()
const { text: shortcutText } = useShortcutHint(() => props.shortcut)

function triggerContext(state: { open: boolean; disabled: boolean }): AlertDialogTriggerContext {
  return { open: state.open, disabled: state.disabled, shortcut: shortcutText.value }
}

function backdropContext(state: AlertDialogBackdropContext): AlertDialogBackdropContext {
  return { open: state.open, nested: state.nested, nestedOpen: state.nestedOpen }
}

function dialogContext(state: Omit<AlertDialogContext, 'close'>): AlertDialogContext {
  return { ...backdropContext(state), pending: state.pending, close: () => controller.close() }
}

const rootProps = computed(() => ({
  open: props.open,
  defaultOpen: props.defaultOpen,
  dismissible: props.dismissible,
  container: props.container,
  pendingAnnouncement: props.pendingAnnouncement,
  controller,
  'onUpdate:open': (open: boolean) => emit('update:open', open),
  onOpenChange: (open: boolean, details: AlertDialogRootOpenChangeDetails) =>
    emit('openChange', open, details as AlertDialogOpenChangeDetails),
  onOpenChangeComplete: (open: boolean) => emit('openChangeComplete', open),
  onDismissAttempt: (details: AlertDialogDismissAttemptDetails) => emit('dismissAttempt', details),
}))

const triggerPartProps = computed(() => ({
  disabled: props.disabled,
  shortcut: props.shortcut || undefined,
}))

function triggerProps(attrs: Record<string, unknown>) {
  return { ...attrs, type: undefined }
}

const contentPartProps = computed(() => ({
  initialFocus: props.initialFocus === 'none' ? 'auto' : props.initialFocus,
  finalFocus: props.finalFocus,
  keepMounted: props.keepMounted,
  inline: props.inline,
}))

const cancelButton = computed<ButtonProps>(() => ({
  label: t('cancel'),
  variant: 'outline',
  color: 'neutral',
  ...(props.cancelButton || {}),
}))

const confirmButton = computed<ButtonProps>(() => ({
  label: t('confirm'),
  ...props.confirmButton,
}))

function backdropProps(attrs: Record<string, unknown>, state: AlertDialogBackdropContext) {
  return useUi({
    base: [{ class: alertDialogBackdropVariants({ inline: props.inline }) }, attrs],
    ui: props.ui?.backdrop?.(backdropContext(state)),
    exclude: alertDialogUiExclude.backdrop,
  })
}

function contentProps(attrs: Record<string, unknown>, state: Omit<AlertDialogContext, 'close'>) {
  return useUi({
    base: [{ class: alertDialogContentVariants({ inline: props.inline }) }, attrs],
    ui: props.ui?.content?.(dialogContext(state)),
    exclude: alertDialogUiExclude.content,
  })
}

function headerProps(state: Omit<AlertDialogContext, 'close'>) {
  return useUi({
    base: { class: alertDialogHeaderVariants({ media: hasMedia() }) },
    ui: props.ui?.header?.(dialogContext(state)),
    exclude: alertDialogUiExclude.header,
  })
}

function mediaProps(state: Omit<AlertDialogContext, 'close'>) {
  return useUi({
    base: { class: alertDialogMediaVariants() },
    ui: props.ui?.media?.(dialogContext(state)),
    exclude: alertDialogUiExclude.media,
  })
}

function iconProps(state: Omit<AlertDialogContext, 'close'>) {
  return {
    ...useUi({
      base: {},
      ui: props.ui?.icon?.(dialogContext(state)),
      exclude: alertDialogUiExclude.icon,
    }),
    name: props.icon!,
  }
}

function loadingIconProps(state: Omit<AlertDialogContext, 'close'>) {
  return {
    ...useUi({
      base: { class: alertDialogLoadingIconVariants() },
      ui: props.ui?.loadingIcon?.(dialogContext(state)),
      exclude: alertDialogUiExclude.loadingIcon,
    }),
    name: props.loadingIcon,
  }
}

function labelProps(state: Omit<AlertDialogContext, 'close'>) {
  return useUi({
    base: { class: alertDialogLabelVariants({ media: hasMedia() }) },
    ui: props.ui?.label?.(dialogContext(state)),
    exclude: alertDialogUiExclude.label,
  })
}

function descriptionProps(state: Omit<AlertDialogContext, 'close'>) {
  return useUi({
    base: { class: alertDialogDescriptionVariants({ media: hasMedia() }) },
    ui: props.ui?.description?.(dialogContext(state)),
    exclude: alertDialogUiExclude.description,
  })
}

function bodyProps(state: Omit<AlertDialogContext, 'close'>) {
  return useUi({
    base: { class: alertDialogBodyVariants() },
    ui: props.ui?.body?.(dialogContext(state)),
    exclude: alertDialogUiExclude.body,
  })
}

function footerProps(state: Omit<AlertDialogContext, 'close'>) {
  return useUi({
    base: { class: alertDialogFooterVariants() },
    ui: props.ui?.footer?.(dialogContext(state)),
    exclude: alertDialogUiExclude.footer,
  })
}

function buttonProps(button: ButtonProps, pending: boolean): ButtonProps {
  if (!pending) return button
  return { ...button, disabled: true, focusableWhenDisabled: true }
}

defineExpose<AlertDialogExpose>({
  open: (options) => controller.open(options),
  setOpen: (open, options) => controller.setOpen(open, options),
  close: (options) => controller.close(options),
  toggle: (options) => controller.toggle(options),
  isOpen: () => controller.isOpen(),
  focus: () => controller.focus(),
})
</script>

<template>
  <AlertDialogRoot v-bind="rootProps">
    <AlertDialogTrigger v-if="slots.default" v-bind="triggerPartProps">
      <template #render="{ props: attrs, state }">
        <Primitive as-child v-bind="triggerProps(attrs)">
          <slot v-bind="triggerContext(state)" />
        </Primitive>
      </template>
    </AlertDialogTrigger>
    <AlertDialogBackdrop>
      <template #render="{ props: attrs, state }">
        <div data-ui="alert-dialog-backdrop" v-bind="backdropProps(attrs, state)" />
      </template>
    </AlertDialogBackdrop>
    <AlertDialogContent v-bind="contentPartProps">
      <template #render="{ props: attrs, state, children }">
        <div data-ui="alert-dialog-content" v-bind="contentProps(attrs, state)">
          <component :is="children" />
        </div>
      </template>
      <template #default="{ state }">
        <div v-if="hasHeader()" data-ui="alert-dialog-header" v-bind="headerProps(state)">
          <div v-if="hasMedia()" data-ui="alert-dialog-media" v-bind="mediaProps(state)">
            <slot name="icon" v-bind="dialogContext(state)">
              <Icon v-if="icon" data-ui="alert-dialog-icon" v-bind="iconProps(state)" />
            </slot>
          </div>
          <AlertDialogTitle
            v-if="hasLabel()"
            data-ui="alert-dialog-label"
            v-bind="labelProps(state)"
          >
            <slot name="label" v-bind="dialogContext(state)">{{ label }}</slot>
          </AlertDialogTitle>
          <AlertDialogDescription
            v-if="hasDescription()"
            data-ui="alert-dialog-description"
            v-bind="descriptionProps(state)"
          >
            <slot name="description" v-bind="dialogContext(state)">{{ description }}</slot>
          </AlertDialogDescription>
        </div>
        <div v-if="slots.content" data-ui="alert-dialog-body" v-bind="bodyProps(state)">
          <slot name="content" v-bind="dialogContext(state)" />
        </div>
        <div data-ui="alert-dialog-footer" v-bind="footerProps(state)">
          <AlertDialogClose
            v-if="slots.cancel || props.cancelButton !== false"
            data-ui="alert-dialog-cancel"
            value="cancel"
          >
            <template #render="{ props: attrs }">
              <Primitive as-child v-bind="attrs">
                <slot name="cancel" v-bind="dialogContext(state)">
                  <Button v-bind="buttonProps(cancelButton, state.pending)" />
                </slot>
              </Primitive>
            </template>
          </AlertDialogClose>
          <AlertDialogClose data-ui="alert-dialog-confirm" value="confirm" :action="onConfirm">
            <template #render="{ props: attrs, state: confirmState }">
              <Primitive as-child v-bind="attrs">
                <slot name="confirm" v-bind="dialogContext(state)">
                  <Button v-bind="buttonProps(confirmButton, state.pending)">
                    <template v-if="confirmState.pending" #leading>
                      <Icon data-ui="alert-dialog-loading-icon" v-bind="loadingIconProps(state)" />
                    </template>
                  </Button>
                </slot>
              </Primitive>
            </template>
          </AlertDialogClose>
        </div>
      </template>
    </AlertDialogContent>
  </AlertDialogRoot>
</template>
