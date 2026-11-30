<script setup lang="ts">
import {
  MenuGroup,
  MenuGroupLabel,
  MenuRadioGroup,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
} from '@ui-sdk/vue/menu'
import { computed } from 'vue'
import { useUi } from '@/composables/useUi'
import { menuUiExclude } from '@/components/Menu/exclude'
import MenuEntry from '@/components/Menu/MenuEntry.vue'
import type {
  MenuContentState,
  MenuItem,
  MenuItemSlots,
  MenuItems,
  MenuSize,
  MenuUi,
} from '@/components/Menu/types'
import {
  menuContentVariants,
  menuGroupVariants,
  menuLabelVariants,
  menuSeparatorVariants,
} from '@/components/Menu/variants'

defineOptions({ name: 'MenuEntries' })

const props = defineProps<{
  items: MenuItems
  size: MenuSize
  delay?: number
  loop?: boolean
  ui?: MenuUi
}>()

const slots = defineSlots<MenuItemSlots>()

const slotNames = computed(() => Object.keys(slots) as (keyof MenuItemSlots)[])

const groups = computed<MenuItem[][]>(() => {
  const items = props.items
  const list =
    items.length && Array.isArray(items[0]) ? (items as MenuItem[][]) : [items as MenuItem[]]
  return list.filter((group) => group.length)
})

function entryKey(entry: MenuItem, index: number) {
  if (entry.type === 'radio-group') return `radio-group-${entry.name ?? index}`
  if (entry.type === 'label' || entry.type === 'separator') return `${entry.type}-${index}`
  return entry.value ?? `${entry.type ?? 'item'}-${index}`
}

const groupProps = computed(() =>
  useUi({
    base: { class: menuGroupVariants() },
    ui: props.ui?.group?.(),
    exclude: menuUiExclude.group,
  }),
)

const labelProps = computed(() =>
  useUi({
    base: { class: menuLabelVariants({ size: props.size }) },
    ui: props.ui?.label?.(),
    exclude: menuUiExclude.label,
  }),
)

const separatorProps = computed(() =>
  useUi({
    base: { class: menuSeparatorVariants() },
    ui: props.ui?.separator?.(),
    exclude: menuUiExclude.separator,
  }),
)

function contentProps(attrs: Record<string, unknown>, state: MenuContentState) {
  return useUi({
    base: [{ class: menuContentVariants() }, attrs],
    ui: props.ui?.content?.({ open: state.open, nested: state.nested }),
    exclude: menuUiExclude.content,
  })
}
</script>

<template>
  <template v-for="(group, groupIndex) in groups" :key="groupIndex">
    <MenuSeparator v-if="groupIndex > 0" data-ui="menu-separator" v-bind="separatorProps" />
    <MenuGroup data-ui="menu-group" v-bind="groupProps">
      <template v-for="(entry, index) in group" :key="entryKey(entry, index)">
        <MenuGroupLabel v-if="entry.type === 'label'" data-ui="menu-label" v-bind="labelProps">
          {{ entry.label }}
        </MenuGroupLabel>
        <MenuSeparator
          v-else-if="entry.type === 'separator'"
          data-ui="menu-separator"
          v-bind="separatorProps"
        />
        <MenuRadioGroup
          v-else-if="entry.type === 'radio-group'"
          data-ui="menu-group"
          :name="entry.name"
          :value="entry.value"
          :default-value="entry.defaultValue"
          v-bind="{ ...groupProps, 'onUpdate:value': entry.onUpdateValue }"
        >
          <MenuGroupLabel v-if="entry.label" data-ui="menu-label" v-bind="labelProps">
            {{ entry.label }}
          </MenuGroupLabel>
          <MenuEntry
            v-for="radio in entry.items"
            :key="radio.value"
            :entry="radio"
            kind="radio"
            :size="size"
            :ui="ui"
          >
            <template v-for="name in slotNames" #[name]="context">
              <slot :name="name" v-bind="context" />
            </template>
          </MenuEntry>
        </MenuRadioGroup>
        <MenuEntry
          v-else-if="entry.type === 'checkbox'"
          :entry="entry"
          kind="checkbox"
          :size="size"
          :ui="ui"
        >
          <template v-for="name in slotNames" #[name]="context">
            <slot :name="name" v-bind="context" />
          </template>
        </MenuEntry>
        <MenuSub v-else-if="entry.children" :delay="delay" :loop="loop">
          <MenuEntry :entry="entry" kind="submenu" :size="size" :ui="ui">
            <template v-for="name in slotNames" #[name]="context">
              <slot :name="name" v-bind="context" />
            </template>
          </MenuEntry>
          <MenuSubContent>
            <template
              #render="{
                props: attrs,
                state,
                children,
              }: {
                props: Record<string, unknown>
                state: MenuContentState
                children: unknown
              }"
            >
              <div data-ui="menu-content" v-bind="contentProps(attrs, state)">
                <component :is="children" />
              </div>
            </template>
            <MenuEntries :items="entry.children" :size="size" :delay="delay" :loop="loop" :ui="ui">
              <template v-for="name in slotNames" #[name]="context">
                <slot :name="name" v-bind="context" />
              </template>
            </MenuEntries>
          </MenuSubContent>
        </MenuSub>
        <MenuEntry v-else :entry="entry" kind="item" :size="size" :ui="ui">
          <template v-for="name in slotNames" #[name]="context">
            <slot :name="name" v-bind="context" />
          </template>
        </MenuEntry>
      </template>
    </MenuGroup>
  </template>
</template>
