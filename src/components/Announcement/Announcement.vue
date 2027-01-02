<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import { getColorVariables, oneOf } from '@/composables/useTheme'
import { useUi } from '@/composables/useUi'
import {
  AnnouncementBadge,
  AnnouncementRoot,
  AnnouncementTitle,
} from '@/components/Announcement/anatomy'
import {
  announcementDefaults,
  announcementSizes,
  announcementVariantNames,
} from '@/components/Announcement/constants'
import { announcementUiExclude } from '@/components/Announcement/exclude'
import type { AnnouncementProps, AnnouncementSlots } from '@/components/Announcement/types'
import {
  announcementBadgeLabelVariants,
  announcementBadgeVariants,
  announcementIconVariants,
  announcementLabelVariants,
  announcementVariants,
} from '@/components/Announcement/variants'
import Icon from '@/components/Icon/Icon.vue'
import Primitive from '@/components/Primitive/Primitive'

defineOptions({ inheritAttrs: false })

const props = defineProps<AnnouncementProps>()
const slots = defineSlots<AnnouncementSlots>()
const attrs = useAttrs()

const size = computed(() => oneOf(props.size, announcementSizes, announcementDefaults.size))
const hasBadge = () => Boolean(props.badge || props.icon || slots.badge)
const hasLabel = () => Boolean(props.label || slots.label)

const rootProps = () =>
  useUi({
    base: [
      {
        class: announcementVariants({ size: size.value }),
        style: getColorVariables(props.color, 'announcement', announcementDefaults.color),
        ...(props.as && { role: '' }),
      },
      attrs,
    ],
    ui: props.ui?.root?.(),
    exclude: announcementUiExclude.root,
  })

const badgeProps = () =>
  useUi({
    base: {
      class: announcementBadgeVariants({
        size: size.value,
        variant: oneOf(props.variant, announcementVariantNames, announcementDefaults.variant),
      }),
    },
    ui: props.ui?.badge?.(),
    exclude: announcementUiExclude.badge,
  })

const iconProps = () => ({
  ...useUi({
    base: { class: announcementIconVariants({ size: size.value }) },
    ui: props.ui?.icon?.(),
    exclude: announcementUiExclude.icon,
  }),
  name: props.icon!,
})

const badgeLabelProps = () =>
  useUi({
    base: { class: announcementBadgeLabelVariants() },
    ui: props.ui?.badgeLabel?.(),
    exclude: announcementUiExclude.badgeLabel,
  })

const labelProps = () =>
  useUi({
    base: { class: announcementLabelVariants() },
    ui: props.ui?.label?.(),
    exclude: announcementUiExclude.label,
  })
</script>

<template>
  <AnnouncementRoot data-ui="announcement-root" v-bind="rootProps()">
    <template #render="{ props: rootAttrs, children }">
      <Primitive :as="as || announcementDefaults.as" v-bind="rootAttrs">
        <component :is="children" />
      </Primitive>
    </template>
    <template #default>
      <AnnouncementBadge v-if="hasBadge()" data-ui="announcement-badge" v-bind="badgeProps()">
        <slot name="badge">
          <Icon v-if="icon" data-ui="announcement-icon" v-bind="iconProps()" />
          <span v-if="badge" data-ui="announcement-badge-label" v-bind="badgeLabelProps()">
            {{ badge }}
          </span>
        </slot>
      </AnnouncementBadge>
      <AnnouncementTitle v-if="hasLabel()" data-ui="announcement-label" v-bind="labelProps()">
        <slot name="label">{{ label }}</slot>
      </AnnouncementTitle>
    </template>
  </AnnouncementRoot>
</template>
