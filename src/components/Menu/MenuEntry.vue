<script setup lang="ts">
import {
  MenuCheckboxItem,
  MenuItem,
  MenuItemIcon,
  MenuItemIndicator,
  MenuRadioItem,
  MenuSubTrigger,
} from '@ui-sdk/vue/menu'
import { computed } from 'vue'
import { getColorVariables } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import { menuUiExclude } from '@/components/Menu/exclude'
import MenuItemElement from '@/components/Menu/MenuItemElement'
import type {
  MenuActionItem,
  MenuCheckboxItem as MenuCheckboxEntry,
  MenuItemContext,
  MenuItemSlots,
  MenuSelectableItem,
  MenuSize,
  MenuUi,
} from '@/components/Menu/types'
import {
  menuItemChevronVariants,
  menuItemDescriptionVariants,
  menuItemIconVariants,
  menuItemIndicatorVariants,
  menuItemLabelVariants,
  menuItemLeadingVariants,
  menuItemShortcutVariants,
  menuItemTextVariants,
  menuItemTrailingVariants,
  menuItemVariants,
  menuShortcutSizes,
} from '@/components/Menu/variants'
import Icon from '@/components/Icon/Icon.vue'
import Kbd from '@/components/Kbd/Kbd.vue'

type MenuEntryKind = 'item' | 'checkbox' | 'radio' | 'submenu'

interface MenuPartState {
  highlighted?: boolean
  disabled?: boolean
  pending?: boolean
  checked?: boolean
  open?: boolean
}

const props = defineProps<{
  entry: MenuSelectableItem
  kind: MenuEntryKind
  size: MenuSize
  ui?: MenuUi
}>()

const slots = defineSlots<MenuItemSlots>()

const parts = {
  item: MenuItem,
  checkbox: MenuCheckboxItem,
  radio: MenuRadioItem,
  submenu: MenuSubTrigger,
} as const

const action = computed(() => (props.kind === 'item' ? (props.entry as MenuActionItem) : undefined))

const partProps = computed(() => {
  const { entry } = props
  if (props.kind === 'submenu') return { disabled: entry.disabled }

  const common = {
    value: entry.value,
    label: entry.label,
    disabled: entry.disabled,
    closeOnSelect: (entry as MenuActionItem).closeOnSelect,
  }
  if (props.kind === 'checkbox') {
    const checkbox = entry as MenuCheckboxEntry
    return {
      ...common,
      checked: checkbox.checked,
      defaultChecked: checkbox.defaultChecked,
      'onUpdate:checked': checkbox.onUpdateChecked,
    }
  }
  if (props.kind === 'item') {
    return { ...common, shortcut: action.value?.shortcut, onSelect: action.value?.onSelect }
  }
  return common
})

const checkable = computed(() => props.kind === 'checkbox' || props.kind === 'radio')

function slotName(part: 'item' | 'leading' | 'label' | 'trailing') {
  const name = `${props.entry.slot}-${part}` as const
  return props.entry.slot && slots[name] ? name : part
}

function contextOf(state: MenuPartState): MenuItemContext {
  return {
    item: props.entry,
    highlighted: Boolean(state.highlighted),
    disabled: Boolean(state.disabled ?? props.entry.disabled),
    pending: Boolean(state.pending),
    checked: Boolean(state.checked),
    open: Boolean(state.open),
  }
}

const hasLeading = computed(() => Boolean(props.entry.icon || slots[slotName('leading')]))

const hasTrailing = computed(() =>
  Boolean(
    action.value?.shortcut ||
    checkable.value ||
    props.kind === 'submenu' ||
    slots[slotName('trailing')],
  ),
)

function itemProps(attrs: Record<string, unknown>, context: MenuItemContext) {
  return useUi({
    base: [
      {
        class: menuItemVariants({ size: props.size, colored: Boolean(props.entry.color) }),
        style: props.entry.color
          ? getColorVariables(props.entry.color, 'menu-item', 'neutral')
          : undefined,
      },
      attrs,
    ],
    ui: props.ui?.item?.(context),
    exclude: menuUiExclude.item,
  })
}

function nodeProps(
  key:
    'itemIcon' | 'itemLabel' | 'itemDescription' | 'itemShortcut' | 'itemIndicator' | 'itemChevron',
  className: string,
  context: MenuItemContext,
) {
  return useUi({
    base: { class: className },
    ui: props.ui?.[key]?.(context),
    exclude: menuUiExclude[key],
  })
}

const leadingProps = computed(() => ({ class: menuItemLeadingVariants({ size: props.size }) }))
</script>

<template>
  <component :is="parts[kind]" v-bind="partProps">
    <template
      #render="{ props: attrs, state }: { props: Record<string, unknown>; state: MenuPartState }"
    >
      <MenuItemElement
        v-for="context in [contextOf(state)]"
        :key="context.item.value ?? context.item.label"
        :href="action?.href"
        :to="action?.to"
        :target="action?.target"
        data-ui="menu-item"
        v-bind="itemProps(attrs, context)"
      >
        <slot :name="slotName('item')" v-bind="context">
          <MenuItemIcon v-if="hasLeading" data-ui="menu-item-leading" v-bind="leadingProps">
            <slot :name="slotName('leading')" v-bind="context">
              <Icon
                v-if="entry.icon"
                data-ui="menu-item-icon"
                :name="entry.icon"
                v-bind="nodeProps('itemIcon', menuItemIconVariants(), context)"
              />
            </slot>
          </MenuItemIcon>
          <span data-ui="menu-item-text" :class="menuItemTextVariants()">
            <span
              data-ui="menu-item-label"
              v-bind="nodeProps('itemLabel', menuItemLabelVariants(), context)"
            >
              <slot :name="slotName('label')" v-bind="context">{{ entry.label }}</slot>
            </span>
            <span
              v-if="entry.description"
              data-ui="menu-item-description"
              v-bind="nodeProps('itemDescription', menuItemDescriptionVariants(), context)"
            >
              {{ entry.description }}
            </span>
          </span>
          <span v-if="hasTrailing" data-ui="menu-item-trailing" :class="menuItemTrailingVariants()">
            <slot :name="slotName('trailing')" v-bind="context">
              <Kbd
                v-if="action?.shortcut"
                data-ui="menu-item-shortcut"
                aria-hidden="true"
                :shortcut="action.shortcut"
                :size="menuShortcutSizes[size]"
                v-bind="nodeProps('itemShortcut', menuItemShortcutVariants(), context)"
              />
            </slot>
            <MenuItemIndicator
              v-if="checkable"
              data-ui="menu-item-indicator"
              v-bind="nodeProps('itemIndicator', menuItemIndicatorVariants({ size }), context)"
            >
              <Icon
                data-ui="menu-item-indicator-icon"
                name="check"
                :class="menuItemIconVariants()"
              />
            </MenuItemIndicator>
            <Icon
              v-if="kind === 'submenu'"
              data-ui="menu-item-chevron"
              name="chevronRight"
              v-bind="nodeProps('itemChevron', menuItemChevronVariants({ size }), context)"
            />
          </span>
        </slot>
      </MenuItemElement>
    </template>
  </component>
</template>
