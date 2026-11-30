<script setup lang="ts">
import type { MenuCheckedChangeDetails, MenuValueChangeDetails } from '@ui-sdk/core/menu'
import { createMenuController, Menu as MenuRoot, MenuContent, MenuTrigger } from '@ui-sdk/vue/menu'
import { computed } from 'vue'
import AsChild from '@/components/AsChild/AsChild'
import { getRadiusVariables, oneOf } from '@/composables/useTheme'
import { useShortcutHint } from '@/composables/useShortcut'
import { useUi } from '@/composables/useUi'
import { useLocale } from '@/i18n/useLocale'
import { menuAligns, menuDefaults, menuSides, menuSizes } from '@/components/Menu/constants'
import { menuUiExclude } from '@/components/Menu/exclude'
import MenuEntries from '@/components/Menu/MenuEntries.vue'
import type {
  MenuContentState,
  MenuDismissAttemptDetails,
  MenuEmits,
  MenuExpose,
  MenuItemSlots,
  MenuOpenChangeDetails,
  MenuProps,
  MenuSlots,
} from '@/components/Menu/types'
import { menuContentVariants } from '@/components/Menu/variants'

defineOptions({ inheritAttrs: false })

const props = withDefaults(defineProps<MenuProps>(), {
  items: () => [],
  open: undefined,
  defaultOpen: undefined,
  modal: menuDefaults.modal,
  dismissible: true,
  disabled: false,
  loop: undefined,
  side: menuDefaults.side,
  align: menuDefaults.align,
  anchor: undefined,
  container: undefined,
  keepMounted: false,
  size: menuDefaults.size,
  radius: menuDefaults.radius,
})

const emit = defineEmits<MenuEmits>()
const slots = defineSlots<MenuSlots>()

const controller = createMenuController()
const { t } = useLocale()

const { text: shortcutText } = useShortcutHint(() => props.shortcut)
const size = computed(() => oneOf(props.size, menuSizes, menuDefaults.size))
const itemSlotNames = computed(
  () => Object.keys(slots).filter((name) => name !== 'default') as (keyof MenuItemSlots)[],
)

const rootProps = computed(() => ({
  open: props.open,
  defaultOpen: props.defaultOpen,
  modal: props.modal,
  dismissible: props.dismissible,
  loop: props.loop,
  delay: props.delay,
  container: props.container,
  pendingAnnouncement: t('loading'),
  controller,
  onAction: props.onAction,
  'onUpdate:open': (open: boolean) => emit('update:open', open),
  onOpenChange: (open: boolean, details: MenuOpenChangeDetails) =>
    emit('openChange', open, details),
  onOpenChangeComplete: (open: boolean) => emit('openChangeComplete', open),
  onDismissAttempt: (details: MenuDismissAttemptDetails) => emit('dismissAttempt', details),
  onCheckedChange: (checked: boolean, details: MenuCheckedChangeDetails) =>
    emit('checkedChange', checked, details),
  onValueChange: (value: string, details: MenuValueChangeDetails) =>
    emit('valueChange', value, details),
}))

const triggerPartProps = computed(() => ({
  disabled: props.disabled,
  shortcut: props.shortcut || undefined,
}))

function triggerProps(attrs: Record<string, unknown>) {
  return { ...attrs, type: undefined }
}

const contentPartProps = computed(() => ({
  side: oneOf(props.side, menuSides, menuDefaults.side),
  align: oneOf(props.align, menuAligns, menuDefaults.align),
  sideOffset: props.sideOffset,
  alignOffset: props.alignOffset,
  collisionPadding: props.collisionPadding,
  anchor: props.anchor,
  finalFocus: props.finalFocus,
  keepMounted: props.keepMounted,
}))

function contentProps(attrs: Record<string, unknown>, state: MenuContentState) {
  return useUi({
    base: [
      {
        class: menuContentVariants(),
        style: getRadiusVariables(props.radius, 'menu', menuDefaults.radius),
      },
      attrs,
    ],
    ui: props.ui?.content?.({ open: state.open, nested: state.nested }),
    exclude: menuUiExclude.content,
  })
}

defineExpose<MenuExpose>({
  setOpen: (open, options) => controller.setOpen(open, options),
  close: (options) => controller.close(options),
  toggle: (options) => controller.toggle(options),
  isOpen: () => controller.isOpen(),
  focus: () => controller.focus(),
})
</script>

<template>
  <MenuRoot v-bind="rootProps">
    <MenuTrigger v-bind="triggerPartProps">
      <template #render="{ props: attrs, state }">
        <AsChild v-bind="triggerProps(attrs)">
          <slot v-bind="state" :shortcut="shortcutText" />
        </AsChild>
      </template>
    </MenuTrigger>
    <MenuContent v-bind="contentPartProps">
      <template #render="{ props: attrs, state, children }">
        <div data-ui="menu-content" v-bind="contentProps(attrs, state)">
          <component :is="children" />
        </div>
      </template>
      <MenuEntries :items="items" :size="size" :delay="delay" :loop="loop" :ui="ui">
        <template v-for="name in itemSlotNames" #[name]="context">
          <slot :name="name" v-bind="context" />
        </template>
      </MenuEntries>
    </MenuContent>
  </MenuRoot>
</template>
