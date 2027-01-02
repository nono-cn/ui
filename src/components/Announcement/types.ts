import type { Component } from 'vue'
import type {
  announcementSizes,
  announcementVariantNames,
} from '@/components/Announcement/constants'
import type { UiResolver } from '@/composables/useUi'
import type { IconName } from '@/icons'

export type AnnouncementSize = (typeof announcementSizes)[number]

export type AnnouncementVariant = (typeof announcementVariantNames)[number]

export interface AnnouncementUi {
  root?: UiResolver
  badge?: UiResolver
  icon?: UiResolver
  badgeLabel?: UiResolver
  label?: UiResolver
}

export interface AnnouncementProps {
  label?: string
  badge?: string
  icon?: IconName
  variant?: AnnouncementVariant
  color?: string
  size?: AnnouncementSize
  as?: string | Component
  ui?: AnnouncementUi
}

export interface AnnouncementSlots {
  label?(): unknown
  badge?(): unknown
}
